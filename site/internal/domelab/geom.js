// Lamp shell geometry for the lamp board (100 mm circle + arm). Units mm.
// Frame: x along the arm, y to its left seen from the LED side, z up, z = 0 is the board's top (LED) face.
// The v8 spec ("Lamp v8 shell spec for DOMELAB", 10 Dec 2026) uses the KiCad frame: its y is our −y and its z is ours + 1.6.
export const DEFAULTS = {
  // board: v8 (final). A dropped .kicad_pcb replaces the outline, LEDs, holder and module position.
  R: 50, armW: 26, armLen: 90, pcbT: 1.6, // arm extended 40 mm (tip at x 140) so the touch pad sits under the flat of the rim
  notch: { x0: 51.6, x1: 68.4, d: 5.75, r: 1.6 }, // antenna notch cut into the arm's +y edge (KiCad −y)
  stR: 44, stA: [], stH: 3, stD: 5.2,
  pegR: 44, pegA: [], pegHole: 2.8,
  holL: 88, holW: 22, holH: 21, holX: 0, holY: 0, holRot: 0, // MYOUNG holder + cell envelope until a real one is measured
  modX: 60.05, modY: 1.9, modRot: 90, modL: 20.5, modW: 15.4, modH: 2.5, antL: 4.55, // ESP32-S3-MINI-1, antenna end toward +y over the notch
  // parts on the back: [name, x0, x1, y0, y1, depth below the back face]
  back: [['Parts beside the holder', -5.7, 5.7, 11.1, 12.7, 0.9], ['Parts beside the holder', -5.7, 5.7, -12.7, -11.1, 0.9], ['Junction cluster', 40.6, 52.0, -11.3, 11.5, 1.3],
    ['Regulator strip', 52.0, 70.3, -11.4, -9.2, 0.9], ['Boost cluster', 32.5, 42.0, -20.4, -14.9, 1.3], ['FPC connector J1', 70.4, 76.8, -4.6, 4.6, 2.1], ['R13', 78.65, 79.15, 3.7, 4.7, 0.5]],
  // base pockets under them (spec: deepest part + 0.5)
  pockets: [['Parts beside the holder', -6.2, 6.2, 10.9, 13.2, 1.4], ['Parts beside the holder', -6.2, 6.2, -13.2, -10.9, 1.4], ['Junction cluster', 40.1, 52.5, -11.7, 12.0, 1.8],
    ['ESP32 module', 51.9, 68.2, -8.9, 12.7, 3.0], ['Regulator strip', 51.5, 70.8, -11.7, -8.7, 1.4], ['Boost cluster', 32.0, 42.5, -20.9, -14.4, 1.8], ['R13', 78.4, 79.4, 3.3, 5.1, 1.0]],
  // USB-C sub-board under the arm tip, on a folded FPC from J1
  // Board v9 (14 Dec 2026): the sub-board is 21.6 wide, with a hole each side of the socket under an SMT standoff (Wuerth 9774045151R,
  // M2.5 thread, 4.5 long) on the arm's back at (83, +-8). No screw shows outside: an M2 screw goes DOWN through each standoff (its M2.5
  // thread is only a sleeve for it) from the arm's front, through the sub-board, into the base. Its head sits on the standoff's top,
  // in the arm's 3.7 mm hole, under the latch disc. What it screws into is `fix`:
  //   'insert' (default)  a brass heat-set insert (M2, insL long, insOD over its knurls) melted into a blind insHole hole in the
  //                       shoulder, flush with its top. The sub-board sits on it, so the clamp is metal on metal. insWall is the
  //                       least plastic the insert's maker asks for round it.
  //   'direct'            the screw cuts its own thread in a blind `pilot` hole in the print. Fewest parts; good for a few goes.
  //   'nut'               an M2 nut shut in the base: it goes down a shaft in the shoulder before the sub-board, then sideways
  //                       under a roof to its place, dropping nutLip into a pocket. The pocket's walls stop it turning.
  // screw: d/len/headD/headH the M2 screw; headRecess how far the standoff's top is below the arm's front; clr the hole in the base;
  // nutAF/nutT the nut, nutCl its clearance, nutShaft the extra length of the shaft, nutRoof the base left between nut and sub-board
  // (squeezed by the clamp), nutSag extra height where the slot's far side prints as a bridge; seatLow how far the shoulders sit below
  // the sub-board before the screws pull the stack down (printed ceilings come out proud); relief how far the arm's seat is dropped
  // between reliefX, so the clamp lands on the shoulders and the arm only bends a little over a long span to get there; headClr the
  // room over the heads under the disc.
  sub: { x0: 69.7, x1: 86.8, w: 21.6, top: 4.5, t: 1.6, cl: 0.25, sockX0: 79.04, sockW: 8.94, sockH: 3.4, mouth: 7.8, j2: [70.3, 76.7, 9.2, 2.0], small: [75.4, 77.3, -3.8, 1.5, 0.6],
    floor: 10.0, sup: 5.0, push: [67.8, 3.6], fold: [68.3, 70.4, 3.5], slotW: 12.8, slotH: 7.0, slotTop: 4.3, plugW: 12.4, plugH: 6.5, front: 2.5, bezT: 0.48, bezLip: 0.5, bezW: 9.6, bezH: 4.0, clipX: [77.6, 86.5], clipY: 4.9, clipT: 1.2, clipCl: 0.1,
    screw: { x: 83.0, y: 8.0, fix: 'insert', insHole: 3.2, insOD: 3.6, insL: 3.0, insWall: 1.3, pilot: 1.7, hole: 2.8, d: 2.0, len: 12, headD: 3.5, headH: 1.3, headRecess: 0.2, clr: 2.6, nutAF: 4.0, nutT: 1.6, nutCl: 0.15, nutSag: 0.3, nutLip: 0.4, nutShaft: 0.4, nutRoof: 1.3, seatLow: 0.15, tipRoom: 0.6, headClr: 0.3, armHole: 3.7, pilotD: 3.5, thread: 2.5, so: 5.1, soFil: 6.0, soClr: 6.6, relief: 0.4, reliefX: [62, 100] } },
  usbA: -30, usbW: 8.94, usbH: 3.26, usbD: 7.35,
  touchX0: 120.2,
  rings: [{ r: 0, n: 1 }, { r: 6.97, n: 6 }, { r: 13.94, n: 12 }, { r: 20.91, n: 18 }, { r: 27.89, n: 24 }, { r: 34.86, n: 30 }, { r: 44.9, n: 36 }],
  ledW: 5, ledH: 1.85, armTop: 0.05,
  outline: null, // imported outline [[x,y],...] in this frame
  // shell (shape follows the old black-hole designer)
  clr: 0.4, fil: 14, joint: 0.2,
  domeMode: 'super', domePts: null, domeR: 74, domeWall: 2.0, domeSk: 5.5, domeH: 51, domeA: 2, domeB: 0.55, blend: 22, rise: 11, curve: 2.2,
  diskR: 145, diskT: 1.8, bed: 320, diskT2: 3.0, bumpGrow: 9, backTall: 1.3, chinR: 3, podBlend: 20, podNose: 3, podNoseBlend: 9, portRound: 3, edgeT: null, edgeRun: 12,
  // top as one wall from rim to crown (Dec 2026 test prints): the shoulder is hollow, a flat floor plate on the joint plane
  // carries the lock ring out to the rim and hides the arm; gaps thinner than gapMin are left solid
  shell: true, floorT: 1.2, gapMin: 0.6, crownSupA: 15,
  // toward the rim the wall and the plate taper (the rim sits on the base, so it needn't be as stiff), so the hollow reaches further out
  rimWall: 1.2, wallTaper: [95, 125], rimFloorT: 0.6, floorTaper: [90, 115],
  win: 'solid', winLap: 0.8, skin: 0.72, ringCover: 1.2, touchPost: false, postCl: 0.15,
  bowlR: 66, flat: 40, round: 2, band: 0, blend2: 13, baseWall: 1.8, floor: 1.8, depthExtra: 8, ledge: 1.0,
  lockW: 2.4, lockC: 0.35, lockB: 1.0, lockH: 2.6, twist: 40, lugW: 24, boardCl: 0.3, ledgeW: 1.6, ledgeT: 1.6, ringDrop: 14, clamp: 0.35,
  // latch disc (round 4, 12 Dec 2026): the top twist-locks onto a disc at r latchR near the rim, not onto the centre ring. No glue:
  // the disc's hooks twist under lips cut into the base's joint face (the base prints joint-face down, so it can carry undercut
  // slots but nothing that stands up), and a spring tab in the disc clicks a nub into a pocket in the base so it can't turn back.
  // The disc goes on after the ring and board (it covers the arm). Its top face is flat (it prints top-face down); the top is an open shell.
  latch: 'disc', latchR: 106, discBand: 7.5, discInBand: 3.2, discRibs: 12, discRibW: 1.2,
  // the lugs sit on a spring flange: the disc's skin alone from the rim band out to the lugs (flangeL), slit at each lug's ends, so
  // print variation in the stack is taken up by the flange bending instead of the latch coming out loose or jammed
  flangeL: 13, flangeSlit: 0.8, flangeE: 3000, lugRoot: 1.4, lugCham: 0.5, zTol: 0.1, rTol: 0.1, // zTol, rTol: print variation allowed for, in height and in radius at the latch
  hookR: 88.0, hookW: 1.6, hookBite: 0.9, hookAng: 35, hookLip: 0.5, hookFoot: 0.5, hookArc: 20, hookTwist: 22, hookCl: 0.3, hookZCl: 0.1, hookSag: 0.25,
  tabA: 180, tabR: [75, 80], tabLen: 13.5, tabNubW: 2.4, tabNub: 1.0, tabCl: 0.25, tabSlot: 1.0,
  latchBite: 1.8, latchN: 4, latchLugW: 28, latchTwist: 30, latchA0: 45, latchCl: 0.3, latchStop: 0.25, // latchStop: degrees past home where the stop sits (was 1: the top could turn on after its click)
  // modelled supports for the top (latch disc): a skin of support material on the underside wherever it's flatter than supA,
  // on a body of another filament; both stand on the bed and come out from below
  // per-layer heights for the top (round 3): every layer's height from the outer surface's slope there, so the step it leaves
  // (h·cos slope, normal to the surface) stays under vlhCusp; never below vlhMin or above vlhMax, changing at most vlhStep a layer
  vlhMin: 0.08, vlhMax: 0.16, vlhCusp: 0.08, vlhStep: 0.01, vlhFirst: 0.2, // for ABS-GF on the 0.4 mm nozzle
  modSup: true, supA: 35, supSkin: 0.6, supXY: 0.6, supSlits: 6,
  // lug ends (13 Dec 2026, after the first disc print): smooth ramps, not 4 steps. The leading end (the one that meets the lip as
  // the top turns on) ramps gently over latchRampIn; the tail ramps steeply over latchRampOut, so riding back over the click bump
  // takes more force than riding onto it. Both ends start latchRampLift above the lip's bump, so neither end catches.
  latchTip: 0.7, latchAng: 30, latchGap: 0.15, latchPre: 0.45, latchBump: 0.25, latchTopH: 2.0, latchRampIn: 6, latchRampOut: 2.5, latchRampLift: 0.2, discT: 1.0, discCl: 0.3,
  ringHold: 'snap', fingerT: 1.0, snapB: 0.55, collarW: 1.8, baseRingCl: 0.3, roofCl: 0.2,
  // 13 Dec 2026: the snapped ring used to float (0.34 mm sideways, 0.4 mm up and down), carrying the board and diffuser with it.
  // ringSeat: gap between the cone under the ring's ledge and the base's cone below it (0 = the ring sits on it, centred).
  // snapPre: how far the base's groove sits below the bead once seated, so the fingers stay bent this much and hold the ring down.
  ringSeat: 0, snapPre: 0.15,
  cupHold: 'spring', bayCl: 0.15, tolSpread: 0.3, leafT: 0.8, leafSlot: 1.0, springTravel: 0.5,
  mat: null, prt: null, infill: 0.15,
  // [name, g, x, y, z] in our frame; 'hol' / 'mod' take the holder's or module's position
  ballastFill: true,
  massParts: [['2 screws, inserts and standoffs', 2, 83, 0, -6], ['18650 cell', 46, 'hol', 'hol', 'hol'], ['18650 holder', 7, 'hol', 'hol', 'hol'], ['LEDs and caps (127)', 14, 0, 0, 0.9], ['ESP32-S3 module', 1.8, 'mod', 'mod', -2.9], ['Charger, boost, IMU and passives', 3, 58, 0, -2.2], ['USB-C sub-board, socket and FPC', 3.5, 78, 0, -8.5]],
  usbMode: 'sub', usbX: 56, plugW: 13, plugH: 7.5, usbCl: 0.3,
  feet: false, footD: 10, footT: 1.2, footR: 6,
  ovhA: 55, // steepest overhang (deg from flat) the base's and ring's inner walls may have: printed with no support
  cup: true, cupCl: 0.3, cupWall: 1.0, cupGap: 8, cupT: 1.2, bayH: 1.2, bayTwist: 30, bayLugW: 20,
};

