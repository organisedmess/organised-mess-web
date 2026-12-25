// DOMELAB — the geometry runs here, off the page's thread. Manifold 3.5.5 (WASM inlined as base64 in lib/).
import Module from './lib/manifold.js';
import { WASM_B64 } from './lib/manifold-wasm.js';
import { make } from './geom.js';

let G = null;
const ready = Module({ wasmBinary: Uint8Array.from(atob(WASM_B64), (c) => c.charCodeAt(0)) }).then((M) => { M.setup(); G = make(M); });
const PARTS = ['top', 'base', 'ring', 'disc', 'cup', 'hol', 'mod', 'usb', 'clip', 'bezel', 'post', 'pcb', 'tube', 'oil', 'soft', 'coil', 'foam'];
const meshOf = (m) => { if (!m || m.isEmpty()) return null; const g = m.getMesh(); return { pos: g.vertProperties.slice(), idx: g.triVerts.slice(), np: g.numProp }; };

function stl(m, name, tf) {
  const g = m.getMesh(), V = g.vertProperties, T = g.triVerts, np = g.numProp, n = T.length / 3;
  const b = new ArrayBuffer(84 + 50 * n), v = new DataView(b);
  new Uint8Array(b).set(new TextEncoder().encode(name.slice(0, 79))); v.setUint32(80, n, true);
  let o = 84; const P = (i) => tf([V[i * np], V[i * np + 1], V[i * np + 2]]);
  for (let t = 0; t < n; t++) {
    const a = P(T[3 * t]), bb = P(T[3 * t + 1]), c = P(T[3 * t + 2]);
    const u = [bb[0] - a[0], bb[1] - a[1], bb[2] - a[2]], w = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    let nx = u[1] * w[2] - u[2] * w[1], ny = u[2] * w[0] - u[0] * w[2], nz = u[0] * w[1] - u[1] * w[0]; const l = Math.hypot(nx, ny, nz) || 1;
    v.setFloat32(o, nx / l, true); v.setFloat32(o + 4, ny / l, true); v.setFloat32(o + 8, nz / l, true);
    [a, bb, c].forEach((p, k) => { v.setFloat32(o + 12 + k * 12, p[0], true); v.setFloat32(o + 16 + k * 12, p[1], true); v.setFloat32(o + 20 + k * 12, p[2], true); });
    o += 50;
  }
  return new Uint8Array(b);
}

