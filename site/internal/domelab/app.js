// DOMELAB — the page: settings panel, 3D lamp, dome-curve editor, section, plan, checks and STL export.
// Geometry runs in worker.js (Manifold); three.js comes from GRIDLAB's lib so both tools stay on one copy.
import * as THREE from '../gridlab/lib/three.module.min.js';
import { OrbitControls } from '../gridlab/lib/OrbitControls.js';
import { DEFAULTS, DEFAULT_PTS, parseKicad, domeShape, superV } from './geom.js';
import { FAMILIES, GROUPS, COLORS } from './colours.js';

const $ = (s) => document.querySelector(s), D2R = Math.PI / 180;
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clone = (o) => JSON.parse(JSON.stringify(o));
const BOARD_KEYS = ['R', 'armW', 'armLen', 'pcbT', 'stR', 'stA', 'stH', 'stD', 'pegR', 'pegA', 'pegHole', 'holL', 'holW', 'holH', 'holX', 'holY', 'holRot', 'modX', 'modY', 'modRot', 'modL', 'modW', 'modH', 'usbA', 'usbX', 'usbMode', 'usbW', 'usbH', 'usbD', 'touchX0', 'rings', 'ledW', 'ledH', 'armTop', 'backTall', 'outline'];
const PAGE = { filament: { top: 'petg-basic/30106', ring: 'abs-gf/41101', base: 'abs-gf/41101', cup: 'pc-filament/60103' }, light: '#ff8a3d', bright: 0.8, found: null };
const KEY = 'domelab.v2';
let S;
try { S = Object.assign(clone(DEFAULTS), clone(PAGE), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = Object.assign(clone(DEFAULTS), clone(PAGE)); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const colour = (id) => COLORS.find((c) => c.f + '/' + c.code === id) || COLORS[0];
const toast = (t) => { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 2200); };

/* ---------------- panel ---------------- */
const row = ([k, l, u, st, h]) => `<div class="row"><label for="n_${k}">${l}${u ? ` <small>${u}</small>` : ''}</label><input type="number" id="n_${k}" step="${st}"${h ? ` title="${esc(h)}"` : ''}></div>`;
const SECTIONS = [
  ['Board', 'The v3 PCB from the status note until a .kicad_pcb is loaded.', [['R', 'Board radius', 'mm', 0.1], ['armW', 'Arm width', 'mm', 0.1], ['armLen', 'Arm past the circle', 'mm', 0.5], ['holL', '18650 holder length', 'mm', 0.1, 'Check against the MYOUNG drawing'], ['holW', 'Holder width', 'mm', 0.1], ['holH', 'Holder height', 'mm', 0.1], ['modX', 'ESP32 module centre x', 'mm', 0.5], ['touchX0', 'Touch electrode starts at x', 'mm', 0.5], ['armTop', 'Tallest part on the arm top', 'mm', 0.1], ['backTall', 'Tallest other back part', 'mm', 0.1]], 'board'],
  ['Disk and base', 'The arm hides inside the rim; the base is a half-dome under it.', [['diskR', 'Disk radius', 'mm', 0.5], ['diskT', 'Top disk at the rim', 'mm', 0.1], ['diskT2', 'Base disk', 'mm', 0.1], ['joint', 'Joint above the LED face', 'mm', 0.1], ['bowlR', 'Bowl radius', 'mm', 0.5], ['flat', 'Flat spot Ø', 'mm', 0.5], ['round', 'Bowl roundness', '', 0.05, '2 is a half-round; higher is boxier'], ['blend2', 'Bowl blend into the disk', 'mm', 0.5], ['depthExtra', 'Space under the holder', 'mm', 0.5]],
    'disk', [['band', 'Straight band under the disk', 'mm', 0.5], ['baseWall', 'Base wall', 'mm', 0.1], ['floor', 'Floor', 'mm', 0.1], ['bumpGrow', 'Bump spread', 'mm', 0.5], ['clr', 'Clearance round the arm', 'mm', 0.05], ['ledge', 'Ledge under the arm', 'mm', 0.1], ['fil', 'Fillet where the arm meets the circle', 'mm', 0.5], ['winLap', 'Rim over the touch edge', 'mm', 0.1], ['skin', 'Skin over the touch (skin option)', 'mm', 0.1]]],
  ['Centre ring', 'Holds the board on a ledge and the diffuser in its bore; the top twists onto its lugs; it snaps into the base.', [['ledgeW', 'Ledge under the board', 'mm', 0.1], ['ledgeT', 'Ledge thickness', 'mm', 0.1], ['boardCl', 'Bore clearance to the board', 'mm', 0.05], ['lockW', 'Ring wall', 'mm', 0.1], ['twist', 'Top twist to lock', '°', 1], ['lugW', 'Top lug width', '°', 1], ['ringDrop', 'Depth below the joint', 'mm', 0.5]],
    'ring', [['lockH', 'Height above the joint', 'mm', 0.1], ['lockC', 'Fit clearance', 'mm', 0.05], ['lockB', 'Bead size', 'mm', 0.05]]],
  ['PC diffuser', 'Twists into the centre ring and clamps the board; nothing screws into the PC.', [['cupGap', 'LED to plate gap', 'mm', 0.5], ['cupT', 'Plate', 'mm', 0.1], ['cupWall', 'Wall', 'mm', 0.1], ['bayTwist', 'Twist to lock', '°', 1], ['clamp', 'Clamp travel', 'mm', 0.05, 'How far the ramp pulls the foot down onto the board']],
    'cup', [['bayH', 'Lug depth', 'mm', 0.05], ['bayLugW', 'Lug width', '°', 1], ['cupCl', 'Clearance in the bore', 'mm', 0.05]]],
  ['USB-C', '', [['usbX', 'Position along the arm', 'mm', 0.5], ['usbA', 'Angle (circle-edge option)', '°', 1], ['plugW', 'Plug notch width', 'mm', 0.5], ['plugH', 'Plug notch height', 'mm', 0.5]], 'usb'],
];
function panelHTML() {
  let h = `<h2>Lamp shell</h2><p class="blurb">Dome, disk, centre ring, half-dome base and a PC diffuser, built round the lamp PCB. Every change is checked against the board and for printing without supports.</p>`;
  h += `<h3>Filament</h3><div id="fils"></div>`;
  SECTIONS.forEach(([t, b, rows, id, more]) => {
    h += `<h3>${t}</h3>${b ? `<p class="blurb">${b}</p>` : ''}`;
    if (id === 'board') h += `<label class="drop" id="drop">Drop <b>lamp.kicad_pcb</b> here, or click to choose it</label><p class="found" id="found"></p>`;
    if (id === 'usb') h += `<div class="row full"><select id="usbMode" class="field"><option value="arm">On the arm's bottom edge, near the circle (as on the PCB)</option><option value="tip">At the arm tip, at the rim edge</option><option value="edge">On the circle edge</option></select></div>`;
    if (id === 'cup') h += `<div class="row"><label for="cup">Include the diffuser</label><input type="checkbox" id="cup"></div>`;
    h += rows.map(row).join('');
    if (id === 'disk') h += `<div class="row full"><select id="win" class="field"><option value="open">Touch: open window over the bare electrode</option><option value="skin">Touch: thin skin of plastic over it</option></select></div>`;
    if (more) h += `<details class="more"><summary>More</summary>${more.map(row).join('')}</details>`;
    if (id === 'board') h += `<div class="actions"><button class="btn small ghost" id="bDefBoard" type="button">Back to the v3 status-note board</button></div>`;
  });
  h += `<h3>Preview light</h3><div class="row"><label for="lightCol">LED colour</label><input type="color" id="lightCol" style="justify-self:end"></div><div class="row"><label for="n_bright">Brightness</label><input type="number" id="n_bright" min="0" max="1" step="0.05"></div>`;
  h += `<div class="actions"><button class="btn small ghost" id="bReset" type="button">Reset the shell</button></div>`;
  return h;
}
$('#panel').innerHTML = panelHTML();
const PARTS = [['top', 'Top', 'Dome and disk', 'printed'], ['ring', 'Centre ring', 'Holds the board and the diffuser', 'printed'], ['base', 'Base', 'Half-dome bowl', 'printed'], ['cup', 'Diffuser', 'Stays PC', 'pc']];
function filsHTML() {
  return PARTS.map(([k, n, sub, grp]) => {
    const c = colour(S.filament[k]), fams = GROUPS[grp];
    return `<div class="fil" data-part="${k}"><div class="fh"><span class="sw" style="background:${c.hex}"></span><b>${n}</b><span class="nm">${esc(FAMILIES[c.f].name)} · ${esc(c.name)}${c.est ? ' (swatch approx.)' : ''}</span></div>
      <select aria-label="${n} filament">${fams.map((f) => `<option value="${f}"${f === c.f ? ' selected' : ''}>Bambu ${esc(FAMILIES[f].name)}</option>`).join('')}</select>
      <div class="swatches">${COLORS.filter((x) => x.f === c.f).map((x) => `<button type="button" title="${esc(x.name)} · ${x.code}${x.tr ? ' · translucent' : ''}" class="${x.tr ? 'tr' : ''}${x.est ? ' est' : ''}" style="background-color:${x.hex}" data-id="${x.f}/${x.code}" aria-pressed="${x.f + '/' + x.code === S.filament[k]}"></button>`).join('')}</div></div>`;
  }).join('') + `<p class="hover">ABS-GF, ABS and PETG from the Isles Institute fab manager's Bambu catalogue; the diffuser stays PC. Dotted swatches are approximate (no hex in the catalogue).</p>`;
}
function drawFils() { $('#fils').innerHTML = filsHTML(); }
$('#panel').addEventListener('change', (e) => {
  const t = e.target, fil = t.closest('.fil');
  if (fil && t.tagName === 'SELECT') { const k = fil.dataset.part, first = COLORS.find((c) => c.f === t.value); S.filament[k] = first.f + '/' + first.code; drawFils(); applyLook(); save(); return; }
  if (t.id && t.id.startsWith('n_')) { const k = t.id.slice(2), v = parseFloat(t.value); if (!isFinite(v)) return; S[k] = v; if (k === 'bright') { applyLook(); save(); return; } changed(); }
  if (t.id === 'usbMode') { S.usbMode = t.value; changed(); }
  if (t.id === 'win') { S.win = t.value; changed(); }
  if (t.id === 'cup') { S.cup = t.checked; changed(); }
});
$('#panel').addEventListener('click', (e) => {
  const b = e.target.closest('.swatches button'); if (b) { S.filament[b.closest('.fil').dataset.part] = b.dataset.id; drawFils(); applyLook(); save(); drawSec(); drawPlan(); tableAndStats(); }
});
$('#panel').addEventListener('input', (e) => { if (e.target.id === 'lightCol') { S.light = e.target.value; applyLook(); save(); } });
$('#stage').addEventListener('change', (e) => { const t = e.target; if (t.id && t.id.startsWith('c_')) { const v = parseFloat(t.value); if (isFinite(v)) { S[t.id.slice(2)] = v; drawCurve(); changed(); } } });
function sync() {
  document.querySelectorAll('[id^=n_],[id^=c_]').forEach((n) => { const k = n.id.slice(2); if (S[k] != null && typeof S[k] !== 'object') n.value = +(+S[k]).toFixed(3); });
  $('#usbMode').value = S.usbMode; $('#win').value = S.win; $('#cup').checked = !!S.cup; $('#lightCol').value = S.light;
  $('#found').innerHTML = S.found ? `Loaded <b>${esc(S.found.file)}</b>: ${S.found.list.map(esc).join(', ') || 'outline only'}.${S.found.miss.length ? ' Still assumed: ' + S.found.miss.map(esc).join(', ') + '.' : ''}` : 'The holder size, ESP32 position and USB-C position are assumed until the board file is loaded.';
  $('#boardText').textContent = 'Board · ' + (S.found ? S.found.file : 'v3 status note');
  $('#cvSuper').setAttribute('aria-pressed', S.domeMode !== 'curve'); $('#cvFree').setAttribute('aria-pressed', S.domeMode === 'curve');
  drawFils();
}
$('#bReset').onclick = () => { const b = {}; BOARD_KEYS.forEach((k) => (b[k] = S[k])); const f = S.filament, fd = S.found; S = Object.assign(clone(DEFAULTS), clone(PAGE), b, { filament: f, found: fd }); sync(); changed(); };
$('#bDefBoard').onclick = () => { BOARD_KEYS.forEach((k) => (S[k] = clone(DEFAULTS[k]))); S.found = null; sync(); changed(); };

/* ---------------- KiCad board import ---------------- */
const drop = $('#drop');
drop.onclick = () => $('#pcbFile').click(); $('#boardChip').onclick = () => $('#pcbFile').click();
['dragenter', 'dragover'].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.add('hot'); }));
['dragleave', 'drop'].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.remove('hot'); }));
drop.addEventListener('drop', (e) => { const f = e.dataTransfer.files[0]; if (f) loadPcb(f); });
$('#pcbFile').onchange = (e) => { const f = e.target.files[0]; if (f) loadPcb(f); e.target.value = ''; };
async function loadPcb(f) {
  try {
    const r = parseKicad(await f.text());
    BOARD_KEYS.forEach((k) => (S[k] = clone(DEFAULTS[k])));
    ['outline', 'R', 'armLen', 'armW', 'rings', 'stR', 'stA', 'pegR', 'pegA', 'pegHole', 'usbA', 'usbX', 'usbMode', 'holX', 'holY', 'holRot', 'modX', 'modY', 'modRot'].forEach((k) => { if (r[k] != null) S[k] = r[k]; });
    const want = { '18650 holder': 'holder', 'ESP32': 'ESP32', 'USB-C': 'USB-C', 'LEDs': 'LEDs' };
    S.found = { file: f.name, list: r.found, miss: Object.keys(want).filter((w) => !r.found.some((x) => x.includes(w))).map((m) => want[m]) };
    sync(); changed(); toast('Board loaded');
  } catch (err) { $('#found').textContent = 'Could not read that file: ' + err.message; }
}

