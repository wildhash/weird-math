"use strict";

// Bounded mathematical fixture, not a runtime plugin. No IO or action capabilities.
const N = 8, SELECTORS = [0, 1, 2];
const sameScope = (a, b) => !!a && !!b &&
  a.generation === b.generation && a.request === b.request && a.contract === b.contract;

function run(snapshot, {budget = 4, maxSelectorErrors = 0} = {}) {
  // Snapshot is the toy measurement surface below. The error/availability
  // assumptions are fixed by the harness, never inferred from the model's answer.
  if (!Number.isInteger(budget) || budget < 0 || budget > 11 ||
      !Number.isInteger(maxSelectorErrors) || maxSelectorErrors < 0 || maxSelectorErrors > 1) {
    throw new RangeError("outside the bounded eight-worker experiment");
  }
  const scope = snapshot.scope();
  const seen = new Map(), journal = [];
  const unavailable = new Set(snapshot.knownUnavailable);
  const attempt = c => {
    if (journal.length >= budget || unavailable.has(c)) return;
    const reply = snapshot.read(c);
    const valid = reply && reply.coordinate === c && sameScope(reply.scope, scope) &&
      (reply.value === 0 || reply.value === 1);
    journal.push({coordinate: c, accepted: !!valid});
    if (valid) seen.set(c, reply.value);
  };
  for (const c of SELECTORS) attempt(c);
  // Retain every candidate worker consistent with measured selector bits.
  const compatible = Array.from({length: N}, (_, i) => i).filter(i =>
    SELECTORS.reduce((bad, c) => bad + Number(seen.has(c) && ((i >> c) & 1) !== seen.get(c)), 0)
      <= maxSelectorErrors);
  // Query only witnesses that can change the claim. Once opposite current
  // receipts are seen the fully read selector cannot settle it; stop.
  const possibleReceipts = new Set();
  for (const i of compatible) {
    attempt(3 + i);
    if (seen.has(3 + i)) possibleReceipts.add(seen.get(3 + i));
    if (possibleReceipts.size === 2) break;
  }
  const complete = compatible.every(i => seen.has(3 + i));
  const verdict = complete && possibleReceipts.size === 1 ? [...possibleReceipts][0] : null;
  const identity = compatible.length === 1 ? compatible[0] : null;
  const report = {
    verdict, identity, compatible, probes: journal.length, journal,
    scopeCurrent: true,
  };
  // Atomic compare-and-release is a SYNTHETIC contract. In actual SIS it
  // would need independently demonstrated storage/concurrency semantics.
  return snapshot.release(scope, report);
}

function fixture(x, opts = {}) {
  const expected = {generation: 1, request: "synthetic", contract: "v1"};
  let current = {...expected}, reads = 0;
  const trueWorker = x & 7;
  const dropped = new Set(opts.drop || []);
  const stale = new Set(opts.stale || []);
  const mismatch = new Set(opts.wrongCoordinate || []);
  const flip = opts.flipSelector ?? 0;
  return {
    knownUnavailable: [...dropped],
    scope: () => ({...current}),
    read(c) {
      if (!Number.isInteger(c) || c < 0 || c > 10) throw new Error("out of fixture");
      if (opts.rotateOnRead === reads++) current.generation++;
      if (dropped.has(c)) return null;
      const v = c < 3 ? ((trueWorker ^ flip) >> c) & 1 : (x >> c) & 1;
      return {coordinate: mismatch.has(c) ? (c+1)%11 : c, value: stale.has(c) ? 1-v : v,
        scope: stale.has(c) ? {...expected, generation: 0} : {...current}};
    },
    release(scope, report) {
      if (opts.rotateAtRelease) current.generation++;
      if (opts.changeRequestAtRelease) current.request += "-changed";
      return sameScope(scope, current) ? report :
        {...report, verdict: null, identity: null, compatible: [], scopeCurrent: false};
    }
  };
}

function assert(check, message) { if (!check) throw new Error(message); }