onmessage = async (e) => {
  const { id, type, P } = e.data;
  try {
    await ready;
    if (type === 'build') {
      const o = G.build(P, 'preview'), S = o.solids, msh = {}, tr = [];
      for (const k of PARTS) { msh[k] = meshOf(S[k]); if (msh[k]) tr.push(msh[k].pos.buffer, msh[k].idx.buffer); }
      const ua = P.usbMode === 'tip' ? 0 : P.usbMode === 'arm' || P.usbMode === 'sub' ? -90 : P.usbA, ux = P.usbMode === 'sub' ? 83 : P.usbMode === 'arm' ? P.usbX : 0, sec = {};
      for (const k of PARTS) if (S[k]) sec[k] = { arm: G.section(S[k], 0), lock: o.carrier ? G.section(S[k].rotate(0, 0, -47), 0) : null, bay: o.carrier && o.bay && (k === 'ring' || k === 'cup' || k === 'pcb' || k === 'disc' || k === 'base') ? G.section(S[k].rotate(0, 0, -o.bay[0] * 180 / Math.PI), 0) : null, usb: P.usbMode === 'none' ? null : G.section(S[k].translate(-ux, 0, 0).rotate(0, 0, -ua), 0) };
      postMessage({ id, type: 'built', msh, sec, cs: o.cs, leds: o.leds, st: o.st, pg: o.pg, checks: o.checks, warn: o.warn, ok: o.ok, num: o.num, depth: o.depth, apex: o.apex, J: o.J,
        topCurve: o.topCurve, usbPt: o.usbPt, mass: o.mass, ballast: o.ballast, keepout: o.keepout, lock: o.lock, latch: o.latch, lug: o.lug, bay: o.bay, cupZ: o.cupZ, tm: o.tm, baseCurve: o.baseCurve, carrier: o.carrier, lean: o.lean }, tr);
    } else if (type === 'stl') {
      const o = G.build(P, 'export'), S = o.solids, files = [], bb = (m) => m.boundingBox();
      const t = bb(S.top), b = bb(S.base), r = bb(S.ring), sc = P.scale || {}, F = (k, f) => { const [a, z] = sc[k] || [1, 1]; return (p) => { const q = f(p); return [q[0] * a, q[1] * a, q[2] * z]; }; };
      files.push({ name: 'domelab-top.stl', data: stl(S.top, 'DOMELAB top: dome and disk. Rim down. Shrink-scaled.', F('top', (p) => [p[0], p[1], p[2] - t.min[2]])) });
      if (S.disc) { const dz = bb(S.disc); files.push({ name: 'domelab-latch-disc.stl', data: stl(S.disc, 'DOMELAB latch disc. Already upside down: flat top face on the bed, hooks up. Shrink-scaled.', F('disc', (p) => [p[0], -p[1], dz.max[2] - p[2]])) }); }
      files.push({ name: (o.carrier ? 'domelab-carrier.stl' : 'domelab-centre-ring.stl'), data: stl(S.ring, 'DOMELAB centre ring / carrier. Flat side down. Shrink-scaled.', F('ring', (p) => [p[0], p[1], p[2] - r.min[2]])) });
      files.push({ name: 'domelab-base.stl', data: stl(S.base, 'DOMELAB base. Upside down, joint face on the bed. Shrink-scaled.', F('base', (p) => [p[0], -p[1], b.max[2] - p[2]])) });
      if (S.post) files.push({ name: 'domelab-touch-post.stl', data: stl(S.post, 'DOMELAB touch post: conductive filament. In the top\'s frame.', F('top', (p) => [p[0], p[1], p[2] - t.min[2]])) });
      if (S.supSkin) files.push({ name: 'domelab-top-support-skin.stl', data: stl(S.supSkin, 'DOMELAB top support skin: Support for ABS. In the top\'s frame: load with the top as one object.', F('top', (p) => [p[0], p[1], p[2] - t.min[2]])) });
      if (S.supBody) files.push({ name: 'domelab-top-support-body.stl', data: stl(S.supBody, 'DOMELAB top support body: plain ABS. In the top\'s frame: load with the top as one object.', F('top', (p) => [p[0], p[1], p[2] - t.min[2]])) });
      if (o.layerPlan) { const L = o.layerPlan, sz = (sc.top || [1, 1])[1], txt = ['DOMELAB top: layer heights (Bambu Studio height range modifiers on the top, z from the bed, shrink-scaled)', `first layer ${L.first} mm, then ${L.count - 1} layers to ${(L.height * sz).toFixed(2)} mm`, 'from_mm  to_mm  layer_mm', ...L.ranges.map(([a, b2, h]) => `${(a * sz).toFixed(3).padStart(7)} ${(b2 * sz).toFixed(3).padStart(7)}  ${h.toFixed(2)}`)].join('\n');
        files.push({ name: 'domelab-top-layer-heights.txt', data: new TextEncoder().encode(txt) }); files.push({ name: 'domelab-top-layer-heights.json', data: new TextEncoder().encode(JSON.stringify(Object.assign({ zScale: sz }, L))) }); }
      if (o.crownSup) files.push({ name: 'domelab-top-crown-support-enforcer.stl', data: stl(G.cyl(o.crownSup.r, o.crownSup.z0, o.crownSup.z1), 'DOMELAB: support enforcer under the crown. Load with the top as one object; set it to Support Enforcer.', F('top', (p) => [p[0], p[1], p[2] - t.min[2]])) });
      if (o.ballast && o.ballast.reach && o.ballast.g > 0.05) { const xc = o.ballast.xc, x0 = -P.diskR - 5, mod = G.box(xc - x0, 2 * P.diskR + 10, b.max[2] - b.min[2] + 10, (x0 + xc) / 2, 0, b.min[2] - 5);
        files.push({ name: 'domelab-base-ballast-modifier.stl', data: stl(mod, 'DOMELAB base ballast: modifier, set sparse infill 100%.', F('base', (p) => [p[0], -p[1], b.max[2] - p[2]])) }); }
      if (S.bSupSkin) files.push({ name: 'domelab-base-support-skin.stl', data: stl(S.bSupSkin, 'DOMELAB base support skin: Support for ABS, solid. Load with the base as one object (part).', F('base', (p) => [p[0], -p[1], b.max[2] - p[2]])) });
      if (S.bSupBody) files.push({ name: 'domelab-base-support-body.stl', data: stl(S.bSupBody, 'DOMELAB base support body: Support for ABS, sparse. Load with the base as one object (part).', F('base', (p) => [p[0], -p[1], b.max[2] - p[2]])) });
      if (o.baseSup && !S.bSupSkin) { const q = o.baseSup, c = P.coil, en = G.tube(q.r0, q.r1, q.z0, q.z1).add(G.box(c.l + 2, c.w + 2, q.coil.z1 - q.coil.z0, 0, 0, q.coil.z0, c.rot));
        files.push({ name: 'domelab-base-support-enforcer.stl', data: stl(en, 'DOMELAB: support enforcer for the base (carrier seat and coil pocket floor). Load with the base as one object; set it to Support Enforcer.', F('base', (p) => [p[0], -p[1], b.max[2] - p[2]])) }); }
      // test prints: the joints in small rings (top lock, base snap), a board stand-in, and a sector of the top for surface finish
      { const L = o.lock, J = o.J, zLo = J - L.dB - 4, add = (name, m, note, k, tf) => { if (m && !m.isEmpty()) files.push({ name: 'test-prints/' + name, data: stl(m, note, F(k, tf)) }); };
        const tj = S.top.intersect(G.tube(L.ri - 5, L.rR + 8, J - 1, J + L.zr + (P.ringCover || 1.2) + 1.5)), bj = S.base.intersect(G.tube(L.ri - 5, L.rR + 8, zLo, J + 1));
        if (o.latch && S.disc) { // the latch: a ring of the top round it, and the disc itself (print the real one)
          const LT = o.latch, tl = S.top.intersect(G.tube(LT.rTip - 0.6, LT.rS0 + 7, J - 1, J + 8));
          add('fit-top-latch.stl', tl, 'DOMELAB test: top latch ring (lip, gaps, stops). Rim side down.', 'top', (p) => [p[0], p[1], p[2] - t.min[2]]);
          // the base's hook slots as a thin ring; print it and the base ring joint, drop the disc on and turn it until the tab clicks
          add('fit-base-slots.stl', S.base.intersect(G.tube(LT.tab0 - 4, LT.hr2 + 6, LT.zFloor - 1.5, J + 1)), 'DOMELAB test: base hook slots (ring). Joint face down.', 'base', (p) => [p[0], -p[1], b.max[2] - p[2]]);
          if (!o.carrier) add('fit-base-slots-and-ring-joint.stl', S.base.intersect(G.tube(L.ri - 5, LT.hr2 + 6, zLo, J + 1)), 'DOMELAB test: base from the ring joint out past the hook slots, in one piece (ring snap, tab pocket and slots together). Joint face down.', 'base', (p) => [p[0], -p[1], b.max[2] - p[2]]);
        } else
        add('fit-top-joint.stl', tj, 'DOMELAB test: top joint ring (twist-lock). Rim side down.', 'top', (p) => [p[0], p[1], p[2] - t.min[2]]);
        if (o.carrier) { // everything the carrier, the oil ring and the disc's middle hooks touch, as one ring of the base
          const K = o.carrier, LT = o.latch; const rOut = Math.max(LT.hr2 + 6, LT.rS0 + 9), rDeep = P.tubeR + P.tubeD / 2 + P.grooveCl + 2.5; // full depth only round the carrier and the oil groove; further out the slots and the top's seat need only the top 4.5 mm
          const regL = G.tube(K.rW - 4, rDeep, K.zTrunc - 1.2, J + 1).add(G.tube(rDeep - 0.5, rOut, J - 4.5, J + 1));
          add('fit-base-locks.stl', S.base.intersect(regL), 'DOMELAB test: base ring with the carrier seat, the oil groove, both sets of hook slots, the tab pocket and the top\'s seat (to r ' + Math.max(LT.hr2 + 6, LT.rS0 + 9).toFixed(0) + '), for all three locks: full depth round the groove, 4.5 mm deep further out. Joint face down. Use with the real carrier and latch disc.', 'base', (p) => [p[0], -p[1], b.max[2] - p[2]]);
          if (S.bSupSkin) { add('fit-base-locks-support-skin.stl', S.bSupSkin.intersect(regL), 'DOMELAB test: the base ring\'s support skin (Support for ABS, solid). Load with fit-base-locks as one object.', 'base', (p) => [p[0], -p[1], b.max[2] - p[2]]); add('fit-base-locks-support-body.stl', S.bSupBody.intersect(regL), 'DOMELAB test: the base ring\'s support body (Support for ABS, sparse). Load with fit-base-locks as one object.', 'base', (p) => [p[0], -p[1], b.max[2] - p[2]]); } }
        else add('fit-base-joint.stl', bj, 'DOMELAB test: base joint ring (ring snap). Joint face down.', 'base', (p) => [p[0], -p[1], b.max[2] - p[2]]);
        const disc = S.pcb.intersect(G.box(2 * (L.ri + 12), 2 * (L.ri + 12), 10, 0, 0, -5)); if (!disc.isEmpty()) files.push({ name: 'test-prints/board-stand-in.stl', data: stl(disc, 'DOMELAB test: 1.6 mm board stand-in (circle and arm stub). Not shrink-scaled.', (p) => [p[0], p[1], p[2] + P.pcbT]) });
        const sec = S.top.intersect(G.wedge(160, 200, P.diskR + 5, J - 5, o.apex + 5)); add('surface-top-sector.stl', sec, 'DOMELAB test: 40 degree sector of the top for surface finish. Rim down.', 'top', (p) => [p[0], p[1], p[2] - t.min[2]]);
        // the same over the arm: lay it on the board (or the PLA fit mock) to see whether the arm shows through the rim
        if (S.supSkin) { add('surface-top-sector-support-skin.stl', S.supSkin.intersect(G.wedge(160, 200, P.diskR + 5, J - 5, o.apex + 5)), 'DOMELAB test: the sector\'s support skin (Support for ABS). Load with surface-top-sector as one object.', 'top', (p) => [p[0], p[1], p[2] - t.min[2]]);
          add('surface-top-sector-support-body.stl', S.supBody.intersect(G.wedge(160, 200, P.diskR + 5, J - 5, o.apex + 5)), 'DOMELAB test: the sector\'s support body (ABS). Load with surface-top-sector as one object.', 'top', (p) => [p[0], p[1], p[2] - t.min[2]]); }
        const secA = S.top.intersect(G.wedge(-20, 20, P.diskR + 5, J - 5, o.apex + 5)); add('surface-top-sector-over-arm.stl', secA, 'DOMELAB test: 40 degree sector of the top over the arm. Rim down.', 'top', (p) => [p[0], p[1], p[2] - t.min[2]]);
        if (o.crownSup) add('top-crown-support-enforcer.stl', G.cyl(o.crownSup.r, o.crownSup.z0, o.crownSup.z1), 'DOMELAB: support enforcer under the crown. Load with the top or a sector as one object; set it to Support Enforcer.', 'top', (p) => [p[0], p[1], p[2] - t.min[2]]);
      }
      if (S.clip || S.bezel) { const x0 = 40, tb = G.box(P.diskR + 10 - x0, 80, b.max[2] - b.min[2] + 10, (P.diskR + 10 + x0) / 2, 0, b.min[2] - 5), tsec = S.base.intersect(tb);
        if (!tsec.isEmpty()) files.push({ name: 'domelab-base-test-section.stl', data: stl(tsec, 'DOMELAB base test section x 40 to the tip: sub-board, screws, bezel, USB-C, FPC.', F('base', (p) => [p[0], -p[1], b.max[2] - p[2]])) }); }
      // screw holes (and nut pockets): keep supports out of them (support in there can't be got out)
      if (o.screwZ && P.sub && P.sub.screw) { const Z = o.screwZ, sc = P.sub.screw, m = 0.25, x0 = Z.shaft[0] - m, x1 = sc.x + Z.hx + m, blk = [-1, 1].map((s2) => G.box(x1 - x0, 2 * (Z.hy + m), Z.zTop - (Z.zTip - m), (x0 + x1) / 2, s2 * sc.y, Z.zTip - m));
        files.push({ name: 'domelab-base-screw-hole-support-blocker.stl', data: stl(blk[0].add(blk[1]), 'DOMELAB: support blocker for the two screw holes. Load with the base (or its test section) as one object; set it to Support Blocker.', F('base', (p) => [p[0], -p[1], b.max[2] - p[2]])) }); }
      if (S.bezel) { const c = bb(S.bezel); files.push({ name: 'domelab-port-bezel.stl', data: stl(S.bezel, 'DOMELAB port bezel (cosmetic plate in front of the USB-C socket). Flat on the bed. Shrink-scaled.', F('ring', (p) => [-p[1], p[2], c.max[0] - p[0]])) }); }
      if (S.clip) { const c = bb(S.clip); files.push({ name: 'domelab-usb-clip.stl', data: stl(S.clip, 'DOMELAB USB-C clip and port bezel. Bezel face down. Shrink-scaled.', F('ring', (p) => [-p[1], p[2], c.max[0] - p[0]])) }); }
      if (S.cup) { const c = bb(S.cup); files.push({ name: 'domelab-diffuser-pc.stl', data: stl(S.cup, 'DOMELAB PC diffuser. Plate down. Shrink-scaled.', F('cup', (p) => [p[0], -p[1], c.max[2] - p[2]])) }); }
      postMessage({ id, type: 'stl', files }, files.map((f) => f.data.buffer));
    }
  } catch (err) { postMessage({ id, type: 'error', msg: String((err && err.message) || err), stack: String(err && err.stack || '') }); }
};
postMessage({ type: 'hello' });