/* ---------------- worker ---------------- */
let W = null, wid = 0, inflight = 0, queued = false, R = null, pend = 0;
const wait = {}, busy = $('#busy');
function plain() { const P = {}; Object.keys(DEFAULTS).forEach((k) => (P[k] = S[k])); return P; }
function startWorker() {
  W = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' });
  W.onmessage = (e) => {
    const m = e.data; if (m.type === 'hello') return;
    if (wait[m.id]) { wait[m.id](m); delete wait[m.id]; return; }
    inflight = 0; busy.classList.remove('on');
    if (m.type === 'error') { busy.textContent = 'Build failed: ' + m.msg; console.error(m.stack); return; }
    R = m; busy.textContent = `Built in ${(m.tm.checks / 1000).toFixed(1)} s`; show();
    if (queued) { queued = false; build(); }
  };
  W.onerror = (e) => { busy.textContent = 'The geometry engine did not start: ' + (e.message || 'blocked'); };
}
function build() { if (!W) return; if (inflight) { queued = true; return; } inflight = 1; busy.classList.add('on'); busy.textContent = 'Building…'; W.postMessage({ id: ++wid, type: 'build', P: plain() }); }
function changed() { save(); clearTimeout(pend); pend = setTimeout(build, 200); }

/* ---------------- 3D ---------------- */
const viewer = $('#viewer'), cv = $('#gl');
let ren = null, scene, cam, ctr, glow, M3 = {}, G3 = {}, cut = false, expl = 0, explT = 0, lit = true, framed = false;
const clipP = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
try {
  ren = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); ren.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); ren.localClippingEnabled = true;
  scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(30, 1, 1, 5000);
  ctr = new OrbitControls(cam, cv); ctr.enableDamping = true; ctr.dampingFactor = 0.08;
  scene.add(new THREE.HemisphereLight(0xffffff, 0x9a9a94, 1.7));
  const dl = new THREE.DirectionalLight(0xffffff, 2.0); dl.position.set(120, 260, 160); scene.add(dl);
  glow = new THREE.PointLight(0xff8a3d, 0, 0, 0); scene.add(glow);
  const mk = (o) => new THREE.MeshStandardMaterial(Object.assign({ side: THREE.DoubleSide, roughness: 0.75 }, o));
  M3 = { top: mk({}), ring: mk({}), base: mk({}), cup: mk({ roughness: 0.4 }), pcb: mk({ color: 0x1c3a33, roughness: 0.6 }), hol: mk({ color: 0x6b6f74, metalness: 0.3 }), mod: mk({ color: 0x9aa4ae, metalness: 0.6, roughness: 0.4 }), usb: mk({ color: 0xc0c4c8, metalness: 0.8, roughness: 0.3 }), led: new THREE.MeshBasicMaterial({ color: 0xffffff }) };
  ['top', 'cup', 'ring', 'base', 'board'].forEach((k) => { G3[k] = new THREE.Group(); scene.add(G3[k]); });
  new ResizeObserver(() => { const w = viewer.clientWidth, h = viewer.clientHeight; ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }).observe(viewer);
  let last = performance.now();
  const loop = (now) => { const dt = Math.min(0.1, (now - last) / 1000); last = now; expl += (explT - expl) * Math.min(1, dt * 6); if (Math.abs(explT - expl) > 1e-3) placeParts(); ctr.update(); ren.render(scene, cam); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
} catch (e) { ren = null; viewer.insertAdjacentHTML('beforeend', '<p class="empty" style="position:absolute;inset:0;display:grid;place-items:center">The 3D view needs WebGL. The drawings, checks and downloads still work.</p>'); }
const geo = (m) => { const p = m.pos, np = m.np || 3, I = m.idx, o = new Float32Array(I.length * 3); for (let i = 0; i < I.length; i++) { const v = I[i] * np; o[3 * i] = p[v]; o[3 * i + 1] = p[v + 2]; o[3 * i + 2] = -p[v + 1]; } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(o, 3)); g.computeVertexNormals(); return g; };
const clear = (g) => { while (g.children.length) { const c = g.children.pop(); c.geometry && c.geometry.dispose(); } };
function applyLook() {
  if (!ren) return;
  const L = new THREE.Color(S.light), b = lit ? S.bright : 0;
  for (const k of ['top', 'ring', 'base', 'cup']) {
    const c = colour(S.filament[k]), m = M3[k]; m.color.set(c.hex);
    const shell = k === 'top' || k === 'cup', tr = c.tr || k === 'cup';
    m.transparent = shell; m.opacity = shell ? (tr ? 0.5 : 0.86) : 1; m.depthWrite = true; m.side = shell ? THREE.FrontSide : THREE.DoubleSide;
    const lum = m.color.r * 0.3 + m.color.g * 0.59 + m.color.b * 0.11;
    m.emissive.copy(shell ? L : new THREE.Color(0)); m.emissiveIntensity = shell ? b * (tr ? 0.55 : 0.6 * lum) : 0; m.needsUpdate = true;
  }
  glow.color.copy(L); glow.intensity = 3 * b;
  M3.led.color.copy(lit ? L.clone().lerp(new THREE.Color(1, 1, 1), 0.35) : new THREE.Color(0.35, 0.35, 0.33));
  document.querySelectorAll('[data-view]').forEach(() => {});
}
function setCut() { Object.values(M3).forEach((m) => { m.clippingPlanes = cut ? [clipP] : []; m.needsUpdate = true; }); }
function placeParts() { const e = expl; G3.top.position.y = e * 46; G3.cup.position.y = e * 22; G3.ring.position.y = -e * 8; G3.base.position.y = -e * 36; }
function show3() {
  if (!ren) return;
  Object.values(G3).forEach(clear);
  const add = (k, mat, g, order) => { if (R.msh[k]) { const me = new THREE.Mesh(geo(R.msh[k]), M3[mat]); me.renderOrder = order || 0; g.add(me); } };
  add('top', 'top', G3.top, 3); add('cup', 'cup', G3.cup, 2); add('ring', 'ring', G3.ring); add('base', 'base', G3.base);
  ['pcb', 'hol', 'mod', 'usb'].forEach((k) => add(k, k, G3.board));
  const L = R.leds, im = new THREE.InstancedMesh(new THREE.BoxGeometry(S.ledW, S.ledH, S.ledW), M3.led, Math.max(1, L.length)); im.count = L.length;
  const o = new THREE.Object3D(); L.forEach((l, i) => { o.position.set(l.x, S.ledH / 2, -l.y); o.rotation.set(0, l.a * D2R, 0); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); G3.board.add(im);
  glow.position.set(0, R.cupZ ? R.cupZ.zp : 8, 0);
  applyLook(); setCut(); placeParts(); if (!framed) { frame('34'); framed = true; }
}
function frame(kind) {
  if (!ren || !R) return; const n = R.num.size, span = Math.max(n[0], n[1], n[2]) * 1.05, cy = (R.apex - R.depth) / 2;
  ctr.target.set(0, cy, 0); const d = span / (2 * Math.tan(15 * D2R));
  const v = kind === 'top' ? [0.0001, 1, 0] : kind === 'side' ? [0, 0.05, 1] : [0.55, 0.5, 0.85], l = Math.hypot(...v);
  cam.position.set(v[0] / l * d, cy + v[1] / l * d, v[2] / l * d); ctr.update();
  document.querySelectorAll('[data-view]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.view === kind));
}
document.querySelectorAll('[data-view]').forEach((b) => (b.onclick = () => frame(b.dataset.view)));
$('#bCut').onclick = (e) => { cut = !cut; e.currentTarget.setAttribute('aria-pressed', cut); setCut(); };
$('#bExp').onclick = (e) => { explT = explT ? 0 : 1; e.currentTarget.setAttribute('aria-pressed', !!explT); };
$('#bLit').onclick = (e) => { lit = !lit; e.currentTarget.setAttribute('aria-pressed', lit); e.currentTarget.textContent = lit ? 'Light on' : 'Light off'; applyLook(); };

/* ---------------- dome curve editor ---------------- */
const curveSvg = $('#curve'); let drag = -1, CV = null;
function pts() { return (S.domeMode === 'curve' && S.domePts && S.domePts.length ? S.domePts : DEFAULT_PTS.map(([u]) => [u, superV(S, u)])).map((p) => p.slice()); }
function drawCurve() {
  const W = curveSvg.clientWidth, H = curveSvg.clientHeight; if (!W) return;
  const J = S.joint, sk = Math.max(S.domeSk, S.diskT), top = J + sk + S.domeH, rMax = Math.min(S.diskR, S.domeR + S.blend + 18);
  const m = 26, sc = Math.min((W - 2 * m) / rMax, (H - 2 * m) / (top + 4)), X = (r) => m + r * sc, Y = (z) => H - m - z * sc; CV = { X, Y, sc, m, H, J, sk };
  let h = `<line x1="${X(0)}" x2="${X(rMax)}" y1="${Y(0)}" y2="${Y(0)}" stroke="var(--rule-strong)"/><line x1="${X(0)}" x2="${X(0)}" y1="${Y(0)}" y2="${Y(top + 2)}" stroke="var(--rule)" stroke-dasharray="3 4"/>`;
  if (R && R.sec) {
    const fills = { top: colour(S.filament.top).hex, cup: colour(S.filament.cup).hex, ring: colour(S.filament.ring).hex, pcb: '#1c3a33' };
    ['pcb', 'ring', 'cup', 'top'].forEach((k) => (R.sec[k] ? R.sec[k].arm : []).forEach((p) => { if (p.every(([x]) => x < 0)) return; h += `<path d="M${p.map(([x, z]) => X(Math.max(-1, x)).toFixed(1) + ',' + Y(z).toFixed(1)).join('L')}Z" fill="${fills[k]}" fill-opacity="${k === 'top' ? 0.35 : 0.5}" stroke="${k === 'top' ? 'var(--ink)' : 'none'}" stroke-width=".6"/>`; }));
  }
  const f = domeShape(S); let d = ''; for (let i = 0; i <= 80; i++) { const u = i / 80; d += (i ? 'L' : 'M') + X(u * S.domeR).toFixed(1) + ',' + Y(J + sk + S.domeH * f(u)).toFixed(1); }
  h += `<path d="${d}L${X(S.domeR)},${Y(J + sk)}L${X(S.domeR)},${Y(J)}" fill="none" stroke="var(--signal)" stroke-width="1.4" stroke-dasharray="5 4"/>`;
  pts().forEach(([u, v], i) => { const free = S.domeMode === 'curve'; h += `<circle class="h" data-i="${i}" cx="${X(u * S.domeR)}" cy="${Y(J + sk + S.domeH * v)}" r="7" fill="${free ? 'var(--signal)' : 'var(--paper)'}" stroke="var(--signal)" stroke-width="1.5"/>`; });
  h += `<text x="${X(0) + 6}" y="${Y(top) - 8}">${top.toFixed(1)} mm above the LED face</text><text x="${X(rMax) - 4}" y="${Y(0) + 16}" text-anchor="end">r ${rMax.toFixed(0)} mm</text>`;
  curveSvg.innerHTML = h;
  // print note: how wide the crown is flatter than 35 deg (closes over as top skin when printed rim-down)
  let flat = 0; for (let i = 1; i <= 200; i++) { const u0 = (i - 1) / 200, u1 = i / 200, dz = S.domeH * (f(u0) - f(u1)), dr = S.domeR / 200; if (Math.atan2(dz, dr) / D2R < 35) flat = u1 * S.domeR * 2; else break; }
  $('#curveNote').textContent = (S.domeMode === 'curve' ? 'Free curve: drag the points. ' : 'Superellipse: drag a point to start a free curve. ') + (flat > 1 ? `Printed rim-down, the crown's middle Ø${flat.toFixed(0)} mm is flatter than 35°; it closes over as top skin, with no supports.` : 'No part of the crown is flatter than 35°.');
}
curveSvg.addEventListener('pointerdown', (e) => { const c = e.target.closest('.h'); if (!c) return; if (S.domeMode !== 'curve') { S.domePts = pts(); S.domeMode = 'curve'; sync(); } drag = +c.dataset.i; curveSvg.setPointerCapture(e.pointerId); });
curveSvg.addEventListener('pointermove', (e) => {
  if (drag < 0 || !CV) return; const b = curveSvg.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top;
  const P = S.domePts, lo = drag ? P[drag - 1][0] + 0.03 : 0.04, hi = drag < P.length - 1 ? P[drag + 1][0] - 0.03 : 0.985;
  const u = Math.min(hi, Math.max(lo, (x - CV.m) / CV.sc / S.domeR)), v = Math.min(1, Math.max(0, ((CV.H - CV.m - y) / CV.sc - CV.J - CV.sk) / S.domeH));
  P[drag] = [+u.toFixed(3), +v.toFixed(3)]; drawCurve();
});
const endDrag = () => { if (drag >= 0) { drag = -1; changed(); } };
curveSvg.addEventListener('pointerup', endDrag); curveSvg.addEventListener('pointercancel', endDrag);
$('#cvSuper').onclick = () => { S.domeMode = 'super'; sync(); drawCurve(); changed(); };
$('#cvFree').onclick = () => { if (S.domeMode !== 'curve') { S.domePts = S.domePts && S.domePts.length ? S.domePts : pts(); S.domeMode = 'curve'; } sync(); drawCurve(); changed(); };
$('#cvReset').onclick = () => { S.domePts = DEFAULT_PTS.map(([u]) => [u, +superV(S, u).toFixed(3)]); S.domeMode = 'curve'; sync(); drawCurve(); changed(); };

/* ---------------- section and plan ---------------- */
const SECOL = () => ({ top: [colour(S.filament.top).hex, 0.4, 'Top'], ring: [colour(S.filament.ring).hex, 0.75, 'Centre ring'], cup: [colour(S.filament.cup).hex, 0.45, 'PC diffuser'], base: [colour(S.filament.base).hex, 0.7, 'Base'], pcb: ['#1c3a33', 0.9, 'Board'], hol: ['#b27a70', 0.3, '18650 holder'], mod: ['#6a8fb8', 0.35, 'ESP32'], usb: ['#c8a93a', 0.6, 'USB-C'] });
let secMode = 'arm';
$('#sArm').onclick = () => { secMode = 'arm'; $('#sArm').setAttribute('aria-pressed', true); $('#sUsb').setAttribute('aria-pressed', false); drawSec(); };
$('#sUsb').onclick = () => { secMode = 'usb'; $('#sUsb').setAttribute('aria-pressed', true); $('#sArm').setAttribute('aria-pressed', false); drawSec(); };
function drawSec() {
  const s = $('#sec'), W = s.clientWidth, H = s.clientHeight; if (!W || !R) return; const C = SECOL();
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; const polys = [];
  Object.keys(C).forEach((k) => { const v = R.sec[k]; if (!v) return; v[secMode].forEach((p) => { p.forEach(([x, z]) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }); polys.push([k, p]); }); });
  const m = 14, sc = Math.min((W - 2 * m) / (x1 - x0), (H - 2 * m - 12) / (z1 - z0)), ox = (W - (x1 - x0) * sc) / 2 - x0 * sc, oy = m + z1 * sc, X = (x) => ox + x * sc, Y = (z) => oy - z * sc;
  let h = `<line x1="${X(x0)}" x2="${X(x1)}" y1="${Y(R.J)}" y2="${Y(R.J)}" stroke="var(--signal)" stroke-opacity=".45" stroke-dasharray="4 4"/>`;
  ['base', 'hol', 'mod', 'usb', 'pcb', 'ring', 'cup', 'top'].forEach((k) => polys.filter((p) => p[0] === k).forEach(([, q]) => { h += `<path d="M${q.map(([x, z]) => X(x).toFixed(1) + ',' + Y(z).toFixed(1)).join('L')}Z" fill="${C[k][0]}" fill-opacity="${C[k][1]}" stroke="${k === 'top' || k === 'cup' ? 'var(--ink)' : 'none'}" stroke-width=".5"${k === 'hol' || k === 'mod' ? ' stroke-dasharray="3 3"' : ''}/>`; }));
  h += `<line x1="${W - 14 - 20 * sc}" x2="${W - 14}" y1="${H - 8}" y2="${H - 8}" stroke="var(--ink)"/><text x="${W - 18 - 20 * sc}" y="${H - 4}" text-anchor="end">20 mm</text>`;
  s.innerHTML = h;
  $('#secCap').textContent = secMode === 'arm' ? 'Along the arm: dome and diffuser over the LEDs, the centre ring at the joint, the holder in the half-dome base, the arm inside the rim with the ESP32 under it and the touch window over its tip.' : S.usbMode === 'arm' ? `Across the arm through the USB-C at x ${S.usbX}: the receptacle under the arm's edge, facing sideways into the rim.` : 'Through the USB-C.';
}
function drawPlan() {
  const s = $('#plan'), W = s.clientWidth, H = s.clientHeight; if (!W || !R) return;
  const sh = R.cs.shell; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; sh.flat().forEach(([x, y]) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); });
  const m = 10, sc = Math.min((W - 2 * m) / (x1 - x0), (H - 2 * m) / (y1 - y0)), ox = (W - (x1 - x0) * sc) / 2 - x0 * sc, oy = (H - (y1 - y0) * sc) / 2 + y1 * sc, X = (x) => ox + x * sc, Y = (y) => oy - y * sc;
  const path = (P, a) => P.map((p) => `<path d="M${p.map(([x, y]) => X(x).toFixed(1) + ',' + Y(y).toFixed(1)).join('L')}Z" ${a}/>`).join('');
  const rect = (cx, cy, l, w, r, a) => { const c = Math.cos(r * D2R), sn = Math.sin(r * D2R); return path([[[-l / 2, -w / 2], [l / 2, -w / 2], [l / 2, w / 2], [-l / 2, w / 2]].map(([u, v]) => [cx + u * c - v * sn, cy + u * sn + v * c])], a); };
  const circ = (r, a) => `<circle cx="${X(0)}" cy="${Y(0)}" r="${r * sc}" ${a}/>`;
  let h = path(sh, `fill="${colour(S.filament.top).hex}" fill-opacity=".25" stroke="var(--ink)" stroke-width=".6"`) + path(R.cs.bowl, 'fill="none" stroke="var(--muted)" stroke-dasharray="5 4"') + path(R.cs.board, 'fill="#1c3a33" stroke="#3f8a6f"');
  if (R.keepout || true) { const k = R.lock; h += circ((R.lock ? (R.lock.rL + S.R) / 2 : S.R - 1), `fill="none" stroke="#d6c27a" stroke-opacity=".6" stroke-width="${Math.max(1, S.ledgeW * sc)}"`); }
  h += path(R.cs.touch, 'fill="#c9a34a" fill-opacity=".9"');
  h += R.leds.map((l) => { const w = S.ledW * sc; return `<rect x="${X(l.x) - w / 2}" y="${Y(l.y) - w / 2}" width="${w}" height="${w}" rx="${0.5 * sc}" fill="${S.light}" fill-opacity=".85" transform="rotate(${-l.a} ${X(l.x)} ${Y(l.y)})"/>`; }).join('');
  h += rect(S.holX, S.holY, S.holL, S.holW, S.holRot, 'fill="none" stroke="#b27a70" stroke-dasharray="4 3"') + rect(S.modX, S.modY, S.modL, S.modW, S.modRot, 'fill="none" stroke="#6a8fb8" stroke-dasharray="4 3"');
  if (R.lock) { const L = R.lock; h += circ((L.ri + L.ro) / 2, `fill="none" stroke="${colour(S.filament.ring).hex}" stroke-opacity=".9" stroke-width="${Math.max(1.5, (L.ro - L.ri) * sc)}"`); (R.lug || []).forEach((t) => { h += `<line x1="${X(L.ro * Math.cos(t))}" y1="${Y(L.ro * Math.sin(t))}" x2="${X((L.ro + 2) * Math.cos(t))}" y2="${Y((L.ro + 2) * Math.sin(t))}" stroke="var(--ink)" stroke-width="3"/>`; }); }
  h += circ(S.domeR, 'fill="none" stroke="var(--ink)" stroke-width=".8"');
  { const u = R.usbPt, c = u.ud[0], sn = u.ud[1], r1 = Math.min(u.reach, 20) + 1, r0 = -S.usbD; h += rect(u.um[0] + c * (r0 + r1) / 2, u.um[1] + sn * (r0 + r1) / 2, r1 - r0, S.usbW, u.urot, `fill="#c8a93a" fill-opacity=".35" stroke="${u.reach < 15 ? '#c8a93a' : 'var(--warn)'}"`); }
  h += `<line x1="10" x2="${10 + 20 * sc}" y1="${H - 6}" y2="${H - 6}" stroke="var(--ink)"/><text x="${14 + 20 * sc}" y="${H - 2}">20 mm</text>`;
  s.innerHTML = h;
}
{ const ro = new ResizeObserver(() => { drawSec(); drawPlan(); drawCurve(); }); ro.observe($('.figs')); ro.observe(curveSvg); }