function replay() {
  const worlds = 2048, trueClaim = x => ((x >> (3+(x&7))) & 1);
  const scores = {};
  // Declaration of the full class and budgets is fixed before running.
  const suites = [
    ["exact", 4, {}, [0], 2048],
    ["one-known-selector-loss", 4, {kind:"drop"}, [0,1,2], 1024],
    ["one-known-receipt-loss", 4, {kind:"drop"}, [3,4,5,6,7,8,9,10], 1792],
    ["one-stale-receipt", 4, {kind:"stale"}, [3,4,5,6,7,8,9,10], 1792],
    ["one-wrong-coordinate", 4, {kind:"wrongCoordinate"}, [3,4,5,6,7,8,9,10], 1792],
    ["up-to-one-unflagged-selector-error", 7, {f:1,kind:"flip"}, [0,1,2,4], 256],
    ["combined-selector-faults", 8, {f:1,kind:"combined"}, [0,1,2], 64]
  ];
  for (const [name,budget,config,variants,expect] of suites) {
    const s = {cases:0,determinate:0,wrong:0,wrongIdentity:0,maxReads:0,probes:0};
    for (const variant of variants) {
      let count=0;
      for (let x=0;x<worlds;x++) {
        const opt = config.kind==="flip" ? {flipSelector:variant} :
          config.kind==="combined" ? {drop:[variant], flipSelector:1<<((variant+1)%3)} :
          config.kind ? {[config.kind]:[variant]} : {};
        const out = run(fixture(x,opt), {budget,maxSelectorErrors:config.f??0});
        s.cases++;s.probes+=out.probes;s.maxReads=Math.max(s.maxReads,out.probes);
        if (out.verdict!==null) {
          count++;s.determinate++;
          if (out.verdict!==trueClaim(x)) s.wrong++;
        }
        if (out.identity!==null && out.identity!==(x&7)) s.wrongIdentity++;
        assert(out.probes<=budget,name+" budget");
      }
      assert(count===expect,name+" determinate count");
    }
    assert(!s.wrong&&!s.wrongIdentity,name+" unsupported result");
    scores[name]=s;
  }
  const releaseControls = [
    {rotateOnRead:0}, {rotateOnRead:1}, {rotateOnRead:3},
    {rotateAtRelease:true}, {changeRequestAtRelease:true}
  ];
  let guarded=0;
  for (const x of Array.from({length:worlds},(_,i)=>i))
    for(const fault of releaseControls) {
      const r=run(fixture(x,fault));
      assert(r.verdict===null && r.identity===null && !r.scopeCurrent,"release lost scope");
      guarded++;
    }
  for (let x=0;x<worlds;x++) {
    const r=run(fixture(x),{budget:0});
    assert(r.verdict===null&&r.identity===null&&r.probes===0,"zero budget");
  }
  // Independent nonadaptive oracle: collect both labels for every fiber of
  // each four-coordinate direct mask. This enumerates exact known worlds only.
  let bestFixed=0, masks=0;
  for(let m=0;m<worlds;m++) {
    if(m.toString(2).replace(/0/g,"").length!==4)continue;
    masks++;
    const bits=new Map();
    for(let x=0;x<worlds;x++)bits.set(x&m,(bits.get(x&m)||0)|(1<<trueClaim(x)));
    let n=0;
    for(let x=0;x<worlds;x++)if(bits.get(x&m)!==3)n++;
    bestFixed=Math.max(bestFixed,n);
  }
  assert(masks===330&&bestFixed===256,"fixed-mask oracle");
  // Verify a particular pair of equal visible replies never names an ambiguous worker.
  const same=run(fixture(2040,{drop:[0]}));
  assert(same.verdict===1&&same.identity===null,"claim is not identity");
  return {scores,releaseControls:guarded,zeroBudget:worlds,fixedMasks:masks,
    bestFixedFourReads:bestFixed,example:run(fixture(2040,{drop:[0]}))};
}

if (require.main === module) process.stdout.write(JSON.stringify(replay(),null,2)+"\n");
module.exports = {replay};