const D2R = Math.PI / 180;
// The dome's side, as height fraction v (1 at the apex, 0 at the foot) against radius fraction u (0 on the axis, 1 at the foot).
// 'super': the old designer's superellipse; 'curve': a smooth monotone curve through the handles in P.domePts.
export const DEFAULT_PTS = [[0.2, 0.97], [0.4, 0.9], [0.6, 0.77], [0.75, 0.62], [0.88, 0.43], [0.96, 0.24]];
export function superV(P, u) { return Math.pow(Math.max(0, 1 - Math.pow(Math.min(1, u), P.domeA)), P.domeB); }
export function curvePts(P) {
  const raw = (P.domePts && P.domePts.length ? P.domePts : DEFAULT_PTS).map(p => [Math.min(0.995, Math.max(0.005, +p[0])), Math.min(1, Math.max(0, +p[1]))]).sort((a, b) => a[0] - b[0]);
  const pts = [[0, 1], ...raw, [1, 0]];
  for (let i = 1; i < pts.length; i++) pts[i][1] = Math.min(pts[i][1], pts[i - 1][1]); // never rises toward the foot
  return pts;
}
export function domeShape(P) {
  if (P.domeMode !== 'curve') return u => superV(P, u);
  const p = curvePts(P), n = p.length, d = [], m = new Array(n).fill(0);
  for (let i = 0; i < n - 1; i++) d.push((p[i + 1][1] - p[i][1]) / Math.max(1e-6, p[i + 1][0] - p[i][0]));
  m[0] = 0; m[n - 1] = d[n - 2] * 1.5; for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
  for (let i = 0; i < n - 1; i++) { if (d[i] === 0) { m[i] = m[i + 1] = 0; continue; } const a = m[i] / d[i], b = m[i + 1] / d[i], h = a * a + b * b; if (h > 9) { const t = 3 / Math.sqrt(h); m[i] = t * a * d[i]; m[i + 1] = t * b * d[i]; } }
  return u => { u = Math.min(1, Math.max(0, u)); let i = 0; while (i < n - 2 && u > p[i + 1][0]) i++; const h = p[i + 1][0] - p[i][0], t = (u - p[i][0]) / h, t2 = t * t, t3 = t2 * t;
    return Math.max(0, (2 * t3 - 3 * t2 + 1) * p[i][1] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * p[i + 1][1] + (t3 - t2) * h * m[i + 1]); };
}
export function make(M) {
  const { CrossSection: CS, Manifold: MF } = M;
  const keep = []; // free wasm objects later
  const k = o => { keep.push(o); return o; };
  const free = () => { keep.forEach(o => { try { o.delete(); } catch (e) {} }); keep.length = 0; };

  const off = (cs, d) => k(k(cs.offset(d, 'Round')).simplify(0.01));
  const close = (cs, f) => off(off(cs, f), -f);
  const open = (cs, g) => off(off(cs, -g), g);
  const uni = (a, b) => k(CS.union(a, b));
  const ext = (cs, z0, z1) => k(k(cs.extrude(z1 - z0)).translate(0, 0, z0));

  function loopOf(cs) {
    let best = null, ba = 0;
    for (const p of cs.toPolygons()) { const a = area(p); if (Math.abs(a) > Math.abs(ba)) { ba = a; best = p; } }
    const L = best.map(v => [v[0], v[1]]); if (ba < 0) L.reverse();
    // resample at an even step along the loop
    const cum = [0]; for (let i = 1; i <= L.length; i++) { const a = L[i - 1], b = L[i % L.length]; cum.push(cum[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])); }
    const per = cum[L.length], N = Math.max(24, Math.round(per / SUB)), o = []; let j = 0;
    for (let i = 0; i < N; i++) { const t = per * i / N; while (cum[j + 1] < t) j++; const a = L[j], b = L[(j + 1) % L.length], f = (t - cum[j]) / ((cum[j + 1] - cum[j]) || 1); o.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]); }
    return o;
  }
  // sweep a closed (d, z) profile along a closed CCW loop; d is the outward offset
  function sweep(loop, prof) {
    const N = loop.length, K = prof.length, nr = [];
    for (let i = 0; i < N; i++) {
      const a = loop[(i - 1 + N) % N], p = loop[i], b = loop[(i + 1) % N];
      let e1 = [p[0] - a[0], p[1] - a[1]], e2 = [b[0] - p[0], b[1] - p[1]];
      const l1 = Math.hypot(...e1) || 1, l2 = Math.hypot(...e2) || 1;
      const n1 = [e1[1] / l1, -e1[0] / l1], n2 = [e2[1] / l2, -e2[0] / l2];
      let m = [n1[0] + n2[0], n1[1] + n2[1]]; const lm = Math.hypot(...m) || 1; m = [m[0] / lm, m[1] / lm];
      const s = 1 / Math.max(0.35, m[0] * n1[0] + m[1] * n1[1]); nr.push([m[0] * s, m[1] * s]);
    }
    const V = new Float32Array(N * K * 3);
    for (let i = 0; i < N; i++) for (let j = 0; j < K; j++) { const o = (i * K + j) * 3; V[o] = loop[i][0] + prof[j][0] * nr[i][0]; V[o + 1] = loop[i][1] + prof[j][0] * nr[i][1]; V[o + 2] = prof[j][1]; }
    const T = new Uint32Array(N * K * 6); let t = 0;
    for (let i = 0; i < N; i++) for (let j = 0; j < K; j++) {
      const a = i * K + j, b = ((i + 1) % N) * K + j, c = ((i + 1) % N) * K + (j + 1) % K, d = i * K + (j + 1) % K;
      T[t++] = a; T[t++] = b; T[t++] = c; T[t++] = a; T[t++] = c; T[t++] = d;
    }
    let m = k(new MF(new M.Mesh({ numProp: 3, vertProperties: V, triVerts: T })));
    if (m.status() === 'NoError' && m.volume() < 0) { for (let i = 0; i < T.length; i += 3) { const x = T[i + 1]; T[i + 1] = T[i + 2]; T[i + 2] = x; } m = k(new MF(new M.Mesh({ numProp: 3, vertProperties: V, triVerts: T }))); }
    if (m.status() !== 'NoError' || !(m.volume() > 0)) throw new Error('sweep failed: ' + m.status());
    return m;
  }
  const arc = (cx, cz, r, a0, a1, n = ARC) => { const o = []; for (let i = 0; i <= n; i++) { const a = (a0 + (a1 - a0) * i / n) * D2R; o.push([cx + r * Math.cos(a), cz + r * Math.sin(a)]); } return o; };
  // solid with outline cs from z0 to z1, bottom edge rounded rb, top edge rounded rt
  function slab(cs, z0, z1, rb = 0, rt = 0) {
    rb = Math.min(rb, (z1 - z0) * 0.98 - rt);
    const m = Math.max(rb, rt) + 0.8, loop = loopOf(cs);
    const P = [[-m, z0]];
    if (rb > 0.05) P.push(...arc(-rb, z0 + rb, rb, -90, 0)); else P.push([0, z0]);
    if (rt > 0.05) P.push(...arc(-rt, z1 - rt, rt, 0, 90)); else P.push([0, z1]);
    P.push([-m, z1]);
    const core = ext(off(cs, -m + 0.4), z0, z1);
    return k(MF.union(sweep(loop, P), core));
  }
  // rounded-rectangle prism along x, from x0 to x1, half sizes hy by hz, corner radius r, centred at (y 0, z zc)
  const rrx = (x0, x1, hy, hz, r, zc) => { r = Math.min(r, hy - 0.05, hz - 0.05); const cs = off(off(k(CS.square([2 * hz, 2 * hy], true)), -r), r); return k(k(k(cs.extrude(x1 - x0)).rotate(0, 90, 0)).translate(x0, 0, zc)); };
  const box = (L, W, H, x, y, z0, rot = 0) => k(k(k(MF.cube([L, W, H], true)).rotate(0, 0, rot)).translate(x, y, z0 + H / 2));
  const cyl = (r, z0, z1, x = 0, y = 0, n = 48) => k(k(MF.cylinder(z1 - z0, r, r, Math.max(16, Math.round(n * SEG / 192) * 4))).translate(x, y, z0));
  const U = a => k(MF.union(a.filter(Boolean)));
  const sub = (a, b) => k(MF.difference(a, b));
  const ivol = (a, b) => { const i = k(a.intersect(b)); return i.isEmpty() ? 0 : i.volume(); };

  function boardCS(P) {
    if (P.outline && P.outline.length > 2) return k(new CS([P.outline], 'Positive'));
    const tip = P.R + P.armLen - P.armW / 2;
    const rect = k(k(CS.square([tip - (P.R - 8), P.armW])).translate(P.R - 8, -P.armW / 2));
    let B = U2([k(CS.circle(P.R, SEG * 2)), rect, k(k(CS.circle(P.armW / 2, SEG)).translate(tip, 0))]);
    const N = P.notch; if (N && N.d > 0) { const yF = P.armW / 2 - N.d, nr = off(off(k(k(CS.square([N.x1 - N.x0, N.d + 6])).translate(N.x0, yF)), -N.r), N.r); B = open(k(B.subtract(nr)), N.r); }
    return B;
  }
  const U2 = a => k(CS.union(a));

  function leds(P) {
    const o = []; (P.rings || []).forEach((g, gi) => {
      if (g.pts) { g.pts.forEach(p => o.push({ x: p[0], y: p[1], a: p[2] || 0, g: gi })); return; }
      if (!g.r) { o.push({ x: 0, y: 0, a: 0, g: gi }); return; }
      for (let i = 0; i < g.n; i++) { const a = i * 360 / g.n; if ((g.skip || []).some(s => Math.abs(((a - s) % 360 + 360) % 360) < 1e-6 || Math.abs(((a - s) % 360 + 360) % 360 - 360) < 1e-6)) continue; o.push({ x: g.r * Math.cos(a * D2R), y: g.r * Math.sin(a * D2R), a, g: gi }); }
    });
    return o;
  }

  let SEG = 96, SUB = 2, ARC = 6;
  // ---- old designer's profile maths: smooth union of polygons in (r, z) ----
  const smin = (a, b, kk) => { const h = Math.max(kk - Math.abs(a - b), 0) / kk; return Math.min(a, b) - h * h * kk * 0.25; };
  function sdPoly(Q, x, y) { let d = Infinity, sg = 1; for (let i = 0, j = Q.length - 1; i < Q.length; j = i++) { const ex = Q[j][0] - Q[i][0], ey = Q[j][1] - Q[i][1], wx = x - Q[i][0], wy = y - Q[i][1], h = Math.max(0, Math.min(1, (wx * ex + wy * ey) / ((ex * ex + ey * ey) || 1))), bx = wx - ex * h, by = wy - ey * h; d = Math.min(d, bx * bx + by * by); const c1 = y >= Q[i][1], c2 = y < Q[j][1], c3 = ex * wy > ey * wx; if ((c1 && c2 && c3) || (!c1 && !c2 && !c3)) sg = -sg; } return sg * Math.sqrt(d); }
  const revCS = (pts) => { const m = pts.map(p => [p[0], p[1]]); return k(new CS([m.concat(m.slice().reverse().map(p => [-p[0], p[1]]))], 'NonZero')); };
  const revolveCS = cs => k(k(cs.intersect(k(k(CS.square([1000, 2000])).translate(0, -1000)))).revolve(SEG * 2));
  // outer profile of the top: dome blended into the disk (old domeProfile)
  function topCurve(P, J) {
    const R = P.domeR, H = P.domeH, sk = Math.max(P.domeSk, P.diskT), Rd = P.diskR, tb = P.diskT, kk = Math.max(1e-6, P.blend), rise = P.rise;
    const f = domeShape(P), dome = [[-R, J], [R, J], [R, J + sk]]; for (let i = 1; i < 120; i++) { const r = R * (1 - i / 120); dome.push([r, J + sk + H * f(r / R)]); }
    dome.push([0, J + sk + H]); for (let i = 119; i >= 1; i--) { const r = R * (1 - i / 120); dome.push([-r, J + sk + H * f(r / R)]); } dome.push([-R, J + sk]);
    // the disk's top rises in a curve toward the dome (gentle at the rim, steep at the dome), then the blend rounds it in
    const sl = []; for (let i = 0; i <= 60; i++) { const r = Rd - (Rd - R) * i / 60, t = i / 60; sl.push([r, J + tb + rise * Math.pow(t, P.curve)]); }
    const disk = [[-Rd, J], [Rd, J], ...sl, [R * 0.5, J + tb + rise], [-R * 0.5, J + tb + rise], ...sl.slice().reverse().map(p => [-p[0], p[1]])];
    const zHi = J + sk + H + kk + tb + rise + 2, N = 140, o = [];
    for (let i = 0; i <= N; i++) { const t = i / N, r = Rd * (1 - Math.pow(t, 1.4)); let lo = J + 0.001, hi = zHi; for (let n = 0; n < 32; n++) { const m = (lo + hi) / 2; if (smin(sdPoly(dome, r, m), sdPoly(disk, r, m), kk) < 0) lo = m; else hi = m; } o.push([r, (lo + hi) / 2]); }
    o[0][1] = Math.min(o[0][1], J + tb); o[N] = [0, o[N][1]];
    return o; // from the disk edge to the apex
  }
  // lower profile of the base: bowl blended into the disk underside (old housing)
  function baseCurve(P, J, zb) {
    const R = P.domeR, Ro = P.bowlR, Rd = P.diskR, tb = P.diskT2, kk = Math.max(1e-6, P.blend2), rise = 0;
    const zs = J - Math.min(P.band, J - zb - 2), rf = Math.max(0, Math.min(P.flat / 2, Ro - 2)), n = P.round, bowl = [];
    for (let i = 0; i <= 90; i++) { const u = Math.sin(i / 90 * Math.PI / 2); bowl.push([rf + (Ro - rf) * Math.pow(Math.max(0, 1 - Math.pow(u, n)), 1 / n), zs - (zs - zb) * u]); }
    const bowlP = [[-Ro, J], [Ro, J]].concat(zs < J ? [[Ro, zs]] : [], bowl.slice(1), bowl.slice(1).reverse().map(p => [-p[0], p[1]]), zs < J ? [[-Ro, zs]] : []);
    const disk = [[-Rd, J], [-Rd, J - tb], [-R * 0.5, J - tb - rise], [R * 0.5, J - tb - rise], [Rd, J - tb], [Rd, J]];
    const N = 150, o = [];
    for (let i = 0; i <= N; i++) { const r = Rd * Math.pow(i / N, 0.9); let lo = zb - kk - tb - rise - 4, hi = J - 0.001; for (let m2 = 0; m2 < 32; m2++) { const md = (lo + hi) / 2; if (smin(sdPoly(bowlP, r, md), sdPoly(disk, r, md), kk) < 0) hi = md; else lo = md; } o.push([r, (lo + hi) / 2]); }
    o[N][1] = Math.max(o[N][1], J - tb); o[0] = [0, o[0][1]];
    return { o, rf, zs };
  }
  // a smooth lens bump under the disk: half-ellipsoid hanging below zTop
  const lens = (cx, cy, rot, a, b, h, zTop) => k(k(k(k(MF.sphere(1, 48)).scale([a, b, h])).rotate(0, 0, rot)).translate(cx, cy, zTop));
  const sector = (a0, a1, r0, r1, z0, z1) => { const n = Math.max(2, Math.ceil((a1 - a0) / (2 * D2R))), pts = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; pts.push([r1 * Math.cos(a), r1 * Math.sin(a)]); } if (r0 <= 0.01) pts.push([0, 0]); else for (let i = n; i >= 0; i--) { const a = a0 + (a1 - a0) * i / n; pts.push([r0 * Math.cos(a), r0 * Math.sin(a)]); } return ext(k(new CS([pts], 'NonZero')), z0, z1); };
  const angD = (a, b) => Math.abs((((a - b) % (2 * Math.PI)) + 3 * Math.PI) % (2 * Math.PI) - Math.PI);
  const ring = (r0, r1, z0, z1) => k(MF.difference(cyl(r1, z0, z1, 0, 0, SEG * 2), cyl(r0, z0 - 1, z1 + 1, 0, 0, SEG * 2)));

  function build(P, q = 'preview') {
    free(); const hq = q === 'export'; SEG = hq ? 288 : 72; SUB = hq ? 0.6 : 1.8; ARC = hq ? 14 : 5;
    M.setMinCircularAngle(hq ? 2 : 5); M.setMinCircularEdgeLength(hq ? 0.4 : 1.2);
    const T0 = Date.now(), tm = {}; const lap = n => { tm[n] = Date.now() - T0; };
    const out = { checks: [], warn: [], ok: [], num: {} };
    const X = out.warn, ok = out.ok, bad = out.checks;
    const zb0 = -P.pcbT, J = P.joint, R = P.R;
    const B = boardCS(P), bo = off(B, P.clr);
    const dR = P.domeR, Rd = P.diskR, dIn = dR - P.domeWall;
    const tip = P.outline ? Math.max(...P.outline.map(p => Math.hypot(p[0], p[1]))) : R + P.armLen;
    const depth = P.holH + P.pcbT + P.depthExtra + P.floor, zb = -depth; out.depth = depth; out.J = J;
    const st = P.stA.map(a => [P.stR * Math.cos(a * D2R), P.stR * Math.sin(a * D2R)]);
    const pg = P.pegA.map(a => [P.pegR * Math.cos(a * D2R), P.pegR * Math.sin(a * D2R)]);
    const L = leds(P); out.leds = L; out.st = st; out.pg = pg;
    // USB-C mouth and direction
    const SB = P.usbMode === 'sub' ? P.sub : null;
    let um, ud; if (SB) { um = [SB.x1, 0]; ud = [1, 0]; } else if (P.usbMode === 'tip') { um = [tip, 0]; ud = [1, 0]; } else if (P.usbMode === 'arm') { um = [P.usbX, -P.armW / 2]; ud = [0, -1]; } else { const a = P.usbA * D2R; um = [R * Math.cos(a), R * Math.sin(a)]; ud = [Math.cos(a), Math.sin(a)]; }
    const urot = Math.atan2(ud[1], ud[0]) / D2R, mdotd = um[0] * ud[0] + um[1] * ud[1], reach = -mdotd + Math.sqrt(Math.max(0, mdotd * mdotd - (um[0] ** 2 + um[1] ** 2) + Rd * Rd));
    out.usbPt = SB ? null : { um, ud, urot, reach };
    // sub-board stack (v8): heights in our frame
    const zBk = zb0, sb = SB ? { top: zBk - SB.top, bot: zBk - SB.top - SB.t, floor: zBk - SB.floor, slot1: zBk - SB.slotTop, slot0: zBk - SB.slotTop - SB.slotH, mouth: zBk - SB.mouth, yw: Math.max(SB.w / 2 + SB.cl, SB.screw ? SB.screw.y + SB.screw.soClr / 2 : 0) } : null;
    out.sb = sb;
    // twist-lock ring (old designer): it straddles the joint, carries the board on 3 screw tabs, twist-locks the top, snaps into the base
    const trapped = P.ringHold === 'trapped', spring = P.cupHold === 'spring';
    const c0 = P.lockC, ri = R + P.boardCl, ro = ri + P.lockW, hb = P.lockB, hL = P.lockH, cI = trapped ? ro + P.baseRingCl : ri, cO = trapped ? cI + P.collarW : ro;
    const rRi = ri - c0, rR = cO + c0, zr = hL + (trapped ? P.roofCl : 0.6), zg = hL - 1.4, roof = (rR - rRi) / 2;
    const rL = R - P.ledgeW, zL1 = zb0, zL0 = zb0 - P.ledgeT, dB = trapped ? J - (zL0 - (ri - rL) - 1.2) : P.ringDrop, zrB = dB + 0.6, zgB = dB - 2, gdT = Math.max(0.2, hb - c0 - 0.2), hbF = P.snapB + P.baseRingCl;
    const armHalf = Math.asin(Math.min(0.95, (P.armW / 2 + P.clr + 0.2) / ri)), lw = P.lugW / 2 * D2R, tw = P.twist * D2R;
    const gaps = [{ a: 0, h: armHalf }]; if (P.usbMode === 'edge') gaps.push({ a: P.usbA * D2R, h: Math.asin(Math.min(0.95, (P.usbW / 2 + 1.5) / ri)) });
    const inGap = (a, m) => gaps.some(g => angD(a, g.a) < g.h + m), inArm = (a, m) => angD(a, 0) < armHalf + m;
    let lug = null; for (let f = 0; f < 120 && !lug; f++) { const th = [0, 1, 2].map(i => (f + 120 * i) * D2R); if (th.every(t => !inArm(t, lw + 4 * D2R) && !inArm(t + tw, lw + 4 * D2R))) lug = th; }
    out.lug = lug; const lugs = lug || [0, 1, 2].map(i => (60 + 120 * i) * D2R);
        // the diffuser cup twists into the ring: 3 lugs on its foot drop down entry channels in the ring's bore and turn bayTwist deg
    const Rc = ri - P.cupCl, bz0 = 0.9, bz1 = bz0 + Math.max(1, P.bayLugH || 1), bw = P.bayLugW / 2 * D2R, btw = P.bayTwist * D2R;
    let bay = null; for (let f = 0; f < 120 && !bay; f++) { const th = [0, 1, 2].map(i => (f + 60 + 120 * i) * D2R); if (th.every(t => !inArm(t, bw + 3 * D2R) && !inArm(t + btw, bw + 3 * D2R) && !inArm(t + btw / 2, bw + 3 * D2R))) bay = th; }
    out.bay = bay; const bays = bay || [0, 1, 2].map(i => (90 + 120 * i) * D2R);
    out.lock = { ri, ro, rR, rRi, hb, zr, zg, dB, zgB, Rc, rL, cI, cO, trapped };
    const disc = P.latch === 'disc' && P.shell && !trapped, tA = Math.tan((P.ovhA || 55) * D2R); // tA: walls close in at ovhA from flat (was 40, an inverted tan)
    // latch disc numbers: collar rC0..rC1, lugs to rC1 + bite, the top's lip from rTip out to its solid rim at rS0
    const LT = disc ? (() => { const rC1 = P.latchR, rF0 = rC1 - P.flangeL, rC0 = rF0 - P.discBand, rTip = rC1 + P.latchCl, rS0 = rC1 + P.latchBite + P.latchCl, tl = Math.tan(P.latchAng * D2R);
      const zl = (r) => J + P.latchTip + (r - rTip) * tl, lugW = P.latchLugW * D2R, T = P.latchTwist * D2R, m = 1 * D2R, N = P.latchN;
      const at = [...Array(N)].map((_, i) => (P.latchA0 + 360 * i / N) * D2R);
      return { rC0, rF0, rC1, rTip, rS0, tl, zl, lugW, T, m, N, at, zTop: J + P.latchTopH, rIn: ro + P.snapB + P.baseRingCl + P.discCl }; })() : null;
    // the disc's hooks and the base's slots: stem hr0..hr1, foot out to hr2, its top face falling outward at hookAng (so it prints, disc upside down);
    // the base's lip is parallel to it, hookZCl above. Locked at the lug angles; the disc goes in hookTwist further round and turns back (clockwise) to lock.
    const HK = disc ? (() => { const hr0 = P.hookR, hr1 = hr0 + P.hookW, cl = P.hookCl, hr2 = hr1 + cl + P.hookBite, th = Math.tan(P.hookAng * D2R);
      const zLip = (r) => J - P.hookLip - Math.max(0, r - hr1 - cl) * th, zA = J - P.hookLip - P.hookZCl, zB = zA - P.hookBite * th, zF = zB - P.hookFoot, zFloor = zF - P.hookSag;
      return { hr0, hr1, hr2, cl, th, zLip, zA, zB, zF, zFloor, ha: P.hookArc * D2R, tw: P.hookTwist * D2R, m: 1 * D2R, nubA: P.tabA * D2R, nubW: P.tabNubW / ((P.tabR[0] + P.tabR[1]) / 2), zNub: J - P.tabNub }; })() : null;
    out.latch = LT ? { rC0: LT.rC0, rC1: LT.rC1, rTip: LT.rTip, rS0: LT.rS0, zTop: LT.zTop, rIn: LT.rIn, at: LT.at, hr0: HK.hr0, hr2: HK.hr2, zFloor: HK.zFloor, tab0: P.tabR[0] } : null;
    out.keepout = { front: [Rc - P.cupWall - 0.3, R], back: [rL - 0.3, R] };
    const touchCS = k(B.intersect(k(k(CS.square([tip + 10 - P.touchX0, 200])).translate(P.touchX0, -100))));
    out.cs = { touch: touchCS.toPolygons(), board: B.toPolygons(), shell: k(CS.circle(Rd, SEG * 2)).toPolygons(), bowl: k(CS.circle(P.bowlR, SEG * 2)).toPolygons() };

    // ---------- top: dome blended into a thin disk ----------
    // the rim's edge, like a steel plate's rolled rim: the top and base meet in one round bead (radius rho) at the joint,
    // and the base's underside curves up into it over the last few mm instead of ending in a square block
    const tb = P.diskT, eT = Math.min(P.edgeT == null ? tb : P.edgeT, P.diskT2 - 0.3), rho = (tb + eT) / 2, bz = J + (tb - eT) / 2, bx = Rd - rho, aJ = Math.asin(Math.max(-1, Math.min(1, (J - bz) / rho))) / D2R;
    const rJ = bx + rho * Math.cos(aJ * D2R);
    const tc = (() => { const t0 = topCurve(P, J), cut = bx - 0.3; return [...arc(bx, bz, rho, aJ, 90, 16), ...t0.filter((p) => p[0] < cut)]; })(); out.topCurve = tc; out.apex = tc[tc.length - 1][1];
    const topCS = revCS([[rJ, J], ...tc]);
    let top, post = null;
    const zAtTop = (r) => { for (let i = 1; i < tc.length; i++) { const a = tc[i - 1], b = tc[i]; if ((a[0] - r) * (b[0] - r) <= 0 && a[0] !== b[0]) return a[1] + (b[1] - a[1]) * (r - a[0]) / (b[0] - a[0]); } return null; };
    {
      const big = P.shell || dIn > rR + hb + 1, floorIn = Rc + 0.8, zFl = J + zr + P.ringCover; out.topFloor = big ? { r: floorIn, z: zFl } : null;
      let innerCS;
      if (P.shell) {
        // one wall (domeWall) under the whole outer surface, from the crown out to the rim, over a flat floor plate (floorT)
        // on the joint plane. The plate carries the lock wall round the ring out to the rim, sits 0.2 mm over the arm like
        // the old flat underside, and is the lit floor seen through the shoulder. Near the rim, where the gap between plate
        // and wall would be thinner than gapMin, it stays solid (an opening of the cavity removes the sliver).
        const rLock = rR + hb + 2; out.rLock = rLock;
        const ss = (x, a, b) => { const t2 = Math.min(1, Math.max(0, (x - a) / Math.max(1e-6, b - a))); return t2 * t2 * (3 - 2 * t2); };
        const wallAt = (r) => P.domeWall + (P.rimWall - P.domeWall) * ss(r, P.wallTaper[0], P.wallTaper[1]);
        const plateAt = (r) => P.floorT + (P.rimFloorT - P.floorT) * ss(r, P.floorTaper[0], P.floorTaper[1]);
        out.wallAt = wallAt; out.plateAt = plateAt;
        // the wall's inside: each point of the outer curve moved in along its normal by the wall there
        const inn = []; for (let i = 0; i < tc.length; i++) { const a = tc[Math.max(0, i - 1)], b2 = tc[Math.min(tc.length - 1, i + 1)], p0 = tc[i];
          let tx = b2[0] - a[0], tz = b2[1] - a[1]; const l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l; // tangent, running inward (r falling)
          const nx = tz, nz = -tx, w0 = wallAt(p0[0]); inn.push([p0[0] + nx * w0, p0[1] + nz * w0]); } // normal pointing into the part (down and out)
        // make sure the normal points down into the part (below the outer surface)
        if (inn.length > 2 && inn[Math.floor(inn.length / 2)][1] > tc[Math.floor(inn.length / 2)][1]) for (let i = 0; i < inn.length; i++) { const p0 = tc[i]; inn[i] = [2 * p0[0] - inn[i][0], 2 * p0[1] - inn[i][1]]; }
        const inR = inn.filter((q) => q[0] > 0.2).concat([[0, inn[inn.length - 1][1]]]);
        const under = k(new CS([[[rJ + 5, J - 20], [rJ + 5, inR[0][1]], ...inR, ...inR.slice().reverse().map((q) => [-q[0], q[1]]), [-(rJ + 5), inR[0][1]], [-(rJ + 5), J - 20]]], 'Positive'));
        let cav;
        if (disc) { // open underneath inside the latch's lip (no floor plate: supports stand on the bed and come out from below); solid outside it
          cav = k(under.intersect(k(k(CS.square([2 * LT.rS0, 600])).translate(-LT.rS0, J - 5))));
          out.topFloor = null;
        } else {
        const pl = []; for (let i = 0; i <= 120; i++) { const r = rJ * i / 120; pl.push([r, J + plateAt(r)]); }
        const above = k(new CS([[[rJ, 600], [-rJ, 600], ...pl.slice().reverse().map((q) => [-q[0], q[1]]), ...pl.slice(1)]], 'Positive'));
        cav = k(under.intersect(above));
        cav = k(cav.intersect(k(k(CS.square([2 * rJ - 2, 600])).translate(-rJ + 1, J - 5))));
        cav = k(cav.subtract(k(k(CS.square([2 * rLock, zFl - J + 1])).translate(-rLock, J - 1))));
        }
        cav = open(cav, P.gapMin / 2);
        innerCS = cav; out.cavPolys = cav.toPolygons();
        if (disc && P.modSup) {
          // the underside: the cavity's top edge, r from 0 to the lip
          const Q = out.cavPolys, zU = (r) => { let best = null; Q.forEach((q) => { for (let i = 0; i < q.length; i++) { const a = q[(i + q.length - 1) % q.length], b2 = q[i]; if ((a[0] - r) * (b2[0] - r) <= 0 && a[0] !== b2[0]) { const z = a[1] + (b2[1] - a[1]) * (r - a[0]) / (b2[0] - a[0]); if (best == null || z > best) best = z; } } }); return best; };
          const sl = (r) => { const a = zU(Math.max(0, r - 0.5)), b2 = zU(r + 0.5); return a == null || b2 == null ? 90 : Math.atan2(Math.abs(a - b2), r + 0.5 - Math.max(0, r - 0.5)) / D2R; };
          const rMax = LT.rTip - P.supXY; let rA = 0; for (let r = 0; r < rMax; r += 0.25) { if (sl(r) >= P.supA) break; rA = r; }
          let rB = rMax; for (let r = rMax; r > rA + 5; r -= 0.25) { if (sl(r) >= P.supA) break; rB = r; }
          const band = (r0, r1, top, bot) => { const n = Math.max(4, Math.ceil((r1 - r0) / 0.5)), up = [], dn = []; for (let i = 0; i <= n; i++) { const r = r0 + (r1 - r0) * i / n, z = zU(r); up.push([r, top(z)]); dn.push([r, bot(z)]); }
            return k(new CS([[...dn, ...up.reverse()]], 'Positive')); };
          const gap = 0.02, tS = P.supSkin;
          const skinCS = [], bodyCS = [];
          if (rA > 1) { skinCS.push(band(0, rA, (z) => z - gap, (z) => z - gap - tS)); bodyCS.push(band(0, rA - P.supXY, (z) => z - gap - tS, () => J)); }
          if (rB < rMax - 1) { skinCS.push(band(rB, rMax, (z) => z - gap, (z) => Math.max(J, z - gap - tS))); bodyCS.push(band(rB + P.supXY, rMax, (z) => Math.max(J + 0.2, z - gap - tS), () => J)); }
          const mir = (c) => k(CS.union([c, k(c.mirror([1, 0]))]));
          let skin = skinCS.length ? revolveCS(mir(k(CS.union(skinCS)))) : null, body = bodyCS.length ? revolveCS(mir(k(CS.union(bodyCS)))) : null;
          // slits through the shoulder's ring of support, so it comes out in pieces
          if (rB < rMax - 1 && P.supSlits > 0) { const sls = []; for (let i = 0; i < P.supSlits; i++) { const a = (i + 0.5) * 2 * Math.PI / P.supSlits, w = 0.6 / rB; sls.push(sector(a - w / 2, a + w / 2, rB - 1, rMax + 1, J - 1, J + 20)); }
            const SL = U(sls); if (skin) skin = k(MF.difference(skin, SL)); if (body) body = k(MF.difference(body, SL)); }
          out.sup = { skin, body, rA, rB, rMax };
        }
      } else {
        const inner = k(CS.union([k(topCS.offset(-P.domeWall, 'Round')), k(k(CS.square([dIn, P.domeWall + 2])).translate(0, J - 1))]));
        innerCS = k(inner.intersect(k(k(CS.square([dIn, 400])).translate(0, J - 1))));
        if (big) innerCS = k(innerCS.subtract(k(k(CS.square([dIn + 1 - floorIn, zFl - J + 1])).translate(floorIn, J - 1))));
      }
      const rec = big ? k(new CS([[[0, J - 1], [0, J + zr + 2], [floorIn, J + zr + 2], [floorIn, J + zr], [rR, J + zr], [rR, J + zg + gdT], [rR + gdT, J + zg], [rR, J + zg - gdT], [rR, J - 1]]], 'NonZero')) : k(new CS([[[0, J - 1], [0, J + zr + 2], [Math.min(dIn, rR - 0.5), J + zr + 2], [Math.min(dIn, rR - 0.5), J + zr + Math.max(0, rR - dIn)], [rR, J + zr], [rR, J + zg + gdT], [rR + gdT, J + zg], [rR, J + zg - gdT], [rR, J - 1]]], 'NonZero'));
      const cut = disc ? [revolveCS(innerCS)] : [revolveCS(innerCS), k(rec.revolve(SEG * 2))];
      if (!disc) lugs.forEach(t => { cut.push(sector(t + tw - lw - 2 * D2R, t + tw + lw + 2 * D2R, rR - 0.05, rR + hb + 0.15, J - 1, J + zg + hb)); cut.push(sector(t - lw - D2R, t + lw + D2R, rR - 0.05, rR + hb + 0.15, J + zg - hb, J + zg + hb)); });
      const rp = (P.touchX0 + tip) / 2, zPad = (() => { for (let i = 1; i < tc.length; i++) { const a = tc[i - 1], b = tc[i]; if ((a[0] - rp) * (b[0] - rp) <= 0 && a[0] !== b[0]) return a[1] + (b[1] - a[1]) * (rp - a[0]) / (b[0] - a[0]); } return J + P.diskT; })();
      if (P.win === 'open') cut.push(ext(off(touchCS, -P.winLap), J - 1, out.apex));
      else if (P.win === 'solid') { // touch straight through the solid rim: nothing cut
        let lo = 1e9, hi = 0; for (let r = P.touchX0; r <= tip + 1e-6; r += 1) { const z = zAtTop(r); if (z != null) { lo = Math.min(lo, z); hi = Math.max(hi, z); } } out.num.padPlastic = [lo - J, hi - J];
      }
      else { // concealed: a pocket from below whose ceiling follows the rim's surface, a skin's thickness under it
        const tp = off(touchCS, 0.5), inset = revolveCS(k(topCS.offset(-P.skin, 'Round')));
        cut.push(ext(tp, J - 1, Math.min(J + P.skin + 0.5, zPad - P.skin - 0.3)), k(ext(tp, J, out.apex).intersect(inset)));
        // the pocket's air gap kills touch through the skin, so a post of conductive filament fills it: its foot sits just over the pad
        // (flush with the top's underside, so it clears the base while the top twists on) and its crown under the skin
        if (P.touchPost) { const pp = off(touchCS, 0.5 - P.postCl); post = U([ext(pp, J, J + P.skin + 0.5), k(ext(pp, J, out.apex).intersect(revolveCS(k(topCS.offset(-(P.skin + P.postCl), 'Round')))))]); }
        let hi = 0; for (const r of [P.touchX0, (P.touchX0 + tip) / 2, tip]) { const z = zAtTop(r); if (z != null) hi = Math.max(hi, z); } out.num.padAir = hi - P.skin - J;
      }
      top = k(MF.difference([revolveCS(topCS), ...cut]));
      if (disc) {
        // the lip the disc's lugs lock under: from rTip out into the solid rim, its top face rising outward at latchAng, so a pull
        // on the top squeezes the disc's collar in and the top's rim out (both whole hoops). Gaps let the lugs drop in; a stop
        // ends the turn; a small bump just behind each locked lug clicks as the lug's tail passes it.
        const lipCS = (dz) => k(new CS([[[LT.rTip, J - 0.01], [LT.rS0 + 0.6, J - 0.01], [LT.rS0 + 0.6, LT.zl(LT.rS0 + 0.6) + dz], [LT.rTip, J + P.latchTip + dz]]], 'NonZero'));
        const lip = k(lipCS(0).revolve(SEG * 2)), bump = k(lipCS(P.latchBump).revolve(SEG * 2)), parts = [], gaps2 = [], stopA = Math.max(0.1, P.latchStop == null ? 1 : P.latchStop) * D2R;
        LT.at.forEach((t) => { const g0 = t - LT.T - LT.lugW / 2 - LT.m, g1 = t - LT.T + LT.lugW / 2 + LT.m; gaps2.push(sector(g0, g1, LT.rTip - 1, LT.rS0 + 0.05, J - 1, LT.zTop + 0.15));
          parts.push(k(bump.intersect(sector(g1, t - LT.lugW / 2 - 0.2 * D2R, LT.rTip - 1, LT.rS0 + 1, J - 1, LT.zTop + 1))));
          parts.push(sector(t + LT.lugW / 2 + stopA, t + LT.lugW / 2 + stopA + 4 * D2R, LT.rTip, LT.rS0 + 0.6, J, Math.min(LT.zTop + 0.4, J + 2.6))); });
        // a 45 deg gusset in the corner over the lip's root, so the pocket's roof closes in on its own when the top prints (rim down)
        // instead of hanging flat; it stays a constant gap above the lugs' chamfered tops
        const zg = LT.zl(LT.rS0) + 0.3, wg = 1.7, gus = k(k(k(new CS([[[LT.rS0 + 0.5, zg - 0.5], [LT.rS0, zg], [LT.rS0 - wg, zg + wg], [LT.rS0 + 0.5, zg + wg]]], 'NonZero')).revolve(SEG * 2)).intersect(revolveCS(topCS)));
        top = k(MF.difference([U([top, lip, gus, ...parts]), ...gaps2]));
        // the lip's gaps must not cut into the solid rim beyond rS0
      }
    }
    lap('top');
    { // per-layer heights, print frame (the top's joint face on the bed): z = 0 at J
      const segs = []; for (let i = 1; i < tc.length; i++) { const a = tc[i - 1], b = tc[i], z0 = Math.min(a[1], b[1]) - J, z1 = Math.max(a[1], b[1]) - J; segs.push([z0, z1, Math.atan2(Math.abs(b[1] - a[1]), Math.abs(b[0] - a[0])) / D2R]); }
      const H = out.apex - J, slopeAt = (z, w) => { let m = 90; segs.forEach(([z0, z1, ang]) => { if (z1 >= z - w && z0 <= z + w) m = Math.min(m, ang); }); return m; };
      const want = (z, h) => Math.min(P.vlhMax, Math.max(P.vlhMin, P.vlhCusp / Math.max(0.05, Math.cos(slopeAt(z, Math.max(0.3, h)) * D2R))));
      // forward pass from the first layer, then a backward pass so the height also eases down ahead of flatter bands
      const L = [P.vlhFirst]; let z = P.vlhFirst; while (z < H - 1e-6) { const prev = L[L.length - 1]; let h = Math.min(want(z, prev), prev + P.vlhStep); h = Math.max(P.vlhMin, h); L.push(h); z += h; } // the last layer may overshoot the crown: the slicer stops at the model's top
      for (let pass = 0; pass < 3; pass++) for (let i = L.length - 2; i >= 1; i--) if (L[i] > L[i + 1] + P.vlhStep) L[i] = L[i + 1] + P.vlhStep;
      // re-walk with the eased heights so the layers add up to the top; group equal heights (to 0.01) into ranges for the slicer
      const layers = []; z = 0; for (let i = 0; i < L.length && z < H - 1e-6; i++) { const h = i === 0 ? L[0] : Math.round(L[i] * 100) / 100; layers.push([z, h]); z += h; }
      const ranges = []; layers.slice(1).forEach(([z0, h]) => { const r = ranges[ranges.length - 1]; if (r && Math.abs(r[2] - h) < 1e-6) r[1] = z0 + h; else ranges.push([z0, z0 + h, h]); });
      if (ranges.length) ranges[ranges.length - 1][1] = Math.max(ranges[ranges.length - 1][1], H + 0.5);
      out.layerPlan = { first: P.vlhFirst, count: layers.length, height: H, ranges: ranges.map(([a, b, h]) => [+a.toFixed(3), +b.toFixed(3), h]) };
    }

    // the module's antenna end, grown by g (and open upward to the top when g > 0)
    const antClear = (g) => { const c = Math.cos(P.modRot * D2R), sn = Math.sin(P.modRot * D2R), u = P.modL / 2 - P.antL / 2 + (g > 0 ? 2 : 0), L2 = P.antL + (g > 0 ? 4 + 2 * g : 0);
      const z0 = zb0 - P.modH - g, z1 = g > 0 ? J + 1 : zb0; return box(L2, P.modW + 2 * g, z1 - z0, P.modX + u * c, P.modY + u * sn, z0, P.modRot); };
    // ---------- base: rounded bowl blended into the disk underside ----------
    const bc = baseCurve(P, J, zb);
    { // underside: flat, then an eased curve (zero slope at both ends) up into the bead over edgeRun mm
      const zU = J - P.diskT2, zE = J - eT, r0 = Math.max(bx - P.edgeRun, Rd * 0.6), ease = (t) => t * t * (3 - 2 * t), o2 = bc.o.filter((p) => p[0] < r0);
      for (let i = 0; i <= 24; i++) { const r = r0 + (bx - r0) * i / 24, zb2 = bc.o.reduce((a, p) => (Math.abs(p[0] - r) < Math.abs(a[0] - r) ? p : a))[1]; o2.push([r, Math.max(zb2, zU + (zE - zU) * ease(i / 24))]); }
      o2.push(...arc(bx, bz, rho, -90, aJ, 12).slice(1)); bc.o = o2; out.edge = { r0, rho, eT };
    }
    out.baseCurve = bc.o;
    const baseCS = revCS([...bc.o, [0, J]]);
    const zSo = zb0 - P.stH, zDisk = J - P.diskT2;
    let base;
    {
      const outer = revolveCS(baseCS);
      // bumps under the ESP32 module and the USB-C where the disk is too thin for them
      const bumps = [], needM = zb0 - P.modH - 0.4 - P.baseWall;
      const lensFor = (cx, cy, rot, hl, hw, need) => { if (need >= zDisk - 0.05) return null; const a = hl + P.bumpGrow, b = hw + P.bumpGrow, f = Math.sqrt(Math.max(0.05, 1 - (hl / a) ** 2 - (hw / b) ** 2)), h = (zDisk - need) / f + 0.2; return { m: lens(cx, cy, rot, a, b, h, zDisk + 0.01), h }; };
      const bm = SB ? null : lensFor(P.modX, P.modY, P.modRot, P.modL / 2 + 0.5, P.modW / 2 + 0.5, Math.min(needM, zb0 - P.modH - 1 - P.baseWall)); if (bm) { bumps.push(bm.m); out.bumpM = bm.h; } // with the keel, the keel carries the module's pocket
      if (SB) {
        // a keel under the arm for the sub-board, moulded into the base. Its section is round (a cylinder along the arm just big
        // enough to keep a wall round the sub-board cavity and the port slot), smooth-unioned with the bowl as the old designer
        // blends the bowl into the disk: the sides fall away in gentle slopes and the back bridges into the bowl. The nose is a
        // short ellipsoid that ends just past the socket, so the port opens only round the plug. Meshed from the distance field.
        const xF = SB.x1 + SB.cl + SB.front, x0 = SB.push[0] - P.baseWall - 2, kb = P.podBlend, xb = 20, xn = SB.x1 + SB.cl + 1.6, ns = P.podNose, zc = zDisk + 2.5, Qb = out.baseCurve.concat([[0, J]]);
        // with screws the keel keeps a wall's thickness under the two screw holes (blind, from above: nothing opens to the outside)
        const scK = SB.screw ? Math.hypot(SB.screw.y + SB.screw.clr / 2, zc - (-SB.screw.headRecess - SB.screw.len - SB.screw.seatLow - SB.screw.tipRoom)) : 0;
        const Rk = Math.max(Math.hypot(sb.yw, zc - sb.floor), Math.hypot(SB.slotW / 2, zc - sb.slot0), scK) + P.baseWall, hw = Math.sqrt(Math.max(0, Rk * Rk - (zc - zDisk) ** 2)), zc0 = zc - Rk;
        const keelD = (x, y, z) => { const dx = x > xn ? (x - xn) * ns : x < xb ? xb - x : 0; return Math.hypot(dx, y, z - zc) - Rk; };
        const ylim = Rk + kb * 1.6 + 4, zLo = zb - 1, zHi = zDisk + 1.5; // down to the bowl's floor, so the blend into the bowl is never clipped
        const kAt = (x) => { const t = Math.min(1, Math.max(0, (xn - x) / 24)); return P.podNoseBlend + (kb - P.podNoseBlend) * t * t * (3 - 2 * t); }; // gentle along the sides, tighter at the nose
        // the port: a rounded tunnel a little bigger than the 12.8 x 7.0 slot, cut out of the field with a smooth difference so
        // its mouth flares into the nose (radius portRound) instead of leaving a step
        const tc0 = sb.mouth, thy = SB.plugW / 2 + 0.35, thz = SB.plugH / 2 + 0.35, tr = 1.0, tx0 = SB.x1 + 0.02 + SB.bezT + 0.05; // one clean rounded frame round the plug, in front of the port bezel
        const tunD = (x, y, z) => { const qx = tx0 - x, qy = Math.abs(y) - (thy - tr), qz = Math.abs(z - tc0) - (thz - tr); const m = Math.max(qy, qz); return Math.max(qx, Math.hypot(Math.max(qy, 0), Math.max(qz, 0)) + Math.min(m, 0) - tr); };
        const smax = (a, b, kk) => -smin(-a, -b, kk);
        const F = ([x, y, z]) => -smax(smin(sdPoly(Qb, Math.hypot(x, y), z), keelD(x, y, z), kAt(x)), -tunD(x, y, z), Math.max(1e-3, P.portRound * Math.min(1, Math.max(0, (x - tx0 - 0.8) / 3))));
        const chin = k(MF.levelSet(([x, y, z]) => F([x, y, z]) - 0.2, { min: [xb + 2, -ylim, zLo], max: [Math.min(Rd - 2, xn + Rk / ns + kb / ns + 4), ylim, zHi] }, hq ? 0.4 : 0.75));
        // how far the slot must run before it reaches open air under the rim
        let xEnd = xF; for (let x = xF; x < Rd; x += 0.5) { const inside = [0, SB.slotW / 2, -SB.slotW / 2].some((y) => [sb.slot0, (sb.slot0 + sb.slot1) / 2, sb.slot1 - 0.05].some((z) => F([x, y, z]) > 0)); if (!inside) break; xEnd = x; }
        out.slotEnd = xEnd + 0.8;
        // thinnest wall round the cavity and slot (the field is close to a distance near the keel's surface)
        let wall = 1e9; for (let x = SB.push[0]; x <= SB.x1 - 1; x += 1) for (const sy of [-1, 1]) { const pts = x < tx0 - P.portRound ? [[sb.yw, sb.floor], [sb.yw, (sb.floor + zb0) / 2], [0, sb.floor]] : [[sb.yw, sb.floor], [sb.yw, (sb.floor + zb0) / 2]]; pts.forEach(([y, z]) => { const f = F([x, sy * y, z]); if (f < wall) { wall = f; out.num.keelWallAt = [x, sy * y, z]; } }); }
        out.num.keelWall = wall;
        bumps.push(chin); out.chin = { z: zc0, depth: zDisk - zc0, x0, xF, hw };
      } else {
        const uc = [um[0] - ud[0] * P.usbD / 2, um[1] - ud[1] * P.usbD / 2];
        const bu = lensFor(uc[0], uc[1], urot, P.usbD / 2 + 0.6, P.usbW / 2 + 0.6, zb0 - P.usbH - 0.4 - P.baseWall); if (bu) { bumps.push(bu.m); out.bumpU = bu.h; }
      }
      const solid = bumps.length ? k(MF.union([outer, ...bumps]).intersect(cyl(Rd, zb - 50, J, 0, 0, SEG * 2))) : outer;
      // cavity: inside the wall, opening 45 deg below the board ledge, and closing in at 50 deg round the holder so it prints upside down
      const innerB = revolveCS(k(baseCS.offset(-P.baseWall, 'Round')));
      // printed upside down, the cavity may only close in at 50 deg as it gets deeper: near the board it follows the board outline,
      // deeper down a cone round the centre and a draft round the 18650 holder
      const D = 10.5, kin = open(close(off(B, -P.ledge), P.fil), D + 0.5);
      const shrink = sweep(loopOf(kin), [[-D, zb0 + 0.01], [0.01, zb0 + 0.01], [-D, zb0 - D * tA]]);
      // the cone under the board closes in at ovhA; the bowl is too shallow for it to close to a point, so it meets the floor in a bridge
      const rC = R - P.ledge, rCone = rC - D * 0.6, cone = k(k(new CS([[[0, zb0 + 0.01], [rCone, zb0 + 0.01], [0, zb0 - rCone * tA]]], 'NonZero')).revolve(SEG * 2));
      const hr = k(k(k(CS.square([P.holL + 2, P.holW + 2], true)).rotate(P.holRot)).translate(P.holX, P.holY));
      const hrR = off(off(hr, -2), 2), zf = zb + P.floor;
      const dr = U([sweep(loopOf(hrR), [[-1.5, zf], [0, zf], [(zb0 - zf) / tA + 2, zb0 + 2], [-1.5, zb0 + 2]]), ext(off(hrR, -1.1), zf, zb0 + 2)]);
      // below the holder the bowl's round bottom would make the cavity's ceiling (upside down) a shallow overhang: fill it, so the
      // holder's pocket ends in a short bridge (its width) just under the holder (the extra plastic sits low, which steadies the lamp)
      const zHB = zb0 - P.holH - 0.5;
      const cav = k(innerB.intersect(U([shrink, cone, k(dr.intersect(cyl(Rd, zHB, J + 10, 0, 0, SEG * 2)))])));
      const cutA = [ext(bo, zb0, J + 6), cav];
      cutA.push(box(P.modL + 1, P.modW + 1, P.modH + 0.4 + 0.01, P.modX, P.modY, zb0 - P.modH - 0.4, P.modRot));
      (P.pockets || []).forEach(([, x0, x1, y0, y1, d]) => cutA.push(box(x1 - x0, y1 - y0, d + 0.01, (x0 + x1) / 2, (y0 + y1) / 2, zb0 - d)));
      cutA.push(antClear(1.3));
      base = k(MF.difference([solid, ...cutA]));
      // recess for the centre ring (and, with snap fingers, the groove their bead clicks into)
      const lw1 = ri - rL, bc = P.baseRingCl, rO2 = ro + bc, zRb = J - dB;
      const sdS = bc * (1 + tA) - Math.max(0, P.ringSeat || 0), gdS = Math.max(0, P.snapPre || 0) > 0 || P.ringSeat === 0 ? bc + 0.1 + Math.max(0, P.snapPre || 0) : 0;
      out.num.ringSeat = { seat: Math.max(0, P.ringSeat || 0), pre: Math.max(0, P.snapPre || 0), groove: gdS };
      const recPts = trapped
        ? [[rL - bc, J + 1], [rL - bc, zL0 - bc], [ri - bc, zL0 - bc - lw1], [ri - bc, zRb - bc], [rO2, zRb - bc], [rO2, J + 1]]
        // the cone under the ring's ledge is its seat: the same cone as the ledge's underside, ringSeat below it (it was 0.73 mm below).
        // The groove sits gdS lower than the ring's bead: 0.4 mm takes up the clearance between their 45 deg faces, snapPre is squeeze.
        : [[rL - bc, J + 1], [rL - bc, zL0 - bc + sdS], [ri - bc, zL0 - bc - lw1 * tA + sdS], [ri - bc, J - zrB], [(ri - bc + rO2) / 2, J - zrB - tA * (rO2 - ri + bc) / 2], [rO2, J - zrB], [rO2, J - zgB - gdS - hbF], [rO2 + hbF, J - zgB - gdS], [rO2, J - zgB - gdS + hbF], [rO2, J + 1]];
      base = k(MF.difference([base, k(k(new CS([recPts], 'NonZero')).revolve(SEG * 2))]));
      if (disc) {
        // slots for the disc's hooks: an entry (open) and, clockwise of it, a channel under a lip; the channel's end is the stop.
        // Printed joint-face down, the lip sits on the bed and the channel's roof is a short bridge.
        const c = HK.cl, under = k(k(new CS([[[HK.hr0 - c, J + 1], [HK.hr1 + c, J + 1], [HK.hr1 + c, J - P.hookLip], [HK.hr2 + c, HK.zLip(HK.hr2 + c)], [HK.hr2 + c, HK.zFloor], [HK.hr0 - c, HK.zFloor]]], 'NonZero')).revolve(SEG * 2));
        const sl = []; LT.at.forEach((t) => { sl.push(k(under.intersect(sector(t - HK.ha / 2 - HK.m, t + HK.tw + HK.ha / 2 + HK.m, HK.hr0 - 2, HK.hr2 + 2, HK.zFloor - 1, J + 2))));
          sl.push(sector(t + HK.tw - HK.ha / 2 - HK.m, t + HK.tw + HK.ha / 2 + HK.m, HK.hr0 - c, HK.hr2 + c, HK.zFloor, J + 1)); });
        // pocket for the lock tab's nub, where it sits once the disc is home
        { const c2 = P.tabCl, ca = c2 / P.tabR[0]; sl.push(sector(HK.nubA - HK.nubW / 2 - ca, HK.nubA + HK.nubW / 2 + ca, P.tabR[0] - c2, P.tabR[1] + c2, HK.zNub - 0.3, J + 1)); }
        base = k(MF.difference([base, ...sl]));
      }
      if (trapped) {
        // the top twist-locks onto this collar on the base; the ring is trapped between the two
        const sc = 0.35, col = k(k(new CS([[[cI, J - 0.6], [cO, J - 0.6], [cO, J + zg - hb + 0.1], [cO + hb - 0.1, J + zg], [cO, J + zg + hb - 0.1], [cO, J + hL - sc], [cO - sc, J + hL], [cI, J + hL]]], 'NonZero')).revolve(SEG * 2));
        const cc = [ext(bo, zb0, J + 6), ...gaps.map(g => sector(g.a - g.h, g.a + g.h, cI - 1, cO + hb + 2, J - 2, J + hL + 1))];
        lugs.forEach((t, i) => { const nx = lugs[(i + 1) % 3] + (i === 2 ? 2 * Math.PI : 0); cc.push(sector(t + lw, nx - lw, cO - 0.02, cO + hb + 1, J + 0.15, J + zg + hb + 0.3)); });
        base = U([base, k(MF.difference([col, ...cc]))]);
      }
      const cut = [];
      if (SB) {
        const cx1 = SB.x1 + 0.02 + SB.bezT + 0.05, cav = box(cx1 - SB.push[0], 2 * sb.yw, zb0 + 0.01 - sb.floor, (SB.push[0] + cx1) / 2, 0, sb.floor);
        // pocket for the port bezel: a plate a lip bigger than the frame, between the socket's face and the frame
        const bez = { x0: SB.x1 + 0.02, hy: SB.plugW / 2 + 0.35 + SB.bezLip, hz: SB.plugH / 2 + 0.35 + SB.bezLip };
        const bezPocket = rrx(SB.x1 - 0.01, SB.x1 + 0.02 + SB.bezT + 0.05, bez.hy, bez.hz, 1.2 + SB.bezLip, sb.mouth);
        base = k(MF.difference([base, cav, bezPocket])); // the port itself is the rounded tunnel in the keel's field
        out.bez = bez;
        // supports under the sub-board's long edges, and push stops behind its −x end (clear of the FPC fold)
        const keepIn = [];
        [-1, 1].forEach((s2) => {
          keepIn.push(box(SB.x1 - (SB.x0 - SB.cl), sb.yw - SB.sup + 0.01, sb.bot - sb.floor + 0.01, (SB.x0 - SB.cl + SB.x1) / 2, s2 * (SB.sup + sb.yw) / 2, sb.floor - 0.01));
          keepIn.push(box(SB.x0 - SB.cl - SB.push[0] + 0.01, sb.yw - SB.push[1] + 0.01, sb.top - sb.floor + 0.01, (SB.push[0] + SB.x0 - SB.cl) / 2, s2 * (SB.push[1] + sb.yw) / 2, sb.floor - 0.01));
        });
        base = U([base, ...keepIn]);
        if (SB.screw) {
          // with screws the two supports are solid shoulders from the socket's trench (|y| sup) out to the cavity's sides, seatLow below
          // the sub-board. Each has a blind hole for the screw, a pocket under it for the nut, and a shaft beside that (towards the
          // lamp's middle) open to the shoulder's top: the nut drops down the shaft and slides under the roof. Nothing opens to the
          // trench or the outside. The plastic between nut and sub-board (nutRoof) is squeezed, nothing is pulled.
          const sc = SB.screw, fix = sc.fix || 'nut', zTop = sb.bot - sc.seatLow, zN1 = zTop - sc.nutRoof, zN0 = zN1 - sc.nutT - sc.nutCl - sc.nutSag - sc.nutLip, zTip = -sc.headRecess - sc.len - sc.seatLow - sc.tipRoom, cuts2 = [];
          const rH = fix === 'insert' ? sc.insHole / 2 : sc.pilot / 2, hx = fix === 'nut' ? sc.nutAF * 0.5774 + sc.nutCl : rH, hy = fix === 'nut' ? sc.nutAF / 2 + sc.nutCl : rH, Ls = fix === 'nut' ? 2 * sc.nutAF * 0.5774 + sc.nutShaft : 0;
          if (sc.seatLow > 0) cuts2.push(box(SB.x1 - (SB.x0 - SB.cl) + 0.04, 2 * sb.yw - 0.02, sc.seatLow + 0.02, (SB.x0 - SB.cl + SB.x1) / 2, 0, zTop));
          [-1, 1].forEach((s2) => { const Y = s2 * sc.y;
            if (fix === 'nut') cuts2.push(cyl(sc.clr / 2, zN1 - 0.01, sb.bot + 0.5, sc.x, Y, 48), box(2 * hx, 2 * hy, zN1 - zN0, sc.x, Y, zN0),
              box(Ls + 0.02, 2 * hy, zTop + 0.05 - (zN0 + sc.nutLip), sc.x - hx - Ls / 2 + 0.01, Y, zN0 + sc.nutLip), box(sc.clr, 2 * hy, zN0 - zTip + 0.01, sc.x, Y, zTip));
            // insert or direct: one plain blind hole from the shoulder's top, nothing else
            else cuts2.push(cyl(rH, zTip, sb.bot + 0.5, sc.x, Y, 48)); });
          if (sc.relief > 0) cuts2.push(box(sc.reliefX[1] - sc.reliefX[0], P.armW + 2 * P.clr + 0.02, sc.relief + 0.01, (sc.reliefX[0] + sc.reliefX[1]) / 2, 0, zb0 - sc.relief));
          base = k(MF.difference([base, ...cuts2]));
          out.screwZ = { fix, zTop, zN0, zN1, zTip, hx, hy, shaft: [sc.x - hx - Ls, sc.x - hx], wall: sc.y - hy - SB.sup };
        }
      } else {
      // USB-C receptacle slot, and the plug notch through the rim if it is near the edge
      const zc = zb0 - P.usbH / 2, c2 = P.usbCl;
      cut.push(k(k(k(MF.cube([P.usbD + c2 * 2 + 2, P.usbW + 2 * c2, P.usbH + 2 * c2], true)).rotate(0, 0, urot)).translate(um[0] - ud[0] * (P.usbD / 2 - 1), um[1] - ud[1] * (P.usbD / 2 - 1), zc)));
      if (reach < 15) { const nl = reach + 10, nzTop = J, nzBot = Math.min(zc - P.plugH / 2, J - P.plugH); cut.push(k(k(k(MF.cube([nl, P.plugW, nzTop - nzBot], true)).rotate(0, 0, urot)).translate(um[0] + ud[0] * (0.3 + nl / 2), um[1] + ud[1] * (0.3 + nl / 2), (nzTop + nzBot) / 2))); out.usb = { zc, nTop: nzTop, nBot: nzBot }; }
      }
      if (P.feet && P.footR + P.footD / 2 < bc.rf) [90, 210, 330].forEach(a => cut.push(cyl(P.footD / 2, zb - 1, zb + P.footT, P.footR * Math.cos(a * D2R), P.footR * Math.sin(a * D2R), 40)));
      base = k(MF.difference([base, ...cut]));
    }
    lap('base');
    // ---------- centre ring: holds the board on a ledge; the diffuser twists in above it and clamps the board ----------
    let ringP;
    {
      const z0 = J - dB, z1 = J + hL, sc = 0.35, lw0 = ri - rL;
      const prof = k(new CS([trapped
        ? [[ri, z0], [ro - sc, z0], [ro, z0 + sc], [ro, z1 - sc], [ro - sc, z1], [ri, z1], [ri, zL1], [rL, zL1], [rL, zL0], [ri, zL0 - lw0]]
        : [[ri, z0], [ro - sc, z0], [ro, z0 + sc], [ro, J - zgB - hbF + 0.1], [ro + hbF - 0.1, J - zgB], [ro, J - zgB + hbF - 0.1], ...(disc ? [] : [[ro, J + zg - hb + 0.1], [ro + hb - 0.1, J + zg], [ro, J + zg + hb - 0.1]]), [ro, z1 - sc], [ro - sc, z1], [ri, z1],
          [ri, zL1], [rL, zL1], [rL, zL0], [ri, zL0 - lw0 * tA]]], 'NonZero'));
      const cuts = [];
      gaps.forEach(g => cuts.push(sector(g.a - g.h, g.a + g.h, rL - 2, ro + hb + 2, z0 - 1, z1 + 1)));
      if (!trapped) {
        // upper bead only on the 3 lugs that lock the top
        if (!disc) lugs.forEach((t, i) => { const nx = lugs[(i + 1) % 3] + (i === 2 ? 2 * Math.PI : 0); cuts.push(sector(t + lw, nx - lw, ro - 0.02, ro + hb + 1, J + 0.15, J + zg + hb + 0.3)); });
        // snap fingers below the ledge: thinned from the inside, slots every ~30 deg, none in the arm gap
        const fTop = zL0 - lw0 - 0.6;
        cuts.push(k(MF.difference(cyl(ro - P.fingerT, z0 - 1, fTop, 0, 0, SEG * 2), cyl(ri - 2, z0 - 2, fTop + 1, 0, 0, SEG * 2))));
        for (let a2 = 0; a2 < 360; a2 += 30) { const sa2 = (a2 + 15) * D2R, w = 1.2 / ro; if (!inGap(sa2, 6 * D2R)) cuts.push(sector(sa2 - w / 2, sa2 + w / 2, ri - 1, ro + hb + 1, z0 - 1, fTop)); }
        out.fingerLen = fTop - z0;
      }
      // bayonet for the diffuser: entry channel, then a turn whose roof steps down, pulling the diffuser onto the board.
      // spring: over each locked lug the roof is a thin bridge (a slot above it) that flexes, so print variation is soaked up
      const travel = spring ? P.springTravel : P.clamp, bcl = P.bayCl;
      if (P.cup) {
        const Ztop = bz1 + P.bayH + 0.4;
        const grooveCS = k(CS.union([k(new CS([[[Rc - 0.4, bz0], [Rc + P.bayH, bz0], [Rc + P.bayH, bz1], [Rc - 0.4, Ztop]]], 'NonZero')).offset(bcl, 'Miter'), k(k(CS.square([1.5, Ztop - bz0 + 0.3])).translate(ri - 1.5, bz0 - bcl))]));
        const groove = k(grooveCS.revolve(SEG * 2)), m = 1.5 * D2R;
        const slotCS = spring ? k(new CS([[[ri - 1.5, Ztop + bcl + P.leafT], [Rc - 0.4, Ztop + bcl + P.leafT], [Rc + P.bayH + bcl, bz1 + bcl + P.leafT], [Rc + P.bayH + bcl, bz1 + bcl + P.leafT + P.leafSlot], [Rc - 0.4, Ztop + bcl + P.leafT + P.leafSlot], [ri - 1.5, Ztop + bcl + P.leafT + P.leafSlot]]], 'NonZero')) : null;
        const slot = slotCS ? k(slotCS.revolve(SEG * 2)) : null, ext6 = 6 * D2R;
        bays.forEach(t => {
          cuts.push(sector(t + btw - bw - m, t + btw + bw + m, ri - 1, Rc + P.bayH + 0.2 + bcl, bz0 - bcl, z1 + 1));
          const A0 = t - bw - m, A1 = t + btw + bw + m, N = 16;
          for (let j = 0; j < N; j++) { const a0 = A0 + (A1 - A0) * j / N, a1 = A0 + (A1 - A0) * (j + 1) / N, am = (a0 + a1) / 2, pr = Math.min(1, Math.max(0, (t + btw + bw - am) / Math.max(1e-6, btw)));
            cuts.push(k(k(groove.translate(0, 0, -travel * pr)).intersect(sector(a0 - 0.05 * D2R, a1 + 0.05 * D2R, ri - 2, Rc + P.bayH + 1, bz0 - 2, bz1 + 3)))); }
          if (slot) cuts.push(k(k(slot.translate(0, 0, -travel)).intersect(sector(t - bw - ext6, Math.min(t + bw + ext6, t + btw - bw - m - 2 * D2R), ri - 2, Rc + P.bayH + 1, bz0 - 2, z1 + 0.5))));
        });
        out.leafSpan = (2 * bw + ext6 + Math.min(ext6, btw - 2 * bw - m - 2 * D2R)) * (ri + 0.3);
        out.travel = travel;
      }
      ringP = k(MF.difference([k(prof.revolve(SEG * 2)), ...cuts]));
    }
    // ---------- diffuser cup ----------
    let cup = null;
    if (P.cup) {
      const zp = P.ledH + P.cupGap, ztp = zp + P.cupT, wc = P.cupWall;
      const sec = k(CS.union([k(k(CS.square([Rc, P.cupT])).translate(0, zp)), k(k(CS.square([wc, ztp])).translate(Rc - wc, 0))]));
      const lugCS = k(new CS([[[Rc - 0.4, bz0], [Rc + P.bayH, bz0], [Rc + P.bayH, bz1], [Rc - 0.4, bz1 + P.bayH + 0.4]]], 'NonZero'));
      const lugRing = k(lugCS.revolve(SEG * 2));
      const lugs = bays.map(t => k(lugRing.intersect(sector(t - bw, t + bw, 0, Rc + 3, bz0 - 1, bz1 + 3))));
      cup = U([k(sec.revolve(SEG * 2)), ...lugs]);
      out.cupZ = { zp, ztp };
    }
    lap('cup');
    // ---------- latch disc: twist-locks into the base, carries the lugs the top locks under ----------
    let discP = null;
    if (disc) {
      // a skin under the flat top face, a solid band at the rim (hooks below it, lugs on its edge), a band round the bore, ribs between
      const zT = LT.zTop, rB0 = LT.rC0, rI1 = LT.rIn + P.discInBand, body = [ring(LT.rIn, LT.rC1, zT - P.discT, zT), ring(rB0, LT.rF0, J, zT), ring(LT.rIn, rI1, J, zT)];
      for (let i = 0; i < P.discRibs; i++) { const a = (i + 0.5) * 360 / P.discRibs, rm = (rI1 + rB0) / 2; body.push(box(rB0 - rI1 + 0.4, P.discRibW, zT - J, rm * Math.cos(a * D2R), rm * Math.sin(a * D2R), J, a)); }
      // lug section: out from the band by latchBite; its underside parallel to the lip's top face and latchPre below it when locked
      // (the lug's root hangs under the flange's edge; its top falls away at 45 deg toward its tip, so it prints, disc upside down, and clears the top's shell)
      const lugCS = (dz) => { const r0 = LT.rC1 - P.lugRoot, r1 = LT.rC1 + P.latchBite, z0 = Math.min(LT.zTop - 0.4, LT.zl(LT.rTip) - P.latchPre + dz), z1 = Math.min(LT.zTop - 0.4, LT.zl(r1) - P.latchPre + dz), rc = LT.rC1 + P.lugCham;
        return k(new CS([[[r0, Math.max(J, z0)], [LT.rTip, Math.max(J, z0)], [r1, Math.max(J, z1)], [r1, Math.max(z1 + 0.4, LT.zTop - (r1 - rc))], [rc, LT.zTop], [r0, LT.zTop]]], 'NonZero')); };
      const rings2 = {}, lr = (dz) => rings2[dz.toFixed(3)] || (rings2[dz.toFixed(3)] = k(lugCS(dz).revolve(SEG * 2)));
      const lugs2 = [], rIn = P.latchRampIn * D2R, rOut = P.latchRampOut * D2R, sec2 = (a0, a1) => sector(a0, a1, LT.rC1 - P.lugRoot - 1, LT.rC1 + P.latchBite + 1, J - 1, LT.zTop + 1);
      // the ends of each lug ramp up smoothly (smoothstep, so they meet the flat part without a crease), clear of the bump at the very end,
      // so the lug slides onto the lip and the squeeze builds as it turns. The ramp is built from slices each rising under dzStep, finer
      // than a layer, so it prints as one smooth slope (the round-4 disc had 4 steps of 0.2 mm, each a visible terrace).
      // Turning on, the lug moves anticlockwise against the top (its gap is latchTwist behind it): a1 leads, a0 is the tail.
      const lift = P.latchPre + P.latchBump + P.latchRampLift, dzStep = 0.03, nR = Math.max(4, Math.ceil(lift * 1.5 / dzStep));
      const slab = (dz, a0, a1) => k(k(lugCS(dz).revolve(Math.max(3, Math.ceil((a1 - a0) / D2R / (360 / (SEG * 2)))), (a1 - a0) / D2R)).rotate(0, 0, a0 / D2R));
      const ramp = (aEnd, aIn) => { const out = []; for (let j = 0; j < nR; j++) { const u = (j + 0.5) / nR, s = u * u * (3 - 2 * u), dz = lift * (1 - s);
        const b0 = aEnd + (aIn - aEnd) * j / nR, b1 = aEnd + (aIn - aEnd) * (j + 1) / nR; out.push(slab(dz, Math.min(b0, b1), Math.max(b0, b1))); } return out; };
      // one lug, built centred on angle 0 and turned to each position (the ramps are ~90 slices, so building them once saves most of their time)
      { const a0 = -LT.lugW / 2, a1 = LT.lugW / 2, one = k(MF.union([k(lr(0).intersect(sec2(a0 + rOut, a1 - rIn))), ...ramp(a1, a1 - rIn), ...ramp(a0, a0 + rOut)]));
        LT.at.forEach((t) => lugs2.push(k(one.rotate(0, 0, t / D2R)))); }
      out.num.lugRamp = { lift, nR, inDeg: P.latchRampIn, outDeg: P.latchRampOut, inSlope: Math.atan(lift * 1.5 / (rIn * LT.rC1)) / D2R, outSlope: Math.atan(lift * 1.5 / (rOut * LT.rC1)) / D2R };
      // hooks under the rim band: a stem and a foot pointing out. The first 3 deg of each foot (the end that leads into the channel) sits lower, as a lead-in
      const hookCS = (dz) => k(new CS([[[HK.hr0, J + 0.01], [HK.hr1, J + 0.01], [HK.hr1, HK.zA - dz], [HK.hr1 + HK.cl, HK.zA - dz], [HK.hr2, HK.zB - dz], [HK.hr2, HK.zF], [HK.hr0, HK.zF]]], 'NonZero'));
      const hk0 = k(hookCS(0).revolve(SEG * 2)), hk1 = k(hookCS(0.25).revolve(SEG * 2)), lead = 3 * D2R, sec3 = (a0, a1) => sector(a0, a1, HK.hr0 - 1, HK.hr2 + 1, HK.zF - 1, J + 1);
      const hooks = []; LT.at.forEach((t) => { hooks.push(k(hk1.intersect(sec3(t - HK.ha / 2, t - HK.ha / 2 + lead))), k(hk0.intersect(sec3(t - HK.ha / 2 + lead, t + HK.ha / 2)))); });
      // lock tab: a strip of the skin cut free on three sides (root on the anticlockwise side), with a nub under its free end that
      // rides on the base's joint face as the disc turns and drops into the base's pocket when the disc is home. Lift the tab's end to release.
      const [tr0, tr1] = P.tabR, sw = P.tabSlot, tl = P.tabLen * D2R, a0 = HK.nubA - HK.nubW / 2 - 0.6 / tr0, a1 = a0 + tl, sa = (sw + 0.6) / tr0;
      const slot = k(MF.difference(sector(a0 - sa, a1, tr0 - sw, tr1 + sw, J - 1, zT + 1), sector(a0, a1 + 0.02, tr0, tr1, J - 2, zT + 2)));
      const nub0 = sector(HK.nubA - HK.nubW / 2, HK.nubA + HK.nubW / 2, tr0, tr1, HK.zNub, zT - P.discT + 0.01);
      // the nub's leading (clockwise) bottom edge is chamfered so it slides
      const nubCh = k(k(MF.cube([tr1 - tr0 + 2, 1.2, 1.2], true)).rotate(45, 0, 0)); const rmN = (tr0 + tr1) / 2, aCh = HK.nubA - HK.nubW / 2;
      const nub = k(MF.difference(nub0, k(k(nubCh.rotate(0, 0, aCh / D2R)).translate(rmN * Math.cos(aCh), rmN * Math.sin(aCh), HK.zNub))));
      // slits through the flange at each lug's ends, so each lug's strip of flange bends on its own
      const fs = (P.latchLugW / 2 + 2) * D2R, sw2 = P.flangeSlit / LT.rF0, slits = []; LT.at.forEach((t) => [-1, 1].forEach((sg) => slits.push(sector(t + sg * fs - sw2 / 2, t + sg * fs + sw2 / 2, LT.rF0, LT.rC1 + P.latchBite + 1, J - 1, zT + 1))));
      out.discNoNub = k(MF.difference(U([...body, ...lugs2, ...hooks]), U([slot, ...slits])));
      discP = U([out.discNoNub, nub]);
    }

    // ---------- board stand-ins ----------
    const hol = box(P.holL, P.holW, P.holH, P.holX, P.holY, zb0 - P.holH, P.holRot);
    const mod0 = box(P.modL, P.modW, P.modH, P.modX, P.modY, zb0 - P.modH, P.modRot);
    const backM = (P.back || []).map(([, x0, x1, y0, y1, d]) => box(x1 - x0, y1 - y0, d, (x0 + x1) / 2, (y0 + y1) / 2, zb0 - d));
    let mod = U([mod0, ...backM]);
    let usb, clip = null, subParts = null, bezel = null;
    if (SB) {
      const [jx0, jx1, jw, jh] = SB.j2, [sx0, sx1, sy0, sy1, sh] = SB.small;
      subParts = { board: box(SB.x1 - SB.x0, SB.w, SB.t, (SB.x0 + SB.x1) / 2, 0, sb.bot), j2: box(jx1 - jx0, jw, jh, (jx0 + jx1) / 2, 0, sb.top),
        sock: box(SB.x1 + 0.02 - SB.sockX0, SB.sockW, SB.sockH, (SB.sockX0 + SB.x1 + 0.02) / 2, 0, sb.bot - SB.sockH), small: box(sx1 - sx0, sy1 - sy0, sh, (sx0 + sx1) / 2, (sy0 + sy1) / 2, sb.bot - sh) };
      usb = U(Object.values(subParts));
      let screws = null;
      if (SB.screw) { const sc = SB.screw, fix = sc.fix || 'nut', zH0 = -sc.headRecess, zTop = sb.bot - sc.seatLow, zN1 = zTop - sc.nutRoof - sc.nutCl, so = [], heads = [], sw = [], hc = [];
        const grip = fix === 'nut' ? [zN1 - sc.nutT, zN1] : fix === 'insert' ? [zTop - sc.insL, zTop] : [zH0 - sc.len, zTop];
        [-1, 1].forEach((s2) => { const X = sc.x, Y = s2 * sc.y;
          // standoff: body, solder fillet and the pilot in the arm's hole, with its threaded bore open right through
          so.push(k(MF.difference([U([cyl(sc.so / 2, sb.top, zb0, X, Y, 48), cyl(sc.soFil / 2, zb0 - 0.4, zb0, X, Y, 48), cyl(sc.pilotD / 2, zb0 - 0.01, zH0, X, Y, 48)]), cyl(sc.thread / 2 + 0.01, sb.top - 1, zH0 + 1, X, Y, 32)])));
          heads.push(cyl(sc.headD / 2, zH0, zH0 + sc.headH, X, Y, 48)); sw.push(cyl(sc.d / 2, zH0 - sc.len, zH0 + 0.01, X, Y, 32));
          if (fix === 'nut') sw.push(k(k(MF.cylinder(sc.nutT, sc.nutAF * 0.5774, sc.nutAF * 0.5774, 6)).translate(X, Y, zN1 - sc.nutT)));
          else if (fix === 'insert') sw.push(cyl(sc.insHole / 2 - 0.005, grip[0], grip[1], X, Y, 48)); // the insert, drawn at its hole's size
          hc.push(cyl(sc.headD / 2 + 0.6, zH0 - 0.6, zH0 + sc.headH + sc.headClr, X, Y, 48)); });
        mod = U([mod, ...so]); screws = U([...heads, ...sw]);
        out.screws = { zH0, zHeadTop: zH0 + sc.headH, zTip: zH0 - sc.len, fix, zNut: grip, so: U(so), heads: U(heads), headClear: U(hc), solid: screws };
        subParts.board = k(MF.difference([subParts.board, ...[-1, 1].map((s2) => cyl(sc.hole / 2, sb.bot - 1, sb.top + 1, sc.x, s2 * sc.y, 32))])); usb = U([...Object.values(subParts), screws]); }
      // hold-down clip: two rails on the sub-board's top face at |y| clipY..w/2, joined by a plate just under the arm's back face
      const [cx0, cx1] = SB.clipX, zt = zb0 - SB.clipCl, zp = zt - SB.clipT, hw = SB.w / 2;
      if (!SB.screw) clip = U([box(cx1 - cx0, 2 * hw, SB.clipT, (cx0 + cx1) / 2, 0, zp), ...[-1, 1].map((s2) => box(cx1 - cx0, hw - SB.clipY, zp - sb.top + 0.01, (cx0 + cx1) / 2, s2 * (hw + SB.clipY) / 2, sb.top))]);
      // port bezel: a thin plate at the socket's face with a USB-C-shaped (stadium) opening, so only the socket shows
      if (out.bez) { const b2 = out.bez, sw = SB.bezW / 2, sh = SB.bezH / 2;
        const opening = k(k(k(off(off(k(CS.square([2 * sh, 2 * sw], true)), -sh + 0.01), sh - 0.01).extrude(SB.bezT + 2)).rotate(0, 90, 0)).translate(b2.x0 - 1, 0, sb.mouth));
        const lower = rrx(b2.x0, b2.x0 + SB.bezT, b2.hy - 0.12, b2.hz - 0.12, 1.1 + SB.bezLip, sb.mouth), upper = box(SB.bezT, 2 * (sb.yw - 0.15), zb0 - SB.clipCl - (sb.floor + 0.5), b2.x0 + SB.bezT / 2, 0, sb.floor + 0.5);
        // with screws there is no clip: the bezel is a plate on its own, dropped in front of the socket before the board goes in
        if (SB.screw) bezel = k(MF.difference(U([lower, upper]), opening));
        // one small part: the clip on the sub-board's top face and the bezel in front of it, joined over the sub-board's front edge
        else clip = U([clip, box(b2.x0 + 0.01 - SB.clipX[1], 2 * (SB.w / 2), SB.clipT, (b2.x0 + 0.01 + SB.clipX[1]) / 2, 0, zb0 - SB.clipCl - SB.clipT),
          ...[-1, 1].map((s2) => box(b2.x0 + 0.01 - SB.clipX[1], SB.w / 2 - SB.clipY, zb0 - SB.clipCl - sb.top, (b2.x0 + 0.01 + SB.clipX[1]) / 2, s2 * (SB.w / 2 + SB.clipY) / 2, sb.top)), k(MF.difference(U([lower, upper]), opening))]); }
    } else usb = k(k(k(MF.cube([P.usbD, P.usbW, P.usbH], true)).rotate(0, 0, urot)).translate(um[0] - ud[0] * P.usbD / 2, um[1] - ud[1] * P.usbD / 2, zb0 - P.usbH / 2));
    const pcb = out.screws && P.usbMode === 'sub' ? k(MF.difference([ext(B, zb0, 0), ...[-1, 1].map((s2) => cyl(P.sub.screw.armHole / 2, zb0 - 1, 1, P.sub.screw.x, s2 * P.sub.screw.y, 48))])) : ext(B, zb0, 0);
    // the latch disc turns hookTwist over the arm: clear the two screw heads through that whole turn (they sit under its skin)
    if (discP && out.screws && P.usbMode === 'sub') { const sc = P.sub.screw, rr = Math.hypot(sc.x, sc.y), a0 = Math.atan2(sc.y, sc.x), m = sc.headD / 2 + 0.6, tw = P.hookTwist * D2R;
      const carve = U([sector(-a0 - tw, a0, rr - m, rr + m, -sc.headRecess - 0.6, out.screws.zHeadTop + sc.headClr), k(out.screws.headClear.rotate(0, 0, -P.hookTwist)), out.screws.headClear]);
      out.headCarve = k(discP.intersect(carve)).volume(); discP = k(MF.difference([discP, carve])); out.discNoNub = k(MF.difference([out.discNoNub, carve])); }
    const ledM = U(L.map(l => box(P.ledW, P.ledW, P.ledH, l.x, l.y, 0, l.a)));
    top = clean(top); base = clean(base); cup = clean(cup); ringP = clean(ringP); discP = clean(discP);
    out.solids = { top, base, cup, ring: ringP, disc: discP, supSkin: out.sup ? out.sup.skin : null, supBody: out.sup ? out.sup.body : null, hol, mod, usb, pcb, ledM, clip, bezel, post: clean(post) };

    // ---------- checks ----------
    const iv = (a, b2) => ivol(a, b2);
    const anyB = iv(U([hol, mod, usb, pcb]), base) > 0.05;
    // the snap bead is meant to press on the base's groove when snapPre > 0 (that's what holds the ring down), so the clash check leaves the bead out
    const ringChk = !trapped && P.snapPre > 0 ? k(MF.difference([ringP, k(MF.difference(cyl(ro + hbF + 1, J - zgB - hbF - 0.3, J - zgB + hbF + 0.3, 0, 0, SEG * 2), cyl(ro - 0.01, J - zgB - hbF - 1, J - zgB + hbF + 1, 0, 0, SEG * 2)))])) : ringP;
    out.num.snapSqueeze = !trapped ? iv(ringP, base) : 0;
    const vr = iv(ringChk, U([base, top, hol, mod, usb])), vrp = iv(ringP, pcb); if (vrp > 0.05) bad.push(`The board doesn't fit the centre ring (${vrp.toFixed(1)} mm³).`); if (vr > 0.05) bad.push(`The lock ring clashes with the base, top or board (${vr.toFixed(1)} mm³).`);
    const vh = anyB ? iv(hol, base) : 0, vm = anyB ? iv(mod, base) : 0, vu = anyB ? iv(out.screws && out.screws.fix === 'direct' ? k(MF.difference([usb, out.screws.solid])) : usb, base) : 0, vp = anyB ? iv(pcb, base) : 0, vt = iv(pcb, top);
    const zAt = (C, r) => { for (let i = 1; i < C.length; i++) { const a = C[i - 1], b2 = C[i]; if ((a[0] - r) * (b2[0] - r) <= 0 && a[0] !== b2[0]) return a[1] + (b2[1] - a[1]) * (r - a[0]) / (b2[0] - a[0]); } return null; };
    if (2 * Rd > P.bed - 10) bad.push(`The top and base are Ø${(2 * Rd).toFixed(0)} mm, too wide for a ${P.bed} mm bed with room for a brim. Make the disk ${Math.floor((P.bed - 10) / 2)} or less in radius.`);
    if (P.domeR <= P.bowlR) X.push(`The top dome (radius ${P.domeR}) is no bigger than the base's bowl (${P.bowlR}); make the dome wider so the lamp reads top-heavy.`);
    else ok.push(`The top dome (Ø${2 * P.domeR}) is ${(2 * (P.domeR - P.bowlR)).toFixed(0)} mm wider than the base's bowl (Ø${2 * P.bowlR}, set by the 18650 holder), and the Ø${(2 * Rd).toFixed(0)} disk fits a ${P.bed} mm bed.`);
    if (tip + P.clr + 1 > Rd) bad.push(`The arm sticks out of the rim: its tip is at radius ${tip.toFixed(1)} and the disk at ${Rd}. Make the disk at least ${Math.ceil(tip + P.clr + 1.6)} in radius.`);
    else ok.push(`The whole board, arm included, sits inside the rim: the arm tip is ${(Rd - tip).toFixed(1)} mm in from the disk edge, and the lamp reads as round from every side.`);
    if (vh > 0.05) bad.push(`The 18650 holder hits the base (${vh.toFixed(0)} mm³ overlap). Deepen the base, widen the bowl or make it boxier (higher roundness).`); else ok.push(`The 18650 holder with its cell (a ${P.holL} × ${P.holW} × ${P.holH} mm envelope until a real MYOUNG holder is measured) clears the bowl, with ${P.depthExtra} mm under it.`);
    if (vm > 0.05) { const hit = [['ESP32 module', mod0], ...(P.back || []).map((b2, i) => [b2[0], backM[i]])].filter(([, m]) => iv(m, base) > 0.05).map(([n]) => n); bad.push(`Parts on the back of the board hit the base: ${[...new Set(hit)].join(', ') || 'see the section'}.`); }
    else ok.push(`Every part on the back has its pocket: the junction cluster, regulator strip, boost cluster, J1, R13 and the rows beside the holder, each 0.5 mm deeper than its tallest part. The ESP32 module sits ${(P.modH + 0.5).toFixed(1)} mm deep${out.bumpM ? `, with the base disk swelling into a smooth ${out.bumpM.toFixed(1)} mm bump under it` : ''}.`);
    { const ga = base.minGap(antClear(0), 2), gt = top.minGap(antClear(0), 3); out.num.antGap = Math.min(ga, gt);
      if (Math.min(ga, gt) < 0.99) bad.push(`Plastic comes within ${Math.min(ga, gt).toFixed(1)} mm of the ESP32's antenna end (keep 1 mm).`);
      else ok.push(`The ESP32's antenna end hangs over the board's notch with ${Math.min(ga, gt) >= 2 ? 'more than 2' : Math.min(ga, gt).toFixed(1)} mm of air round it: the base is open under it and the top is ${(J - zb0).toFixed(1)} mm above. No metal near it.`); }
    if (vu > 0.05) bad.push(SB ? `The USB-C sub-board, its socket or J2 hits the base (${vu.toFixed(1)} mm³).` : `The USB-C receptacle hits the base (${vu.toFixed(1)} mm³).`);
    if (vp > 0.05) bad.push(`The board doesn't fit the base's pocket (${vp.toFixed(1)} mm³ overlap).`);
    if (vt > 0.05) bad.push(`The top hits the board (${vt.toFixed(1)} mm³ overlap).`);
    if (vp <= 0.05 && vt <= 0.05) ok.push(P.armTop < 0.2 ? `The board drops into a ${P.clr} mm pocket in the base onto ${P.ledge} mm ledges along the arm's edges (broken at the antenna notch). The arm's front is flat, so the top's underside sits ${J} mm above it and keeps it down.` : `The board drops into a ${P.clr} mm pocket in the base on a ${P.ledge} mm ledge. The joint sits ${J} mm above the LED face, so the top's flat underside clears the parts on the arm.`);
    const armRoom = zb0 - (J - P.diskT2 + P.baseWall); out.num.armRoom = armRoom;
    if (!(P.back && P.back.length) && armRoom < P.backTall + 0.3) bad.push(`Under the arm there is only ${Math.max(0, armRoom).toFixed(1)} mm below the board for parts on the back (tallest ${P.backTall} mm). Thicken the base disk to ${(P.diskT2 + P.backTall + 0.3 - armRoom).toFixed(1)} mm.`);
    if (P.armTop > J - 0.05) bad.push(`Parts on top of the arm (${P.armTop} mm) need the joint raised to ${(P.armTop + 0.3).toFixed(1)} mm or more.`);
    // plastic over the ring's recess in the top
    let over = 1e9; for (let r = rRi; r <= rR + hb + 1e-6; r += 0.2) { const z = zAt(tc.slice().reverse(), r) ?? zAt(tc, r); if (z != null) over = Math.min(over, z - (J + zr + (r < rR ? roof : 0))); }
    if (out.topFloor) over = Math.min(over, out.topFloor.z - (J + zr));
    if (disc) {
      // the latch: the lugs' squeeze when locked, clearance on the way in, and the disc against the base, ring and top
      const vLock = iv(discP, top), vDB = iv(discP, base), vDR = iv(discP, ringP); out.num.latchSqueeze = vLock;
      const unl = k(discP.rotate(0, 0, -P.latchTwist)), vIn = iv(unl, top); out.num.latchEntry = vIn;
      // room over the flange's edge under the top's shell, and the spring: each lug's strip of flange as a cantilever (width its arc, length flangeL)
      const zRoom = zAt(tc.slice().reverse(), LT.rC1) - out.wallAt(LT.rC1) - LT.zTop; out.num.latchRoom = zRoom;
      const SPR = (() => { const w = (P.latchLugW + 4) * D2R * (LT.rF0 + LT.rC1) / 2, I = w * P.discT ** 3 / 12, kk = 3 * P.flangeE * I / P.flangeL ** 3, play = [Math.max(0, P.hookZCl - 0.06), P.hookZCl + 0.06];
        const tol = P.zTol + P.rTol * LT.tl, d0 = P.latchPre - play[1] - tol, d1 = P.latchPre - play[0] + tol, dN = P.latchPre - P.hookZCl, st = (d) => 1.5 * P.discT * d / P.flangeL ** 2;
        return { k: kk, play, tol, d: [d0, dN, d1], F: [d0, dN, d1].map((d) => Math.max(0, d) * kk * LT.N), strain: st(d1), strainClick: st(d1 + P.latchBump), torque: 0.3 * Math.max(0, dN) * kk * LT.N * LT.rC1 / 1000 }; })(); out.num.spring = SPR;
      if (vDB > 0.05 || vDR > 0.05) bad.push(`The latch disc clashes with the ${vDB > 0.05 ? 'base' : 'centre ring'} (${Math.max(vDB, vDR).toFixed(1)} mm³).`);
      if (vIn > 0.05) bad.push(`The top won't drop onto the latch disc: the lugs hit it before the turn (${vIn.toFixed(1)} mm³).`);
      if (zRoom < SPR.d[2] + P.latchBump + 0.15) bad.push(`The flange's edge has only ${zRoom.toFixed(2)} mm under the top's shell, and it lifts up to ${(SPR.d[2] + P.latchBump).toFixed(2)} mm. Move the latch in (latchR) or lower the disc.`);
      if (SPR.d[0] < 0.05) X.push(`At the loose end of the print variation the latch's flange bends only ${SPR.d[0].toFixed(2)} mm: the top may rattle. Raise the squeeze (latchPre).`);
      if (SPR.strain > 0.006) X.push(`At the tight end the flange stretches ${(SPR.strain * 100).toFixed(2)}% while locked; ABS-GF is good for about 0.6% over and over. Lengthen the flange or lower the squeeze.`);
      if (SPR.strainClick > 0.01) bad.push(`The flange stretches ${(SPR.strainClick * 100).toFixed(2)}% as the lugs ride over the click bump; ABS-GF cracks at about 1%.`);
      const arc = LT.N * P.latchLugW * D2R * (LT.rC1 + P.latchBite / 2), arc0 = 3 * P.lugW * D2R * ro;
      // the disc in the base: free on the way in, held when locked (lift it and it must hit the lips), and the lock tab must hold its turn
      const dIn = k(out.discNoNub.rotate(0, 0, P.hookTwist)), vHin = iv(dIn, base), vHup = iv(k(dIn.translate(0, 0, 1.2)), base), vHold = iv(k(out.discNoNub.translate(0, 0, 0.3)), base), vTurn = iv(k(discP.rotate(0, 0, 2)), base) - iv(k(out.discNoNub.rotate(0, 0, 2)), base);
      const tabStrain = 1.5 * P.discT * (P.tabNub + 0.1) / ((P.tabLen * D2R * (P.tabR[0] + P.tabR[1]) / 2) ** 2); out.num.tabStrain = tabStrain;
      const floorB = HK.zFloor - (J - P.diskT2); out.num.hook = { vHin, vHup, vHold, vTurn, floorB };
      if (vHin > 0.05 || vHup > 0.05) bad.push(`The latch disc's hooks don't drop into the base's slots (${Math.max(vHin, vHup).toFixed(1)} mm³).`);
      if (vHold < 1) bad.push('The latch disc\'s hooks don\'t catch under the base\'s lips when it is turned home.');
      if (vTurn < 0.5) bad.push('The lock tab\'s nub doesn\'t stop the latch disc turning back.');
      if (tabStrain > 0.015) X.push(`The lock tab stretches ${(tabStrain * 100).toFixed(1)}% each time the disc goes on; make it longer or the nub shorter.`);
      if (floorB < 0.7) bad.push(`Only ${floorB.toFixed(2)} mm of the base is left under the hook slots. Thicken the base disk or make the hooks shallower.`);
      const hArc = LT.N * P.hookArc * D2R * HK.hr2;
      ok.push(`Latch disc, no glue: a disc on the base's joint face from r ${LT.rIn.toFixed(1)} to r ${LT.rC1}, over the arm, flat on top (${P.discT} mm skin, ${P.latchTopH} mm at its hook band (r ${LT.rC0.toFixed(1)}–${LT.rF0}) and bore, ${P.discRibs} ribs). Under the band ${LT.N} hooks (${P.hookArc}° each at r ${HK.hr0}–${HK.hr2.toFixed(1)}, ${hArc.toFixed(0)} mm of catch) drop into slots in the base and turn ${P.hookTwist}° clockwise under ${P.hookLip}–${(P.hookLip + P.hookBite * HK.th).toFixed(1)} mm lips, to a stop, with ${P.hookZCl} mm of lift left. As it gets there a spring tab in the disc (${(P.tabLen * D2R * (P.tabR[0] + P.tabR[1]) / 2).toFixed(0)} mm long, at ${P.tabA}°, opposite the arm) clicks a ${P.tabNub} mm nub into a pocket in the base, so the disc can't turn back; lift the tab's end to release it (it stretches ${(tabStrain * 100).toFixed(1)}%). The disc goes on after the ring and board, and comes off before them. ${floorB.toFixed(2)} mm of base is left under the slots.`);
      ok.push(`Top on the disc: ${LT.N} lugs (${P.latchLugW}° each, ${P.latchBite} mm bite, ${arc.toFixed(0)} mm of catch, ${(arc / arc0).toFixed(1)}× the old ring lock's) on a spring flange: the disc's ${P.discT} mm skin alone for the last ${P.flangeL} mm to its edge, slit at each lug's ends. The top drops over the lugs through ${LT.N} gaps in a lip inside its solid rim (${P.latchTip} mm at its tip, its top rising outward at ${P.latchAng}°) and turns ${P.latchTwist}° clockwise. The lugs sit ${P.latchPre} mm lower than the lip's top, so the flange bends ${SPR.d[1].toFixed(2)} mm (${SPR.d[0].toFixed(2)}–${SPR.d[2].toFixed(2)} across ±${SPR.tol.toFixed(2)} mm of print variation (±${P.zTol} in height, ±${P.rTol} in radius) and the hooks' ${SPR.play[0].toFixed(2)}–${SPR.play[1].toFixed(2)} mm of lift) and presses the top onto the base with about ${SPR.F[1].toFixed(0)} N (${SPR.F[0].toFixed(0)}–${SPR.F[2].toFixed(0)} N; flange stretch ${(SPR.strain * 100).toFixed(2)}% at most, ${(SPR.strainClick * 100).toFixed(2)}% over the click). Each lug's tail drops off a ${P.latchBump} mm bump as it gets home: that's the click. A stop ends the turn. The sloped faces centre the top on the disc, and the hooks' sloped faces centre the disc on the base, once the flange is pressing. ${zRoom.toFixed(2)} mm over the flange under the shell. Turning torque about ${SPR.torque.toFixed(1)} N·m.`);
      ok.push(`Centre ring: holds the board on its ledge and the PC diffuser twisted into its bore, and snaps into the base with slotted fingers (${out.fingerLen.toFixed(1)} mm) and a ${P.snapB} mm bead. ${P.ringSeat ? `It hangs ${P.ringSeat} mm above its seat in the base.` : `It sits on a cone in the base under its ledge, straight below the board's edge, which centres it`}${P.snapPre > 0 ? `${P.ringSeat ? ' T' : ', and t'}he fingers stay bent ${P.snapPre} mm once it's home, pulling it down onto that seat, so the ring, board and diffuser can't rattle.` : '.'} The diffuser twists out through the latch disc's hole; the ring and board come out once the disc is off (the arm is under it).`);
    } else {
    if (!lug) bad.push('The twist-lock lugs and their entry channels collide with the arm or the USB-C gap in the ring. Move the USB-C or narrow the lugs.');
    if (over < 1) bad.push(`Only ${Math.max(0, over).toFixed(1)} mm of the top is left over the lock ring's recess. Raise the blend or the slope, or thicken the top disk.`);
    else if (!trapped) ok.push(`Centre ring: holds the board on its ledge and the PC diffuser twisted into its bore. Its top has 3 lugs (${P.lugW}° each): the top drops over them through 3 channels and turns ${P.twist}° until it clicks. Below the ledge it has slotted fingers (${out.fingerLen.toFixed(1)} mm) with a 45° bead that snap into a groove in the base. The arm passes through a gap in the ring. ${over.toFixed(1)} mm of the top covers the recess.`);
    }
    if (cup) {
      const vl = iv(ledM, cup), gap = cup.minGap(top, 3), vd = gap < 0.05 ? iv(cup, top) : 0;
      out.num.cupGap = gap;
      if (vl > 0.01) bad.push('The diffuser touches the LEDs.');
      if (vd > 0.01 || gap < 0.6) bad.push(`The diffuser cup comes within ${gap.toFixed(1)} mm of the dome. Lower the gap, or make the dome taller or wider.`);
      else ok.push(`The PC diffuser twists into the ring: its 3 lugs drop down channels in the ring's bore and turn ${P.bayTwist}° to lock, so nothing is screwed into the PC and the board's peg holes go unused. It stays ${gap >= 3 ? 'more than 3' : gap.toFixed(1)} mm clear of the dome, with its plate ${P.cupGap} mm above the LED tops.`);
      const vcr = iv(cup, ringP); out.num.clampVol = vcr; if (!spring && vcr > 6) bad.push(`The diffuser's lugs bite too deep into the ring (${vcr.toFixed(1)} mm³). Lower the clamp.`);
      if (!bay) bad.push('The diffuser lugs and their turn collide with the arm gap in the ring. Narrow the lugs or the turn.');
      let lc = 1e9; L.forEach(l => { lc = Math.min(lc, Rc - P.cupWall - (Math.hypot(l.x, l.y) + P.ledW * 0.71)); }); out.num.ledCup = lc; if (lc < 0.3) bad.push(`The diffuser wall comes within ${lc.toFixed(1)} mm of the outer LEDs.`);
    }
    // ---------- print and material checks (nozzle, layers, strain, tolerance) ----------
    const pr = P.prt || {}, mt = P.mat || {}, nz = (k2) => (pr[k2] && pr[k2].n) || 0.8, lwP = (k2) => (pr[k2] && pr[k2].lw) || 0.82, lh = (k2) => (pr[k2] && pr[k2].h) || 0.24;
    const mName = (k2) => (mt[k2] && mt[k2].name) || 'this material', rep = (k2) => (mt[k2] && mt[k2].rep) || 2, single = (k2) => (mt[k2] && mt[k2].strain) || 3;
    const pc = (v) => (v * 100).toFixed(1) + '%';
    ok.push(`${SB && SB.screw ? 'No screws in the circle' : 'No screws'}: the board drops into the centre ring onto a ${P.ledgeW} mm ledge, keyed by the arm in the ring's gap, and the PC diffuser twisted in above it holds it down. ${SB && SB.screw ? 'The circle has no standoffs or peg holes; the two standoffs are on the arm.' : "The standoffs and peg holes aren't needed."} Keep the PCB's edge clear of parts: on the front from r ${out.keepout.front[0].toFixed(1)} and on the back from r ${out.keepout.back[0].toFixed(1)} out to the edge.`);
    if (trapped) ok.push(`Trapped ring: nothing has to flex. The ring sits in the base's recess and the top twist-locks onto a collar on the base, pinning the ring between them with ${P.roofCl} mm to spare. Any of the filaments will do for the ring, ABS-GF included.`);
    else {
      const eF = 1.5 * P.fingerT * P.snapB / Math.max(0.5, out.fingerLen) ** 2; out.num.fingerStrain = eF;
      const msg = `Snap fingers: ${out.fingerLen.toFixed(1)} mm long, ${(+P.fingerT).toFixed(2)} mm thick, bead ${hbF.toFixed(2)} mm (${P.snapB} mm past the ${P.baseRingCl} mm clearance), so they bend ${P.snapB} mm and stretch ${pc(eF)} each time the ring clicks in${P.snapPre > 0 ? `, and stay bent ${P.snapPre} mm (${pc(1.5 * P.fingerT * P.snapPre / Math.max(0.5, out.fingerLen) ** 2)}) while it's in` : ''}.`;
      if (eF > single('ring') / 100) bad.push(`${msg} ${mName('ring')} only takes about ${single('ring')}% before it cracks. Print the ring in PETG or PC, thin the fingers, make them longer (ring depth) or the bead smaller, or switch to the trapped ring.`);
      else if (eF > rep('ring') / 100) X.push(`${msg} That's fine once, but ${mName('ring')} is only good for about ${rep('ring')}% if you open the lamp often (to swap the cell). PETG or PC would be safer, or a smaller bead.`);
      else ok.push(`${msg} ${mName('ring')} takes about ${rep('ring')}% over and over, so it can be opened again and again.`);
      if (P.snapB < 0.25) X.push(`The snap bead reaches only ${P.snapB} mm past the clearance to the base; it may not hold. Raise it to 0.3 mm or more.`);
    }
    if (cup) {
      const spread = P.tolSpread, i0 = (out.travel || 0) - P.bayCl;
      if (!spring) {
        if (i0 - spread < 0.05) X.push(`Diffuser clamp (ramp): ${i0.toFixed(2)} mm of squeeze, but the parts can vary by ±${spread.toFixed(2)} mm, so it may come out loose. The spring option soaks this up.`);
        else if (i0 + spread > 0.5) X.push(`Diffuser clamp (ramp): up to ${(i0 + spread).toFixed(2)} mm of squeeze at the worst case may make it stiff to turn. The spring option soaks this up.`);
        else ok.push(`Diffuser clamp (ramp): ${i0.toFixed(2)} mm of squeeze, ±${spread.toFixed(2)} mm with print variation.`);
      } else {
        const d = i0 + spread, Ls = out.leafSpan || 20, eL = 16 * P.leafT * d / (Ls * Ls); out.num.leafStrain = eL;
        const msg = `Diffuser clamp (spring): over each locked lug the ring's bayonet roof is a ${P.leafT} mm bridge, ${Ls.toFixed(0)} mm long, that flexes up to ${d.toFixed(2)} mm (${pc(eL)} stretch), so the board stays clamped whatever the print variation.`;
        if (eL > rep('ring') / 100) X.push(`${msg} That's more than ${mName('ring')} likes over and over (about ${rep('ring')}%): use PETG or PC for the ring, or a thinner bridge.`);
        else ok.push(msg);
        if (P.leafT < 2 * lh('ring') - 1e-6) X.push(`The spring bridge (${P.leafT} mm) is under two layers at ${lh('ring')} mm.`);
      }
      if (P.bayH < 1.1 * lwP('cup')) X.push(`The diffuser's lugs stick out ${P.bayH} mm, less than a line from its ${nz('cup')} mm nozzle (${lwP('cup')} mm); they'll come out rounded. Make them at least ${(1.2 * lwP('cup')).toFixed(1)} mm.`);
    }
    if (!disc && gdT < 0.4 * nz('top')) X.push(`The top's click detent is only ${gdT.toFixed(2)} mm deep, fine detail for a ${nz('top')} mm nozzle; it will click softly. A bigger bead (lugs) sharpens it.`);
    if (!disc && hb - c0 < 0.5) X.push(`The top's lugs overlap their groove by only ${(hb - c0).toFixed(2)} mm after clearance; raise the bead.`);
    // the dome on a 0.8 nozzle: each layer must sit at least half on the one below; with a shell that holds at any slope while the layer is under half the wall
    if (P.shell && out.cavPolys && out.cavPolys.length) {
      // the shell's underside, read off the cavity: printed rim-down, each layer's inner edge steps in h / tan(slope).
      // Where that closes over at the crown it needs support from the bed (through the open middle); in the shoulder
      // the wall's inner edge only ledges a little each layer and is left to print on its own.
      const C = out.cavPolys.flat ? out.cavPolys : [], h = lh('top'), t = P.domeWall, lwT = lwP('top');
      const zTopAt = (r) => { let best = null; out.cavPolys.forEach((Q) => { for (let i = 0; i < Q.length; i++) { const a = Q[(i + Q.length - 1) % Q.length], b2 = Q[i]; if ((a[0] - r) * (b2[0] - r) <= 0 && a[0] !== b2[0]) { const z = a[1] + (b2[1] - a[1]) * (r - a[0]) / (b2[0] - a[0]); if (best == null || z > best) best = z; } } }); return best; };
      let rEnd = 0; out.cavPolys.forEach((Q) => Q.forEach((v) => { if (v[0] > rEnd) rEnd = v[0]; }));
      const slopeAt = (r) => { const a = zTopAt(Math.max(0, r - 0.5)), b2 = zTopAt(r + 0.5); return a == null || b2 == null ? null : Math.atan2(Math.abs(a - b2), 1) / D2R; };
      let rSup = 0; for (let r = 0; r < rEnd - 2; r += 0.5) { const a = slopeAt(r); if (a == null || a >= P.crownSupA) break; rSup = r; }
      const zSup = zTopAt(rSup) ?? out.apex; out.crownSup = disc && out.sup ? null : rSup > 1 ? { r: rSup + 2, z0: zSup - 3, z1: out.apex + 1 } : null; out.num.crownSup = rSup;
      let worst = 0, wr = 0; for (let r = rSup + 4; r < rEnd - 2; r += 0.5) { const a = slopeAt(r); if (a != null && a > 0.5) { const led = h / Math.tan(a * D2R); if (led > worst) { worst = led; wr = r; } } }
      out.num.shoulderLedge = worst; out.num.cavEnd = rEnd;
      // air over the touch pad (the hollow may reach over its inner end)
      const zBotAt = (r) => { let best = null; out.cavPolys.forEach((Q) => { for (let i = 0; i < Q.length; i++) { const a = Q[(i + Q.length - 1) % Q.length], b2 = Q[i]; if ((a[0] - r) * (b2[0] - r) <= 0 && a[0] !== b2[0]) { const z = a[1] + (b2[1] - a[1]) * (r - a[0]) / (b2[0] - a[0]); if (best == null || z < best) best = z; } } }); return best; };
      let padAir = 0, padSolid = P.touchX0; for (let r = P.touchX0; r <= tip; r += 0.5) { const zu = zTopAt(r), zl = zBotAt(r); if (zu != null && zl != null && zu - zl > padAir) padAir = zu - zl; if (zu != null) padSolid = r + 0.5; }
      out.num.padAir = padAir;
      if (padAir > 1.2) X.push(`The hollow reaches over the touch pad with up to ${padAir.toFixed(1)} mm of air in it; touch may weaken there. It's solid over the pad from x ${padSolid.toFixed(0)} out.`);
      else if (padAir > 0) ok.push(`Touch: the hollow ends over the pad's inner end (at most ${padAir.toFixed(1)} mm of air, to x ${padSolid.toFixed(0)}); from there to the tip the rim is solid.`);
      if (disc) {
        ok.push(`Top: one ${t} mm wall (${Math.round((t - lwT) / (lwT - h * (1 - Math.PI / 4))) + 1} lines on the ${nz('top')} mm nozzle) from the crown out to the latch at r ${rEnd.toFixed(0)}, open underneath (no floor plate), so nothing is trapped inside. From the latch to the edge (${(Rd - rEnd).toFixed(0)} mm) it's solid, ${(zAt(tc.slice().reverse(), rEnd) - J).toFixed(1)} mm thick at the latch, ${(zAt(tc, Math.min(Rd - 1, P.touchX0)) - J).toFixed(1)} mm or less over the touch pad, so touch goes straight through plastic.`);
        if (out.sup) { const S2 = out.sup, vS = S2.skin ? iv(S2.skin, top) : 0, vB = S2.body ? iv(S2.body, top) : 0; out.num.supClash = vS + vB; out.num.supSkinVol = S2.skin ? S2.skin.volume() : 0; out.num.supBodyVol = S2.body ? S2.body.volume() : 0;
          if (vS + vB > 0.5) bad.push(`The modelled supports overlap the top (${(vS + vB).toFixed(1)} mm³).`);
          ok.push(`Modelled supports, flatter than ${P.supA}° underneath: under the crown out to r ${S2.rA.toFixed(0)}, and under the shoulder from r ${S2.rB.toFixed(0)} to r ${S2.rMax.toFixed(1)} (in ${P.supSlits} pieces). A ${P.supSkin} mm skin of support material touches the top; under it a body of another filament stands on the bed, ${P.supXY} mm clear of the top's sides. The top is open underneath, so they come out from below. The steep middle (r ${S2.rA.toFixed(0)}–${S2.rB.toFixed(0)}) prints on its own.`); }
      } else
      ok.push(`Top: one ${t} mm wall (${Math.round((t - lwT) / (lwT - h * (1 - Math.PI / 4))) + 1} lines on the ${nz('top')} mm nozzle), easing to ${P.rimWall} mm toward the rim, from the crown out to r ${rEnd.toFixed(0)}, over a ${P.floorT} mm floor plate (${P.rimFloorT} mm toward the rim) on the joint plane that carries the lock ring out to the rim and covers the arm. The last ${(Rd - rEnd).toFixed(0)} mm to the edge are solid, ${(zAt(tc, Math.min(Rd - 1, P.touchX0)) - J).toFixed(1)} mm or less over the touch pad, so touch still goes straight through plastic.`);
      const hf = 0.04, wf = worst * hf / h; out.num.shoulderLedgeFine = wf;
      if (!(disc && out.sup)) (wf > 2 * lwT ? X : ok).push(`Printed rim-down, the wall's underside in the shoulder steps in up to ${worst.toFixed(2)} mm a layer at ${h} mm layers but only ${wf.toFixed(2)} mm at the ${hf} mm layers it gets there (at r ${wr.toFixed(0)}), ${wf > 2 * lwT ? 'more than two lines: expect a rough underside' : 'within two lines, so it prints without support'}. ${out.crownSup ? `The crown's middle Ø${(2 * rSup).toFixed(0)} mm is flatter than ${P.crownSupA}° underneath and closes over, so it needs support from the bed, up through the open middle: load domelab-top-crown-support-enforcer.stl as a support enforcer.` : 'The crown is steep enough to close without support.'}`);
      { // where the outside is shallower than 30 deg each layer shows as a ring (the 10 Dec sample: crown and shoulder). Give the
        // heights, from the bed, to print at fine layers (Bambu Studio: height range modifier), and the ring spacing there
        const bands = []; let cur = null;
        for (let i = 1; i < tc.length; i++) { const a = tc[i - 1], b2 = tc[i], ang = Math.atan2(Math.abs(b2[1] - a[1]), Math.abs(b2[0] - a[0]) || 1e-9) / D2R, z = (a[1] + b2[1]) / 2 - J;
          if (z < P.diskT) continue; const shallow = ang < 30;
          if (shallow && !cur) cur = [z, z]; else if (shallow) cur[1] = z; else if (cur) { bands.push(cur); cur = null; } }
        if (cur) bands.push([cur[0], out.apex - J]); if (P.shell && bands.length && bands[0][0] < 12) bands[0][0] = Math.min(bands[0][0], P.rimFloorT); out.fineBands = bands.map((q) => [Math.floor(q[0] * 10) / 10, Math.ceil(q[1] * 10) / 10]);
        if (out.layerPlan && disc) { const L = out.layerPlan, hs = L.ranges.map((q) => q[2]); ok.push(`Smooth outside: every layer of the top has its own height from the slope there (domelab-top-layer-heights.txt): ${Math.min(...hs).toFixed(2)}–${Math.max(...hs).toFixed(2)} mm, ${L.count} layers, so no ring is deeper than ${P.vlhCusp} mm normal to the surface and the height never jumps more than ${P.vlhStep} mm between layers. That suits ABS-GF on the ${nz('top')} mm nozzle; flat layers still leave faint contour rings where the top is nearly flat (crown and rim).`); }
        else if (bands.length) ok.push(`Smooth outside: where the top is flatter than 30° each layer shows as a ring. Print ${out.fineBands.map((q) => `${q[0].toFixed(1)}–${q[1].toFixed(1)} mm`).join(' and ')} above the bed at 0.04–0.06 mm layers (height range modifiers in Bambu Studio; lower the printer's minimum layer height to 0.04 if it stops at 0.08) and the rest at ${h} mm, with the top surface pattern set to Concentric so the steps read as fine rings.`);
      }
    } else { const h = lh('top'), t = P.domeWall, ov = 1 - h / t, aLim = Math.atan(h / 2) / D2R; let crown = 0;
      for (let i = tc.length - 1; i > 0; i--) { const a = tc[i - 1], b = tc[i]; const ang = Math.atan2(Math.abs(b[1] - a[1]), Math.abs(b[0] - a[0])) / D2R; if (ang < aLim) crown = Math.max(crown, a[0] * 2); else if (crown) break; }
      out.num.crown = crown; out.num.overlap = ov;
      if (ov < 0.5) bad.push(`With ${h} mm layers on a ${t} mm dome wall, each layer sits only ${pc(ov)} on the one below where the dome flattens: use layers of ${(t / 2).toFixed(2)} mm or less.`);
      else ok.push(`Dome on the ${nz('top')} mm nozzle: ${t} mm wall, ${h} mm layers. Every layer sits at least ${(ov * 100).toFixed(0)}% on the one below at any slope, so it prints rim-down with no supports. The outside is a single clean wall${crown > 1 ? `; only the middle Ø${crown.toFixed(0)} mm of the crown is flat enough to show layer steps over 2 mm wide. Variable layer height in Bambu Studio smooths that` : ', with no visible steps'}.`); }

    { // smoothness on the 0.8 nozzle: visible edges rounded at least two lines wide; shallow slopes step h / tan(slope) per layer
      const lwB = lwP('base'), hB = lh('base'), rads = [['rim bead', rho], ['bowl blend', P.blend2]].concat(SB ? [['port mouth', P.portRound], ['keel nose', P.podNoseBlend], ['keel flanks', P.podBlend]] : []);
      const [mn, mr] = rads.reduce((a, b) => (b[1] < a[1] ? b : a)), st = (h) => (h / Math.tan(20 * D2R)).toFixed(2);
      (mr >= 2 * lwB ? ok : X).push(`Smooth on the ${nz('base')} mm nozzle: the smallest visible rounding is the ${mn} at R${(+mr).toFixed(1)}, ${mr >= 2 * lwB ? 'at least' : 'under'} two ${lwB} mm lines. Slopes flatter than 20° (the keel's flanks, the rim's eased edge, the dome's crown) step ${st(hB)} mm per ${hB} mm layer; variable layer height down to 0.08 mm there cuts that to ${st(0.08)} mm.`); }
    const zPad0 = (() => { const rp = (P.touchX0 + tip) / 2; for (let i = 1; i < tc.length; i++) { const a = tc[i - 1], b = tc[i]; if ((a[0] - rp) * (b[0] - rp) <= 0 && a[0] !== b[0]) return a[1] + (b[1] - a[1]) * (rp - a[0]) / (b[0] - a[0]); } return J + P.diskT; })();
    out.num.usbReach = SB ? 0 : reach;
    if (SB) {
      const px0 = SB.x1 + 0.02 + SB.bezT + 0.01, plug = box(Rd + 10 - px0, SB.plugW, SB.plugH, (Rd + 10 + px0) / 2, 0, sb.mouth - SB.plugH / 2), vpl = iv(plug, bezel ? U([base, bezel]) : base), deep = Rd - SB.x1;
      if (out.num.keelWall < 1) X.push(`The keel's wall round the sub-board cavity is down to ${out.num.keelWall.toFixed(1)} mm in places; raise the base wall.`);
      if (vpl > 0.05) bad.push(`A USB-C plug can't seat: its overmould (${SB.plugW} × ${SB.plugH} mm) hits the base on the way in (${vpl.toFixed(1)} mm³).`);
      else ok.push(`USB-C: the socket's on the sub-board in a small pod under the arm (${(out.chin.xF - out.chin.x0).toFixed(0)} mm long, ${out.chin.depth.toFixed(1)} mm below the rim), mouth facing out along the arm. Only a ${SB.slotW} × ${SB.slotH} mm slot in the pod's end shows it; the rest of the rim's underside is flat, and a plug (overmould up to ${SB.plugW} × ${SB.plugH}) slides in under the rim, ${deep.toFixed(1)} mm in from its edge, with ${(zDisk - (sb.mouth + SB.plugH / 2)).toFixed(1)} mm to spare above it.`);
      const vc = clip ? iv(clip, U([base, pcb, usb, mod])) : 0, gc = clip ? clip.minGap(pcb, 1) : 0;
      if (SB.screw) {
        // screws: enough thread caught, heads clear under the disc, nothing fouling, and nothing opening to the outside
        const sc = SB.screw, Q = out.screws, Z = out.screwZ, fix = Z.fix, tipC = Q.zTip - sc.seatLow, past = Q.zNut[0] - tipC, room = tipC - Z.zTip, eng = Math.max(0, Q.zNut[1] - Math.max(Q.zNut[0], tipC));
        const hard = fix === 'direct' ? k(Q.solid.intersect(box(400, 400, 40, 0, 0, Z.zTop + 0.01))) : Q.solid; // direct: the thread is meant to bite the pilot hole
        const vs = iv(U([Q.so, hard]), U([base, pcb])), vb = bezel ? iv(bezel, U([base, pcb, usb, mod])) : 0, vd = discP ? iv(Q.heads, discP) + iv(Q.heads, k(discP.rotate(0, 0, P.hookTwist))) : 0;
        const gd = discP ? Q.heads.minGap(discP, 3) : 9, under = out.chin ? Z.zTip - out.chin.z : 9, need = fix === 'nut' ? sc.nutT : fix === 'insert' ? Math.min(sc.insL, 2.0) : 3.5, caught = eng >= need - 1e-6 && (fix !== 'nut' || past >= 0.3);
        out.num.screw = { fix, past, eng, room, clash: vs, headGap: gd, headTop: Q.zHeadTop, underHole: under, wall: Z.wall, carve: out.headCarve || 0 };
        if (vs > 0.05) bad.push(`The screws, ${fix === 'nut' ? 'nuts' : fix === 'insert' ? 'inserts' : 'heads'} or standoffs hit the base or the board (${vs.toFixed(1)} mm³).`);
        if (vd > 0.01) bad.push(`The latch disc hits the screw heads as it goes on or turns (${vd.toFixed(2)} mm³).`);
        if (vb > 0.05) bad.push(`The port bezel hits the board, the sub-board or the base (${vb.toFixed(1)} mm³).`);
        if (!caught) bad.push(fix === 'nut' ? `The M${sc.d} × ${sc.len} screws don't reach through their nuts (${past.toFixed(1)} mm past; they need 0.3). Use a longer screw.` : `The M${sc.d} × ${sc.len} screws only catch ${eng.toFixed(1)} mm of thread (they need ${need.toFixed(1)}). Use a longer screw.`);
        if (room < 0.2) bad.push(`The M${sc.d} × ${sc.len} screws would bottom in their holes (${room.toFixed(1)} mm of room).`);
        if (under < P.baseWall * 0.7) X.push(`Only ${under.toFixed(1)} mm of base is left under the screw holes.`);
        if (fix === 'nut' && Z.wall < 0.8) X.push(`Only ${Z.wall.toFixed(2)} mm of wall is left between the nut slots and the socket's trench.`);
        if (fix === 'insert' && Z.wall < sc.insWall - 1e-6) X.push(`Only ${Z.wall.toFixed(2)} mm of plastic is left between the insert holes and the socket's trench (their maker asks for ${sc.insWall}).`);
        const how = fix === 'insert' ? `into a brass heat-set insert (M${sc.d} × ${sc.insL}, Ø${sc.insOD}) melted into a blind Ø${sc.insHole} hole in the shoulder, flush with its top, catching ${eng.toFixed(1)} mm of thread. The sub-board sits on the inserts, so the clamp is metal on metal: head, standoff, sub-board, insert. ${Z.wall.toFixed(1)} mm of plastic is left between each hole and the socket's trench (the insert's maker asks for ${sc.insWall})`
          : fix === 'direct' ? `straight into a blind Ø${sc.pilot} hole in the shoulder, cutting its own thread, ${eng.toFixed(1)} mm deep. No insert and no nut; the thread in the print is good for a few goes, and the hole will want opening up with a 1.6 mm drill after printing on a 0.8 mm nozzle`
          : `into an M${sc.d} nut in the base, ${past.toFixed(1)} mm past the nut. Each nut goes in from above before the sub-board: down a shaft in the shoulder (x ${Z.shaft[0].toFixed(1)}–${Z.shaft[1].toFixed(1)}), then ${(Z.shaft[1] - Z.shaft[0]).toFixed(0)} mm sideways under a ${sc.nutRoof} mm roof, where it drops ${sc.nutLip} mm into its pocket and stays; the pocket's walls stop it turning. The sub-board covers the shafts, with ${Z.wall.toFixed(2)} mm of wall between the nuts and the socket's trench`;
        if (vs <= 0.05 && vd <= 0.01 && caught && room >= 0.2) ok.push(`Two hidden screws hold the USB-C sub-board and the arm (board v9), and nothing shows outside. An M${sc.d} × ${sc.len} button-head screw goes down through each standoff on the arm (x ${sc.x}, y ±${sc.y}; the standoff's M${sc.thread} thread is only a sleeve), through the sub-board, ${how}. The head sits on the standoff's top in the arm's ${sc.armHole} mm hole and ends ${Q.zHeadTop.toFixed(1)} mm above the arm, ${gd.toFixed(2)} mm clear under the latch disc through its whole turn. The sub-board (${SB.w} mm wide) sits on two solid shoulders from ${SB.sup} mm either side of the socket, set ${sc.seatLow} mm low so the screws pull the stack down, and the arm's seat is ${sc.relief} mm lower from x ${sc.reliefX[0]} to ${sc.reliefX[1]}. The holes are blind, with ${under.toFixed(1)} mm of base under them. Stops behind the sub-board and the wall in front back the screws up. The port bezel (a ${SB.bezT} mm plate with a USB-C-shaped opening) is a loose cosmetic plate.`);
      } else if (vc > 0.05) bad.push(`The sub-board clip hits the board, the sub-board or the base (${vc.toFixed(1)} mm³).`);
      else ok.push(`Sub-board held with no screws: it sits on two ledges under its long edges (|y| ${SB.sup} to ${(SB.w / 2).toFixed(1)}, clear of the socket), stops behind its back end take the plug going in (clear of the FPC fold), and the corners beside the port slot take it coming out. A small USB-C clip sits on its top face ${gc.toFixed(2)} mm under the arm, so the arm keeps it down, and its front is the port bezel: a 0.48 mm plate with a USB-C-shaped opening, so only the socket shows. One part; print it with the ring.`);
      const fold = box(SB.fold[1] - SB.fold[0], 2 * SB.fold[2], zb0 - sb.top, (SB.fold[0] + SB.fold[1]) / 2, 0, sb.top), vf = iv(fold, clip ? U([base, clip]) : base);
      if (vf > 0.05) bad.push(`The FPC fold space (x ${SB.fold[0]} to ${SB.fold[1]}) has plastic in it (${vf.toFixed(1)} mm³).`);
    } else if (reach >= 15) bad.push(P.usbMode === 'arm' ? `The USB-C on the arm's edge (x = ${P.usbX}) faces sideways into the rim and ends up ${reach.toFixed(0)} mm inside it, so no plug can reach it. With the arm hidden in the rim, only the arm tip reaches the rim edge.` : `The USB-C on the board's circle edge (${P.usbA}°) ends up ${reach.toFixed(0)} mm inside the rim, so no plug can reach it.`);
    else if (reach > 1.5) X.push(`The USB-C mouth sits ${reach.toFixed(1)} mm inside the rim edge; the plug goes into a ${P.plugW} × ${P.plugH} mm notch, which takes most cables but not a chunky overmold.`);
    else ok.push(`The USB-C mouth sits ${reach.toFixed(1)} mm inside the rim edge, under a small notch.`);
    if (!SB) { const ux0 = Math.max(um[0], um[0] - ud[0] * P.usbD) + (P.usbMode === 'arm' ? P.usbW / 2 : 0); if (ux0 > P.touchX0 - 1.5) X.push(`The USB-C reaches into the touch electrode (which starts at x = ${P.touchX0}); its grounded shell would swamp the touch reading.`); }
    if (P.win === 'solid') { const [a, b] = out.num.padPlastic, msg = `Touch pad: under the solid rim over the arm tip (x ${P.touchX0} to ${tip.toFixed(0)}), ${a.toFixed(1)} to ${b.toFixed(1)} mm of plastic ${J} mm above the pad. Nothing shows from outside, with no pocket or post.`;
      if (b > 5) bad.push(`${msg} That's too thick for touch: move the pad further out onto the flat of the rim, or use the skin option.`); else if (b > 3.5) X.push(`${msg} Over 3.5 mm is on the thick side for touch; tune the threshold carefully, or move the pad further out.`); else ok.push(`${msg} Re-tune the touch threshold for the plastic.`); }
    else if (P.win === 'open') ok.push(`Touch: the rim has a window over the bare electrode at the arm tip (x ${P.touchX0} to ${tip.toFixed(0)}), ${P.winLap} mm inside its edge; the finger sits in a dish about ${(zPad0 - 0).toFixed(1)} mm deep.`);
    else if (out.num.padAir > 1.5 && !P.touchPost) bad.push(`Touch pad: the rim's surface over the pad is up to ${(out.num.padAir + P.skin + J).toFixed(1)} mm above it, so a finger on the skin is ${out.num.padAir.toFixed(1)} mm of air plus the skin away from the electrode; touch won't register. Turn on the conductive touch post, or move the pad onto the flat of the rim.`);
    else if (out.num.padAir > 1.5) ok.push(`Touch pad: concealed under a ${P.skin} mm skin of the rim over the arm tip (x ${P.touchX0} to ${tip.toFixed(0)}); nothing shows from outside. The rim stands up to ${(out.num.padAir + P.skin + J).toFixed(1)} mm over the pad there, so a post of conductive filament fills the pocket from ${J} mm over the pad to the skin and carries the touch down. It prints with the top (second filament) or on its own and presses in. Re-tune the touch threshold.`);
    else ok.push(`Touch pad: concealed under the rim over the arm tip (x ${P.touchX0} to ${tip.toFixed(0)}), under a ${P.skin} mm skin that follows the rim's surface, so nothing shows from outside. Printed rim-down, the skin is the last ${Math.round(P.skin / ((P.prt && P.prt.top && P.prt.top.h) || 0.24))} layers over a shallow bridged pocket. Re-tune the touch threshold for the plastic.`);
    ok.push(`Printing: ${disc ? 'the top rim-down on its modelled supports, the latch disc upside down, ' : 'the top rim-down, '}the centre ring flat side down, the cup plate-down, and the base upside down (joint face on the bed), all without slicer supports. The bowl's inside closes in at ${P.ovhA || 55}° round the holder and ends in a short bridge, and near the board it follows the board outline, closing in at 50° as it deepens.`);
    const bb = [top, base, ringP].map(m => m.boundingBox());
    const mn = [0, 1, 2].map(i => Math.min(...bb.map(b => b.min[i]))), mx = [0, 1, 2].map(i => Math.max(...bb.map(b => b.max[i])));
    out.num.size = [mx[0] - mn[0], mx[1] - mn[1], mx[2] - mn[2]];
    out.num.rim = P.diskT + P.diskT2;
    out.num.overhang = (() => { let w = 0; for (let i = 1; i < tc.length; i++) { const a = tc[i - 1], b = tc[i]; if (a[1] < J + P.diskT + 0.5) continue; const ang = Math.atan2(Math.abs(b[1] - a[1]), Math.abs(b[0] - a[0])) / D2R; if (a[0] < dR * 0.99) w = Math.max(w, a[0] * 2 * (ang < 35 ? 1 : 0)); } return w; })();
    out.num.vol = { top: top.volume(), base: base.volume(), ring: ringP.volume(), disc: discP ? discP.volume() : 0, cup: cup ? cup.volume() : 0 };
    out.num.leds = L.length;
    // ---------- weight and centre of gravity ----------
    {
      const parts = [], add = (name, g, c) => { if (g > 0.05) parts.push({ name, g, c }); };
      // a printed part: the outer walls (about two lines, and solid top and bottom layers) are solid, the rest is infill
      const printed = (name, m, k2, fill) => { if (!m || m.isEmpty()) return; const g = m.getMesh(), V = g.vertProperties, T = g.triVerts, np = g.numProp;
        let vol = 0, area = 0, cv = [0, 0, 0], ca = [0, 0, 0];
        for (let t = 0; t < T.length; t += 3) { const a = T[t] * np, b = T[t + 1] * np, c = T[t + 2] * np, ax = V[a], ay = V[a + 1], az = V[a + 2], bx = V[b], by = V[b + 1], bz = V[b + 2], cx = V[c], cy = V[c + 1], cz = V[c + 2];
          const v6 = ax * (by * cz - bz * cy) - ay * (bx * cz - bz * cx) + az * (bx * cy - by * cx); vol += v6; cv[0] += v6 * (ax + bx + cx); cv[1] += v6 * (ay + by + cy); cv[2] += v6 * (az + bz + cz);
          const ux = bx - ax, uy = by - ay, uz = bz - az, wx = cx - ax, wy = cy - ay, wz = cz - az, ar = Math.hypot(uy * wz - uz * wy, uz * wx - ux * wz, ux * wy - uy * wx) / 2; area += ar; ca[0] += ar * (ax + bx + cx) / 3; ca[1] += ar * (ay + by + cy) / 3; ca[2] += ar * (az + bz + cz) / 3; }
        vol /= 6; cv = cv.map((q) => q / (24 * vol)); ca = ca.map((q) => q / area);
        const mt = (P.mat && P.mat[k2]) || {}, rho = mt.density || 1.25, lw = (P.prt && P.prt[k2] && P.prt[k2].lw) || 0.82, wall = 2 * lw, vs = Math.min(vol, area * wall / 2 * 1.0), vi = Math.max(0, vol - vs);
        // walls are counted on both faces of thin parts, so half the area times two lines is a fair shell volume
        const gS = vs * rho / 1000, gI = vi * (fill ?? P.infill) * rho / 1000;
        add(name, gS + gI, [0, 1, 2].map((i) => (gS * ca[i] + gI * cv[i]) / Math.max(1e-9, gS + gI))); };
      printed('Top', top, 'top'); printed('Base', base, 'base'); printed('Centre ring', ringP, 'ring', 1); if (discP) printed('Latch disc', discP, 'disc', 1); if (cup) printed('PC diffuser', cup, 'cup', 1);
      if (clip) printed('USB-C clip', clip, 'ring', 1); if (bezel) printed('Port bezel', bezel, 'ring', 1); if (post) printed('Touch post', post, 'top', 1);
      // the board and what's on it (typical masses; weigh the real parts to refine)
      const bA = area(B.toPolygons().reduce((a, p) => (Math.abs(area(p)) > Math.abs(area(a)) ? p : a))), bc2 = (() => { let sx = 0, sy = 0, sa = 0; const pl = B.toPolygons().reduce((a, p) => (Math.abs(area(p)) > Math.abs(area(a)) ? p : a)); for (let i = 0; i < pl.length; i++) { const p0 = pl[i], p1 = pl[(i + 1) % pl.length], cr = p0[0] * p1[1] - p1[0] * p0[1]; sa += cr; sx += (p0[0] + p1[0]) * cr; sy += (p0[1] + p1[1]) * cr; } return [sx / (3 * sa), sy / (3 * sa)]; })();
      add('Board (FR-4, 1.6 mm)', Math.abs(bA) * P.pcbT * 1.85 / 1000, [bc2[0], bc2[1], zb0 / 2]);
      (P.massParts || []).forEach(([n, g, x, y, z]) => add(n, g, [x === 'hol' ? P.holX : x === 'mod' ? P.modX : x, y === 'hol' ? P.holY : y === 'mod' ? P.modY : y, z === 'hol' ? zb0 - P.holH / 2 : z]));
      let tot = parts.reduce((a, q) => a + q.g, 0), cg = [0, 1, 2].map((i) => parts.reduce((a, q) => a + q.g * q.c[i], 0) / tot);
      // ballast: print the base solid (100% infill) on the side away from the arm, from the far edge in, until the CG is centred.
      // The base's bowl is already mostly solid plastic printed at low infill (its hollow only closes in at 50 degrees), so
      // filling that infill adds weight without changing the shape. Sliced across x: each slice's inside (its section inset
      // by two lines) gains (1 - infill) of solid.
      if (P.ballastFill && cg[0] > 0.1) {
        const mt = (P.mat && P.mat.base) || {}, rho = mt.density || 1.13, wall = 2 * ((P.prt && P.prt.base && P.prt.base.lw) || 0.82), f = P.infill, dx = 1.5;
        const rb = k(base.rotate(0, -90, 0)), need = tot * cg[0]; let g = 0, mom = 0, xc = null;
        for (let x = -Rd + dx / 2; x < -dx; x += dx) {
          const cs = k(rb.slice(x)); if (cs.isEmpty()) continue; const ai = k(cs.offset(-wall / 2, 'Round')).area(), dm = (1 - f) * rho * ai * dx / 1000;
          if (mom + dm * -x >= need) { const fr = (need - mom) / Math.max(1e-9, dm * -x); g += dm * fr; mom = need; xc = x - dx / 2 + fr * dx; break; }
          g += dm; mom += dm * -x;
        }
        const reach = xc != null;
        out.ballast = { xc: reach ? xc : 0, g, cx: g > 0 ? -mom / g : 0, reach };
        if (g > 0.05) { parts.push({ name: 'Ballast (base printed solid away from the arm)', g, c: [out.ballast.cx, 0, zb + 8] }); tot = parts.reduce((a, q) => a + q.g, 0); cg = [0, 1, 2].map((i) => parts.reduce((a, q) => a + q.g * q.c[i], 0) / tot); }
      }
      out.mass = { parts, total: tot, cg };
      // standing on the bowl's flat spot: how far the CG sits off the axis, how hard a touch on the pad tips it, and what would centre it
      const rf = Math.max(0.5, out.baseCurve ? P.flat / 2 : 8), d = Math.hypot(cg[0], cg[1]), h = cg[2] - zb, rp = (P.touchX0 + tip) / 2;
      const fTip = tot * (rf - cg[0]) / (rp - rf), xb = -(R + 2), ballast = Math.max(0, tot * cg[0] / (-xb - 0 + 1e-9) * 1);
      out.mass.flat = rf; out.mass.height = h; out.mass.fTip = fTip; out.mass.ballast = ballast;
      const big = parts.slice().sort((a, b) => b.g * Math.abs(b.c[0]) - a.g * Math.abs(a.c[0])).slice(0, 3).map((q) => `${q.name} (${q.g.toFixed(0)} g at x ${q.c[0].toFixed(0)})`).join(', ');
      const bal = out.ballast, balTxt = bal && bal.g > 0.05 ? (bal.reach ? ` That's with ballast: the base printed at 100% infill from its far edge to x ${bal.xc.toFixed(0)} (away from the arm), about ${bal.g.toFixed(0)} g more, which centres the CG. In Bambu Studio add a box modifier over that part of the base (or load domelab-base-ballast-modifier.stl as a modifier) and set its sparse infill to 100%.` : ` Even printing the whole far half of the base solid (${bal.g.toFixed(0)} g more) doesn't centre it.`) : '';
      const head = `Weight about ${tot.toFixed(0)} g. Centre of gravity ${cg[0] >= 0 ? cg[0].toFixed(1) + ' mm toward the arm' : (-cg[0]).toFixed(1) + ' mm away from the arm'}, ${Math.abs(cg[1]).toFixed(1)} mm to the side, ${h.toFixed(0)} mm above the table.`;
      if (balTxt) ok.push(balTxt.trim());
      if (d > rf) bad.push(`${head} That's outside the base's Ø${(2 * rf).toFixed(0)} flat spot, so the lamp rests leaning toward the arm. Biggest pulls: ${big}. To centre it: about ${ballast.toFixed(0)} g of ballast (steel shot or a tungsten slug in a pocket in the bowl) at x ${xb.toFixed(0)}, opposite the arm; or move the 18650 holder ${(tot * cg[0] / 52).toFixed(0)} mm away from the arm; or widen the flat spot.`);
      else if (fTip < 60) X.push(`${head} It sits level on the Ø${(2 * rf).toFixed(0)} flat spot, but a press of only ${Math.max(0, fTip).toFixed(0)} g on the touch pad (x ${rp.toFixed(0)}) rocks it onto the bowl. ${Math.abs(cg[0]) < 0.3 ? `The CG is centred, so what's left is the small flat spot: a Ø40 flat needs about ${(tot * 20 / (rp - 20)).toFixed(0)} g, a Ø50 flat about ${(tot * 25 / (rp - 25)).toFixed(0)} g;` : `Centring the CG (about ${Math.max(0, ballast).toFixed(0)} g of ballast at x ${xb.toFixed(0)}), widening the flat spot or adding weight low in the bowl makes the touch firmer;`} a light, rocking lamp is fine if the tilt is part of the interaction (the IMU sees it).`);
      else ok.push(`${head} It sits level on the Ø${(2 * rf).toFixed(0)} flat spot, and a press under ${fTip.toFixed(0)} g on the touch pad won't rock it.`);
    }
    lap('checks'); out.tm = tm;
    return out;
  }

  function clean(m) { if (!m) return m; const p = m.decompose().filter(q => { const v = q.volume(); if (v < 0.5) { q.delete(); return false; } return true; }); if (p.length === 1) return k(p[0]); const u = k(MF.union(p)); p.forEach(q => q.delete()); return u; }
  function section(m, y = 0) {
    if (!m) return [];
    const r = k(m.rotate(-90, 0, 0)); // y -> -z... slice at the plane y = 0
    const cs = k(r.slice(-y));
    return cs.toPolygons().map(p => p.map(v => [v[0], v[1]]));
  }
  function plan(m) { return m ? k(m.project()).toPolygons() : []; }
  function meshOf(m) { const g = m.getMesh(); return { pos: g.vertProperties, idx: g.triVerts, np: g.numProp }; }
  return { build, section, plan, meshOf, free, leds, clean, box, cyl: (r, z0, z1) => cyl(r, z0, z1, 0, 0, 96), tube: (r0, r1, z0, z1) => ring(r0, r1, z0, z1), wedge: (a0, a1, r1, z0, z1) => sector(a0 * D2R, a1 * D2R, 0, r1, z0, z1) };
}
export function area(p) { let a = 0; for (let i = 0; i < p.length; i++) { const q = p[i], r = p[(i + 1) % p.length]; a += q[0] * r[1] - r[0] * q[1]; } return a / 2; }

// ---------- KiCad .kicad_pcb import ----------
export function parseKicad(txt) {
  let i = 0; const n = txt.length;
  function parse() {
    const st = [[]];
    while (i < n) {
      const c = txt[i];
      if (c === '(') { st.push([]); i++; }
      else if (c === ')') { const t = st.pop(); st[st.length - 1].push(t); i++; }
      else if (c === '"') { let j = i + 1, s = ''; while (j < n && txt[j] !== '"') { if (txt[j] === '\\') { s += txt[j + 1]; j += 2; } else s += txt[j++]; } st[st.length - 1].push(s); i = j + 1; }
      else if (/\s/.test(c)) i++;
      else { let j = i; while (j < n && !/[\s()"]/.test(txt[j])) j++; st[st.length - 1].push(txt.slice(i, j)); i = j; }
    }
    return st[0][0];
  }
  const root = parse(); if (!root || root[0] !== 'kicad_pcb') throw new Error('Not a .kicad_pcb file');
  const get = (e, k) => e.find(x => Array.isArray(x) && x[0] === k);
  const all = (e, k) => e.filter(x => Array.isArray(x) && x[0] === k);
  const num = (e, j = 1) => e ? parseFloat(e[j]) : 0;
  const pt = e => [num(e, 1), num(e, 2)];
  const segs = [];
  const addShape = (e, T) => {
    const L = get(e, 'layer'); if (!L || L[1] !== 'Edge.Cuts') return;
    const tf = p => T ? T(p) : p, ty = e[0].replace(/^(gr|fp)_/, '');
    if (ty === 'line') segs.push([tf(pt(get(e, 'start'))), tf(pt(get(e, 'end')))]);
    else if (ty === 'arc') {
      const a = tf(pt(get(e, 'start'))), b = tf(pt(get(e, 'mid'))), c = tf(pt(get(e, 'end')));
      const cc = circ3(a, b, c); if (!cc) { segs.push([a, c]); return; }
      let a0 = Math.atan2(a[1] - cc[1], a[0] - cc[0]), a1 = Math.atan2(b[1] - cc[1], b[0] - cc[0]), a2 = Math.atan2(c[1] - cc[1], c[0] - cc[0]);
      const ccw = ((a1 - a0 + 4 * Math.PI) % (2 * Math.PI)) < ((a2 - a0 + 4 * Math.PI) % (2 * Math.PI));
      let sw = ((a2 - a0) + 4 * Math.PI) % (2 * Math.PI); if (!ccw) sw = sw - 2 * Math.PI;
      const N = Math.max(4, Math.ceil(Math.abs(sw) / (3 * D2R))); let p = a;
      for (let j = 1; j <= N; j++) { const t = a0 + sw * j / N, q = j === N ? c : [cc[0] + cc[2] * Math.cos(t), cc[1] + cc[2] * Math.sin(t)]; segs.push([p, q]); p = q; }
      arcs.push(cc);
    } else if (ty === 'circle') {
      const c = tf(pt(get(e, 'center'))), d = tf(pt(get(e, 'end'))), r = Math.hypot(d[0] - c[0], d[1] - c[1]); arcs.push([c[0], c[1], r]);
      const N = 120; for (let j = 0; j < N; j++) { const t0 = j / N * 2 * Math.PI, t1 = (j + 1) / N * 2 * Math.PI; segs.push([[c[0] + r * Math.cos(t0), c[1] + r * Math.sin(t0)], [c[0] + r * Math.cos(t1), c[1] + r * Math.sin(t1)]]); }
    } else if (ty === 'rect') { const a = tf(pt(get(e, 'start'))), b = tf(pt(get(e, 'end'))); const q = [a, [b[0], a[1]], b, [a[0], b[1]]]; for (let j = 0; j < 4; j++) segs.push([q[j], q[(j + 1) % 4]]); }
    else if (ty === 'poly') { const P = all(get(e, 'pts') || [], 'xy').map(x => tf(pt(x))); for (let j = 0; j < P.length; j++) segs.push([P[j], P[(j + 1) % P.length]]); }
  };
  const arcs = [];
  root.forEach(e => { if (Array.isArray(e) && /^gr_/.test(e[0])) addShape(e); });
  const fps = [];
  all(root, 'footprint').concat(all(root, 'module')).forEach(f => {
    const at = get(f, 'at'), x = num(at, 1), y = num(at, 2), r = at && at[3] ? parseFloat(at[3]) : 0, lay = (get(f, 'layer') || [])[1] || '';
    let ref = ''; const pr = all(f, 'property').find(p => p[1] === 'Reference'); if (pr) ref = pr[2]; else { const ft = all(f, 'fp_text').find(p => p[1] === 'reference'); if (ft) ref = ft[2]; }
    const c = Math.cos(r * D2R), s = Math.sin(r * D2R), T = p => [x + p[0] * c + p[1] * s, y - p[0] * s + p[1] * c];
    f.forEach(e => { if (Array.isArray(e) && /^fp_/.test(e[0])) addShape(e, T); });
    const pads = all(f, 'pad').map(p => { const pa = get(p, 'at'), dr = get(p, 'drill'); return { type: p[2], pos: T(pt(pa)), drill: dr ? parseFloat(dr[1] === 'oval' ? dr[2] : dr[1]) : 0, size: pt(get(p, 'size')) }; });
    fps.push({ name: f[1], ref, x, y, rot: r, back: /^B\./.test(lay), pads });
  });
  // chain edge segments into the outer loop
  const key = p => p[0].toFixed(3) + ',' + p[1].toFixed(3), adj = new Map();
  segs.forEach((s, j) => [0, 1].forEach(e => { const kk = key(s[e]); if (!adj.has(kk)) adj.set(kk, []); adj.get(kk).push([j, e]); }));
  const used = new Set(), loops = [];
  segs.forEach((s, j) => { if (used.has(j)) return; const L = [s[0]]; let cur = j, end = 1; used.add(j);
    for (let guard = 0; guard < segs.length + 2; guard++) { const p = segs[cur][end]; const nx = (adj.get(key(p)) || []).find(([jj]) => !used.has(jj)); if (!nx) break; L.push(p); used.add(nx[0]); cur = nx[0]; end = 1 - nx[1]; }
    if (L.length > 2) loops.push(L); });
  if (!loops.length) throw new Error('No board outline on Edge.Cuts');
  loops.sort((a, b) => Math.abs(area(b)) - Math.abs(area(a)));
  const outline = loops[0];
  // frame: centre = centre of the largest Edge.Cuts arc; arm = direction to the farthest outline point
  arcs.sort((a, b) => b[2] - a[2]);
  let cen, R;
  if (arcs.length) { cen = [arcs[0][0], arcs[0][1]]; R = arcs[0][2]; }
  else { const xs = outline.map(p => p[0]), ys = outline.map(p => p[1]); cen = [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2]; R = (Math.max(...ys) - Math.min(...ys)) / 2; }
  let far = outline[0], fd = 0; outline.forEach(p => { const d = Math.hypot(p[0] - cen[0], p[1] - cen[1]); if (d > fd) { fd = d; far = p; } });
  const th = Math.atan2(-(far[1] - cen[1]), far[0] - cen[0]); // maths angle of the arm
  const toF = p => { const u = p[0] - cen[0], v = -(p[1] - cen[1]); return [u * Math.cos(-th) - v * Math.sin(-th), u * Math.sin(-th) + v * Math.cos(-th)]; };
  const rotF = r => r - th / D2R; // KiCad rotation is CCW on screen = maths CCW after the y flip
  let ol = outline.map(toF); if (area(ol) < 0) ol.reverse();
  const res = { outline: ol, R, armLen: fd - R, found: [] };
  const fpF = fps.map(f => ({ ...f, p: toF([f.x, f.y]), r: rotF(f.rot), padsF: f.pads.map(p => ({ ...p, p: toF(p.pos) })) }));
  // arm width: outline span across y near the arm's middle
  { const xm = R + (fd - R) / 2, ys = []; for (let j = 0; j < ol.length; j++) { const a = ol[j], b = ol[(j + 1) % ol.length]; if ((a[0] - xm) * (b[0] - xm) <= 0 && a[0] !== b[0]) ys.push(a[1] + (b[1] - a[1]) * (xm - a[0]) / (b[0] - a[0])); } if (ys.length >= 2) res.armW = Math.max(...ys) - Math.min(...ys); }
  const leds = fpF.filter(f => /SK6812|WS2812|LED.*(5050|3535)|5050/i.test(f.name) || (/^(D|LED)\d+$/.test(f.ref) && /LED/i.test(f.name)));
  if (leds.length) { res.rings = [{ pts: leds.map(f => [f.p[0], f.p[1], f.r]) }]; res.found.push(`${leds.length} LEDs`); }
  const so = fpF.filter(f => /standoff|spacer|smtso|wa-smsi|9774|mountinghole|M3/i.test(f.name) && !/USB|LED/i.test(f.name));
  if (so.length) { res.stR = so.reduce((s, f) => s + Math.hypot(...f.p), 0) / so.length; res.stA = so.map(f => +(Math.atan2(f.p[1], f.p[0]) / D2R).toFixed(1)); res.found.push(`${so.length} M3 standoffs`); }
  const np = []; fpF.forEach(f => f.padsF.forEach(p => { if (p.type === 'np_thru_hole' && p.drill > 2.4 && p.drill < 3.2 && !/standoff|spacer|mount/i.test(f.name)) np.push(p); }));
  if (np.length) { res.pegR = np.reduce((s, p) => s + Math.hypot(...p.p), 0) / np.length; res.pegA = np.map(p => +(Math.atan2(p.p[1], p.p[0]) / D2R).toFixed(1)); res.pegHole = np[0].drill; res.found.push(`${np.length} Ø${np[0].drill} peg holes`); }
  const usb = fpF.find(f => /USB/i.test(f.name)); if (usb) { const ax = usb.p[0] > R + 1 ? 'arm' : 'edge'; res.usbMode = Math.abs(usb.p[1]) < 4 && usb.p[0] > R + 20 ? 'tip' : ax; res.usbX = +usb.p[0].toFixed(1); res.usbA = +(Math.atan2(usb.p[1], usb.p[0]) / D2R).toFixed(1); res.found.push(`USB-C ${usb.ref} at x ${res.usbX}`); }
  const bt = fpF.find(f => /^BT\d/.test(f.ref) || /18650|battery|1042/i.test(f.name)); if (bt) { res.holX = +bt.p[0].toFixed(2); res.holY = +bt.p[1].toFixed(2); res.holRot = +(((bt.r % 180) + 180) % 180).toFixed(1); res.found.push(`18650 holder ${bt.ref}`); }
  const md = fpF.find(f => /ESP32/i.test(f.name)); if (md) { res.modX = +md.p[0].toFixed(2); res.modY = +md.p[1].toFixed(2); res.modRot = +md.r.toFixed(1); res.found.push(`ESP32 ${md.ref}`); }
  const tp = fpF.find(f => /touch/i.test(f.name)); if (tp) { res.found.push(`touch pad ${tp.ref}`); }
  return res;
}
function circ3(a, b, c) {
  const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1])); if (Math.abs(d) < 1e-9) return null;
  const s = p => p[0] * p[0] + p[1] * p[1];
  const x = (s(a) * (b[1] - c[1]) + s(b) * (c[1] - a[1]) + s(c) * (a[1] - b[1])) / d, y = (s(a) * (c[0] - b[0]) + s(b) * (a[0] - c[0]) + s(c) * (b[0] - a[0])) / d;
  return [x, y, Math.hypot(a[0] - x, a[1] - y)];
}