/* ---------------- numbers, checks, parts ---------------- */
const mass = (k) => { const v = R && R.num.vol[k === 'cup' ? 'cup' : k]; const c = colour(S.filament[k]); return v ? v * (FAMILIES[c.f].density || 1.2) / 1000 : 0; };
function tableAndStats() {
  if (!R) return; const n = R.num;
  $('#sizeLine').textContent = `Ø${n.size[0].toFixed(0)} × ${n.size[2].toFixed(0)} mm`;
  const st = [['Disk', `Ø${n.size[0].toFixed(0)}`], ['Height', `${n.size[2].toFixed(1)} mm`], ['Rim', `${n.rim.toFixed(1)} mm`], ['LEDs', n.leds], ['Top', `${mass('top').toFixed(0)} g`], ['Ring', `${mass('ring').toFixed(0)} g`], ['Base', `${mass('base').toFixed(0)} g`], ['Diffuser', S.cup ? `${mass('cup').toFixed(0)} g` : '—'], ['USB-C mouth inside the rim', n.usbReach < 15 ? `${n.usbReach.toFixed(1)} mm` : 'buried', n.usbReach >= 15]];
  $('#stats').innerHTML = st.map(([k, v, bad]) => `<div><div class="k">${k}</div><div class="v${bad ? ' bad' : ''}">${v}</div></div>`).join('');
  $('#checks').innerHTML = R.checks.map((t) => `<div class="check warn"><span class="tag">Fix</span><span>${esc(t)}</span></div>`).join('') + R.warn.map((t) => `<div class="check warn"><span class="tag">Note</span><span>${esc(t)}</span></div>`).join('') + R.ok.map((t) => `<div class="check ok"><span class="tag">OK</span><span>${esc(t)}</span></div>`).join('');
  const fl = (k) => { const c = colour(S.filament[k]); return `Bambu ${esc(FAMILIES[c.f].name)} · ${esc(c.name)} <span class="mute">${c.code}</span>`; };
  const rows = [
    ['Top', fl('top'), `Dome (${S.domeWall} mm wall) blended into the disk. Prints rim down, no supports. Drop it over the ring's 3 lugs and turn ${S.twist}° until it clicks.`],
    ['Centre ring', fl('ring'), 'Prints flat side down. The board drops onto its ledge with the arm through its gap; the diffuser twists into its bore; its fingers snap into the base.'],
    ['Base', fl('base'), `Half-dome with a Ø${S.flat} flat spot. Prints upside down, joint face on the bed, no supports. Holds the arm in a pocket with a smooth bump under the ESP32.`],
    S.cup ? ['PC diffuser', fl('cup'), `Prints plate down. Lower it into the ring with its lugs in the channels and turn ${S.bayTwist}° clockwise: the ramp pulls its foot ${S.clamp} mm down onto the board's edge and holds the board. No screws.`] : null,
    ['Assembly', '', 'Board into the ring, diffuser twisted in (this locks the board), ring pressed into the base until it clicks, top on and twisted until it clicks over the touch window.'],
  ].filter(Boolean);
  $('#ptab').innerHTML = rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('');
}
function show() { show3(); drawSec(); drawPlan(); drawCurve(); tableAndStats(); $('#legend3').textContent = R.bay ? 'Diffuser twists in clockwise · top twists on clockwise' : ''; }

