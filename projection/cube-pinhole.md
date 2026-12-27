# Same-side perspective views that certify a convex box

Let C=[0,1]^d be a known box, d≥2, and K a nonempty compact convex subset. An exterior pinhole camera gives the exact set of rays that hit K. The aim is to force K=C when the reported silhouettes are those of C. This is perspective set occupancy, not parallel shadows, depth or texture.

For any t≥0 possible lost views, put M=2^(d−1). The exact minimum number of cameras is

    ceil((t+1) M/(M−1)).

The same optimum is available even if every camera must sit in one prescribed front plane p₁=L>1, with unconstrained lateral positions. Thus two can certify the cube, and three suffice and are necessary for one loss. For example, use (2,−1,−1), (2,−1,2), (2,2,−1) in 3D; any two work. The cameras remain on the front side but are spread beyond the footprint of the front face.

## Exactly when a vertex is forced

For cube vertex v and camera p, write b_i=(1−2v_i)(p_i−v_i). This gives the components of p−v as inward velocities across the incident faces. A line through v is a singleton box section exactly when neither sign of the direction is feasible, i.e. b has at least one positive and one negative entry. Zeros do not obstruct a small move along an otherwise feasible sign. Because the camera is strictly exterior, a small move in either line direction at the vertex is on the same ray from the camera. The singleton ray forces v.

If no chosen camera has a singleton ray at v, choose a point other than v on each camera's ray through v. Take the convex hull of those replacements and all cube vertices except v. Extremality of v excludes it from this hull. For any camera, project centrally onto a plane separating it from C. On C the projection maps segments to segments and takes convex hulls to convex hulls (all barycentric weights get rescaled by positive denominators). Thus preserving all projected cube vertices, via replacements where needed, preserves the complete silhouette. This proves necessity as well as sufficiency, and after up to t deletions each vertex must have at least t+1 singleton witnesses.

## Exact counting, even at side-plane alignments

Let I count camera coordinates strictly inside (0,1), and Z count coordinates exactly 0 or 1. Some coordinate is strictly outside [0,1]. The all-nonnegative b pattern fixes every exterior bit to the far endpoint and freely permits all I+Z other bits, giving 2^(I+Z) missed vertices. The all-nonpositive pattern is impossible if I>0; otherwise it fixes every exterior bit to the near endpoint and every boundary-aligned bit to the coincident endpoint, giving one more missed vertex. These two sets do not overlap. In particular every camera misses at least two vertices.

For N cameras, some vertex is missed at least ceil(N/M) times. Thus the smallest witness multiplicity is at most N−ceil(N/M). Attain it by taking every camera strictly beyond every coordinate slab. Such a position misses exactly its opposite near/far pair, and any of the M disjoint opposite pairs can be realized with p₁=L by choosing its first-bit-1 member as the near vertex. Balance cameras across these pairs; even repeated patterns admit distinct positions. Since N−ceil(N/M)=floor(N(M−1)/M), the exact budget follows.

The lower bound is valid for arbitrary exterior positions, not only the front plane. For contrast, if every camera lies on that front plane with all lateral coordinates strictly inside the face footprint, the front face alone has the complete box silhouettes: every occupied ray crosses it on entry. One such view forces all front vertices by the singleton test, hence the minimum compatible convex object for any such family is exactly that face. Without convexity, even full silhouettes from all sides can be reproduced by the box boundary.

Run `node projection/cube-pinhole-check.cjs` for 1,055,120 independent ray clipping controls across 18,436 exterior profiles, including cameras aligned with side planes, plus 1,152 budgets and the explicit 3D example. For classical perspective background see [Politecnico di Torino’s visual hull overview](https://cgvg.polito.it/Projects/vhull.html). This is a known-enclosure result with exact silhouettes, not a claim about real-camera noise or unrestricted reconstruction. No priority claim.