/* ---------------- export ---------------- */
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc = (u) => { let c = 0xffffffff; for (let i = 0; i < u.length; i++) c = CRC[(c ^ u[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
function zip(files) {
  const en = new TextEncoder(), parts = [], cen = []; let off = 0;
  files.forEach((f) => { const nm = en.encode(f.name), d = f.data, c = crc(d), h = new DataView(new ArrayBuffer(30));
    h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(12, 0x21, true); h.setUint32(14, c, true); h.setUint32(18, d.length, true); h.setUint32(22, d.length, true); h.setUint16(26, nm.length, true); parts.push(new Uint8Array(h.buffer), nm, d);
    const C2 = new DataView(new ArrayBuffer(46)); C2.setUint32(0, 0x02014b50, true); C2.setUint16(4, 20, true); C2.setUint16(6, 20, true); C2.setUint16(14, 0x21, true); C2.setUint32(16, c, true); C2.setUint32(20, d.length, true); C2.setUint32(24, d.length, true); C2.setUint16(28, nm.length, true); C2.setUint32(42, off, true); cen.push(new Uint8Array(C2.buffer), nm); off += 30 + nm.length + d.length; });
  const cs = cen.reduce((s, u) => s + u.length, 0), E = new DataView(new ArrayBuffer(22)); E.setUint32(0, 0x06054b50, true); E.setUint16(8, files.length, true); E.setUint16(10, files.length, true); E.setUint32(12, cs, true); E.setUint32(16, off, true);
  return new Blob([...parts, ...cen, new Uint8Array(E.buffer)], { type: 'application/zip' });
}
function readme() {
  const fl = (k) => { const c = colour(S.filament[k]); return `Bambu ${FAMILIES[c.f].name} ${c.name} (${c.code})`; };
  return [`DOMELAB lamp shell — ${new Date().toLocaleDateString('en-GB')}`, '', `domelab-top.stl            ${fl('top')}. Rim down, no supports.`, `domelab-centre-ring.stl    ${fl('ring')}. Flat side down.`, `domelab-base.stl           ${fl('base')}. Already upside down: joint face on the bed.`, S.cup ? `domelab-diffuser-pc.stl    ${fl('cup')}. Plate down.` : '', '',
    'Assembly: board into the ring (arm through the gap) → diffuser in, turn clockwise until it stops (clamps the board) → ring into the base until the fingers click → top on, turn clockwise until it clicks.', '',
    ...(R ? R.checks.map((t) => 'FIX  ' + t).concat(R.warn.map((t) => 'NOTE ' + t)) : [])].filter((l) => l !== null).join('\n');
}
$('#bZip').onclick = async () => {
  if (!W) return; const msg = $('#msg'); msg.textContent = 'Building the STLs at full resolution…'; const id = ++wid;
  const m = await new Promise((res) => { wait[id] = res; W.postMessage({ id, type: 'stl', P: plain() }); });
  if (m.type !== 'stl') { msg.textContent = 'Export failed: ' + m.msg; return; }
  const en = new TextEncoder(), z = zip([...m.files, { name: 'domelab-settings.json', data: en.encode(JSON.stringify(S, null, 1)) }, { name: 'README.txt', data: en.encode(readme()) }]);
  const a = document.createElement('a'); a.href = URL.createObjectURL(z); a.download = 'domelab-lamp-shell.zip'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  msg.textContent = 'Saved.';
};
$('#bJson').onclick = async () => { try { await navigator.clipboard.writeText(JSON.stringify(S, null, 1)); toast('Settings copied'); } catch (e) { toast('Copy was blocked'); } };
$('#bLoad').onclick = () => $('#setFile').click();
$('#setFile').onchange = async (e) => { const f = e.target.files[0]; if (!f) return; try { const o = JSON.parse(await f.text()); S = Object.assign(clone(DEFAULTS), clone(PAGE), o); sync(); changed(); toast('Settings loaded'); } catch (err) { toast('Not a DOMELAB settings file'); } e.target.value = ''; };

sync(); drawCurve(); startWorker(); build();
