// DOMELAB — the page: settings panel, 3D lamp, dome-curve editor, section, plan, checks and STL export.
// Geometry runs in worker.js (Manifold); three.js comes from GRIDLAB's lib so both tools stay on one copy.
import * as THREE from '../gridlab/lib/three.module.min.js';
import { OrbitControls } from '../gridlab/lib/OrbitControls.js';
import { DEFAULTS, DEFAULT_PTS, parseKicad, domeShape, superV } from './geom.js';
import { FAMILIES, GROUPS, COLORS } from './colours.js';

const $ = (s) => document.querySelector(s), D2R = Math.PI / 180;
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clone = (o) => JSON.parse(JSON.stringify(o));
const BOARD_KEYS = ['R', 'armW', 'armLen', 'pcbT', 'stR', 'stA', 'stH', 'stD', 'pegR', 'pegA', 'pegHole', 'holL', 'holW', 'holH', 'holX', 'holY', 'holRot', 'modX', 'modY', 'modRot', 'modL', 'modW', 'modH', 'usbA', 'usbX', 'usbMode', 'usbW', 'usbH', 'usbD', 'touchX0', 'rings', 'ledW', 'ledH', 'armTop', 'backTall', 'outline', 'notch', 'antL', 'back', 'pockets', 'sub', 'joint'];
const PAGE = { latchRev: 2, boardRev: 9, filament: { top: 'abs-gf/41100', ring: 'petg-translucent/32101', disc: 'abs-gf/41100', base: 'abs-gf/41101', cup: 'pc-filament/60103' }, light: '#ff8a3d', bright: 0.8, found: null, tolAuto: true,
  print: { top: { n: 0.4, lw: 0.42, h: 0.1, shrink: null }, disc: { n: 0.4, lw: 0.42, h: 0.12, shrink: null }, base: { n: 0.8, lw: 0.82, h: 0.24, shrink: null }, cup: { n: 0.8, lw: 1.0, h: 0.24, shrink: null }, ring: { n: 0.4, lw: 0.42, h: 0.16, shrink: null } } };
// Typical values (snap-fit guides and filament data sheets); print a test ring to confirm. shrink: XY %, Z about half.
// strain: % a snap can stretch once; rep: % it can stretch over and over (opened often).
const MAT = { 'abs-gf': { name: 'ABS-GF', shrink: 0.35, strain: 1.0, rep: 0.6 }, 'abs-filament': { name: 'ABS', shrink: 0.6, strain: 2.5, rep: 1.5 },
  'petg-basic': { name: 'PETG', shrink: 0.3, strain: 4, rep: 2.5 }, 'petg-matte': { name: 'PETG', shrink: 0.3, strain: 4, rep: 2.5 }, 'petg-translucent': { name: 'PETG', shrink: 0.3, strain: 4, rep: 2.5 },
  'petg-hf': { name: 'PETG HF', shrink: 0.3, strain: 4, rep: 2.5 }, 'petg-cf': { name: 'PETG-CF', shrink: 0.2, strain: 2, rep: 1.2 }, 'pc-filament': { name: 'PC', shrink: 0.5, strain: 4, rep: 2.5 }, 'pc-fr': { name: 'PC FR', shrink: 0.5, strain: 3.5, rep: 2 } };
const matOf = (k) => MAT[colour(S.filament[k]).f] || MAT['petg-basic'];
const shrinkOf = (k) => (S.print[k].shrink != null && S.print[k].shrink !== '' ? +S.print[k].shrink : matOf(k).shrink);
// a wall of n lines on a slicer: first line lw, each further line adds lw minus the overlap of round-ended lines
const wallOf = (t, p) => { const sp = p.lw - p.h * (1 - Math.PI / 4), n = Math.max(1, Math.round(1 + (t - p.lw) / sp)); return { n, t: +(p.lw + (n - 1) * sp).toFixed(3) }; };
const layersOf = (t, p) => { const n = Math.max(1, Math.round(t / p.h)); return { n, t: +(n * p.h).toFixed(3) }; };
const sig = (k) => 0.04 + 0.12 * S.print[k].n + 0.3 * shrinkOf(k) / 100 * 52; // radial accuracy, mm, after shrink compensation
const KEY = 'domelab.v11';
let S;
try {
  // Saved settings are brought forward one version at a time, whichever version they were saved by, so a browser that last
  // opened DOMELAB several versions ago gets every step (13 Dec: a v8 save skipped the later steps, had no print settings for
  // the latch disc, and the page stopped while drawing its panel).
  const read = (k) => JSON.parse(localStorage.getItem(k) || 'null'), drop = (ks) => ks.forEach((k) => delete st[k]);
  let st = read(KEY), from = 11;
  if (!st) { st = read('domelab.v10'); from = 10; }
  if (!st) { st = read('domelab.v9'); from = 9; }
  if (!st) { st = read('domelab.v8') || read('domelab.v7') || read('domelab.v6') || read('domelab.v5') || read('domelab.v4') || read('domelab.v3'); from = 8; }
  if (!st || typeof st !== 'object' || Array.isArray(st)) { st = {}; from = 11; }
  // from v3–v8: keep the dome curve, colours and print settings; take the v8 board, the bigger lamp and the sealed top
  if (from <= 8) drop(BOARD_KEYS.concat(['bowlR', 'depthExtra', 'found', 'domeR', 'domeH', 'domeSk', 'blend', 'rise', 'diskR', 'diskT2', 'win', 'skin', 'touchPost', 'postCl', 'bed', 'chinR', 'flat', 'ballastFill', 'filament']));
  // from v9: keep everything, but take the one-wall top (rim to crown) and move the top to the 0.4 mm nozzle (10 Dec test prints)
  if (from <= 9) { drop(['domeWall', 'shell', 'floorT', 'gapMin', 'crownSupA']); if (st.print) delete st.print.top; }
  // from v10: keep everything, but take the latch disc (round 4, 12 Dec): the top locks onto a disc that hooks into the base near the rim
  if (from <= 10) { drop(Object.keys(st).filter((k) => /^latch|^disc|^hook|^tab|^flange|^lug|^vlh|^[zr]Tol$|^snapB$|^ovhA$/.test(k))); if (st.print) delete st.print.top; }
  // round 4 tabs (13 Dec, after the first disc print): smooth lug ramps, a deeper click and more bite. Saved settings from before
  // keep everything else but take the new latch numbers.
  if (st.latchRev !== 2) { drop(['latchRamp', 'latchBump', 'latchBite']); st.latchRev = 2; }
  // board v9 (14 Dec): two screws hold the USB-C sub-board (now 21.6 wide) and the arm; the boost cluster and R13 moved. Saved
  // settings keep the shell's choices but take the v9 board, its pockets and the parts list for the weight.
  if (st.boardRev !== 9) { drop(BOARD_KEYS.concat(['found', 'massParts'])); st.boardRev = 9; }
  // every part needs its filament and its print settings, including parts added since the settings were saved
  const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
  st.filament = Object.assign(clone(PAGE.filament), obj(st.filament));
  { const pr = obj(st.print); st.print = clone(PAGE.print); Object.keys(st.print).forEach((k) => Object.assign(st.print[k], obj(pr[k]))); }
  S = Object.assign(clone(DEFAULTS), clone(PAGE), st);
} catch (e) { S = Object.assign(clone(DEFAULTS), clone(PAGE)); }
const SCR = () => S.usbMode === 'sub' && !!(S.sub && S.sub.screw);
const FIX = () => (SCR() && S.sub.screw.fix) || 'nut';
// what the two screws go into, as short phrases for the page and the export's read-me
const fixInto = () => FIX() === 'insert' ? `M${S.sub.screw.d} heat-set inserts melted into the base` : FIX() === 'direct' ? 'the base itself, cutting their own thread' : `M${S.sub.screw.d} nuts shut inside the base`;
const fixFirst = () => FIX() === 'insert' ? `First the two heat-set inserts (M${S.sub.screw.d} × ${S.sub.screw.insL}, Ø${S.sub.screw.insOD}): melt one into each hole in the shoulders of the sub-board's pocket with a soldering iron at about 260 °C, straight down, and stop when it is flush with the shoulder or a hair below, never proud. Let them cool. ` : FIX() === 'direct' ? `First open the two small holes in the shoulders of the sub-board's pocket with a 1.6 mm drill, by hand. ` : `First the two M${S.sub.screw.d} nuts: drop each down the shaft in its shoulder of the sub-board's pocket and push it outwards along the arm, under the roof, until it drops into place. `; // board v9: screws hold the sub-board (no clip)
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const colour = (id) => COLORS.find((c) => c.f + '/' + c.code === id) || COLORS[0];
const toast = (t) => { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 2200); };

/* ---------------- panel ---------------- */
const row = ([k, l, u, st, h]) => `<div class="row"><label for="n_${k}">${l}${u ? ` <small>${u}</small>` : ''}</label><input type="number" id="n_${k}" step="${st}"${h ? ` title="${esc(h)}"` : ''}></div>`;
const SECTIONS = [
  ['Board', 'The v8 board from the shell spec (10 Dec) until a .kicad_pcb is loaded.', [['R', 'Board radius', 'mm', 0.1], ['armW', 'Arm width', 'mm', 0.1], ['armLen', 'Arm past the circle', 'mm', 0.5], ['holL', '18650 holder length', 'mm', 0.1, 'Envelope with the cell; measure a real MYOUNG holder'], ['holW', 'Holder width', 'mm', 0.1], ['holH', 'Holder height', 'mm', 0.1], ['modX', 'ESP32 module centre x', 'mm', 0.5], ['touchX0', 'Touch electrode starts at x', 'mm', 0.5], ['armTop', 'Tallest part on the arm top', 'mm', 0.05], ['joint', 'Top above the LED face', 'mm', 0.05]], 'board'],
  ['Disk and base', 'The arm hides inside the rim; the base is a half-dome under it.', [['diskR', 'Disk radius', 'mm', 0.5], ['diskT', 'Top disk at the rim', 'mm', 0.1], ['domeWall', 'Top wall, rim to crown', 'mm', 0.1, 'One wall from the rim to the crown; snaps to whole lines of the top\'s nozzle'], ['floorT', 'Floor plate under the shoulder', 'mm', 0.1, 'Flat plate on the joint plane: carries the lock out to the rim and covers the arm'], ['diskT2', 'Base disk', 'mm', 0.1], ['joint', 'Joint above the LED face', 'mm', 0.1], ['bowlR', 'Bowl radius', 'mm', 0.5], ['flat', 'Flat spot Ø', 'mm', 0.5], ['round', 'Bowl roundness', '', 0.05, '2 is a half-round; higher is boxier'], ['blend2', 'Bowl blend into the disk', 'mm', 0.5], ['depthExtra', 'Space under the holder', 'mm', 0.5]],
    'disk', [['band', 'Straight band under the disk', 'mm', 0.5], ['baseWall', 'Base wall', 'mm', 0.1], ['floor', 'Floor', 'mm', 0.1], ['bumpGrow', 'Bump spread', 'mm', 0.5], ['clr', 'Clearance round the arm', 'mm', 0.05], ['ledge', 'Ledge under the arm', 'mm', 0.1], ['fil', 'Fillet where the arm meets the circle', 'mm', 0.5], ['winLap', 'Rim over the touch edge', 'mm', 0.1], ['skin', 'Skin over the touch (skin option)', 'mm', 0.1]]],
  ['Centre ring', 'Holds the board on a ledge and the diffuser in its bore.', [['ledgeW', 'Ledge under the board', 'mm', 0.1], ['ledgeT', 'Ledge thickness', 'mm', 0.1], ['lockW', 'Ring wall', 'mm', 0.1], ['twist', 'Top twist to lock', '°', 1], ['lugW', 'Top lug width', '°', 1], ['ringDrop', 'Depth below the joint (snap)', 'mm', 0.5], ['fingerT', 'Snap finger thickness', 'mm', 0.05], ['snapB', 'Snap bead past the clearance', 'mm', 0.05], ['snapPre', 'Snap squeeze once seated', 'mm', 0.05, 'How far the fingers stay bent with the ring home: holds the ring, board and diffuser down on the seat'], ['ringSeat', 'Gap under the ring\'s seat', 'mm', 0.05, '0 = the ring sits on the cone in the base under its ledge'], ['collarW', 'Base collar wall (trapped)', 'mm', 0.1]],
    'ring', [['lockH', 'Height above the joint', 'mm', 0.1], ['lockB', 'Top lug bead', 'mm', 0.05], ['lockC', 'Top lock clearance (manual)', 'mm', 0.05], ['boardCl', 'Board clearance (manual)', 'mm', 0.05], ['baseRingCl', 'Ring in base clearance (manual)', 'mm', 0.05], ['roofCl', 'Ring under the top (manual)', 'mm', 0.05]]],
  ['Latch disc', 'The top twist-locks onto a disc near the rim. No glue: the disc\'s hooks turn under lips in the base, and a spring tab clicks into the base so it can\'t turn back.', [['latchR', 'Latch radius (lug root)', 'mm', 0.5], ['latchN', 'Lugs and hooks', '', 1], ['latchLugW', 'Lug width', '°', 1], ['latchBite', 'Lug bite', 'mm', 0.1], ['latchTwist', 'Top turn to lock', '°', 1], ['latchPre', 'Squeeze when locked', 'mm', 0.05, 'How far the lip sits into the lugs once turned: pulls the top down onto the base'], ['latchBump', 'Click bump', 'mm', 0.05], ['latchStop', 'Stop past home', '°', 0.05, 'How far the top can turn on after its click before the stop'], ['hookArc', 'Hook width', '°', 1], ['hookTwist', 'Disc turn to lock', '°', 1], ['hookBite', 'Hook bite', 'mm', 0.1]],
    'latch', [['latchTopH', 'Disc height', 'mm', 0.1], ['discT', 'Disc skin (and spring flange)', 'mm', 0.1], ['flangeL', 'Spring flange length', 'mm', 0.5], ['discBand', 'Hook band', 'mm', 0.5], ['zTol', 'Print variation in height (±)', 'mm', 0.01], ['rTol', 'Print variation in radius (±)', 'mm', 0.01], ['latchTip', 'Lip at its tip', 'mm', 0.05], ['latchAng', 'Lip and lug face angle', '°', 1], ['latchCl', 'Lug to lip clearance', 'mm', 0.05], ['latchRampIn', 'Lug lead-in ramp', '°', 0.5, 'The end that meets the lip as the top turns on: a long, gentle slope'], ['latchRampOut', 'Lug tail ramp', '°', 0.5, 'The end that rides back over the click bump: shorter and steeper, so the top is harder to turn off than on'], ['latchRampLift', 'Lug ends clear of the bump by', 'mm', 0.05], ['latchA0', 'First lug at', '°', 1], ['hookR', 'Hook radius (stem inside)', 'mm', 0.1], ['hookW', 'Hook stem', 'mm', 0.1], ['hookAng', 'Hook face angle', '°', 1], ['hookLip', 'Base lip at its tip', 'mm', 0.05], ['hookFoot', 'Hook foot at its tip', 'mm', 0.05], ['hookZCl', 'Lift left when locked', 'mm', 0.01], ['hookCl', 'Hook clearance in the slot', 'mm', 0.05], ['tabLen', 'Lock tab length', '°', 0.5], ['tabNub', 'Lock nub depth', 'mm', 0.1], ['tabA', 'Lock tab at', '°', 1], ['discCl', 'Disc hole round the ring', 'mm', 0.05]]],
  ['Supports and layers', 'Modelled supports for the top (a skin of support material on a body of another filament, both on the bed) and a height for every layer of the top from its slope.', [['supA', 'Support where flatter than', '°', 1], ['supSkin', 'Support skin', 'mm', 0.1], ['vlhMin', 'Thinnest layer', 'mm', 0.01], ['vlhMax', 'Thickest layer', 'mm', 0.01], ['vlhCusp', 'Largest step left on the surface', 'mm', 0.01, 'Layer height × cos(slope): the depth of each ring, normal to the surface'], ['ovhA', 'Steepest overhang inside the base', '°', 1]],
    'sup', [['supXY', 'Body clear of the top\'s sides', 'mm', 0.1], ['supSlits', 'Pieces round the shoulder', '', 1], ['vlhStep', 'Most a layer may change', 'mm', 0.005]]],
  ['PC diffuser', 'Twists into the centre ring and clamps the board; nothing screws into the PC.', [['cupGap', 'LED to plate gap', 'mm', 0.5], ['cupT', 'Plate', 'mm', 0.1], ['cupWall', 'Wall', 'mm', 0.1], ['bayTwist', 'Twist to lock', '°', 1], ['springTravel', 'Spring travel', 'mm', 0.05, 'How far the ramp pushes the lugs into the spring bridges'], ['leafT', 'Spring bridge', 'mm', 0.05], ['clamp', 'Ramp squeeze (ramp option)', 'mm', 0.05]],
    'cup', [['bayH', 'Lug depth', 'mm', 0.05], ['bayLugW', 'Lug width', '°', 1], ['leafSlot', 'Slot over the bridge', 'mm', 0.1], ['cupCl', 'Clearance in the bore (manual)', 'mm', 0.05], ['bayCl', 'Lug clearance (manual)', 'mm', 0.05]]],
  ['USB-C', '', [['usbX', 'Position along the arm', 'mm', 0.5], ['usbA', 'Angle (circle-edge option)', '°', 1], ['plugW', 'Plug notch width', 'mm', 0.5], ['plugH', 'Plug notch height', 'mm', 0.5]], 'usb'],
];
function panelHTML() {
  let h = `<h2>Lamp shell</h2><p class="blurb">Dome, disk, centre ring, half-dome base and a PC diffuser, built round the lamp PCB. Every change is checked against the board and for printing without supports.</p>`;
  h += `<h3>Filament</h3><div id="fils"></div>`;
  SECTIONS.forEach(([t, b, rows, id, more]) => {
    h += `<h3>${t}</h3>${b ? `<p class="blurb">${b}</p>` : ''}`;
    if (id === 'board') h += `<label class="drop" id="drop">Drop <b>lamp.kicad_pcb</b> here, or click to choose it</label><p class="found" id="found"></p>`;
    if (id === 'usb') h += `<div class="row full"><select id="usbMode" class="field"><option value="sub">On the sub-board under the arm tip, through a slot in the rim (v8)</option><option value="arm">On the arm's bottom edge, near the circle (as on the PCB)</option><option value="tip">At the arm tip, at the rim edge</option><option value="edge">On the circle edge</option></select></div><div class="row full"><label for="screwFix">The two screws go into</label><select id="screwFix" class="field"><option value="insert">Heat-set inserts in the base (M2, Ø3.2 holes)</option><option value="direct">The print itself (Ø1.7 pilot holes, drill to 1.6)</option><option value="nut">Nuts slid into pockets in the base</option></select></div>`;
    if (id === 'cup') h += `<div class="row"><label for="cup">Include the diffuser</label><input type="checkbox" id="cup"></div><div class="row full"><select id="cupHold" class="field"><option value="spring">Clamp: ramp onto spring bridges in the ring (forgiving)</option><option value="ramp">Clamp: rigid ramp (needs accurate prints)</option></select></div>`;
    if (id === 'latch') h += `<div class="row"><label for="latchOn">Latch disc (off: the top locks onto the centre ring and keeps its floor plate)</label><input type="checkbox" id="latchOn"></div><div class="row"><label for="modSup">Modelled supports for the top</label><input type="checkbox" id="modSup"></div>`;
    if (id === 'ring') h += `<div class="row full"><select id="ringHold" class="field"><option value="snap">Ring snaps into the base (fingers; PETG or PC ring)</option><option value="trapped">Ring trapped between top and base (top locks onto a base collar; no flexing)</option></select></div>`;
    h += rows.map(row).join('');
    if (id === 'disk') h += `<div class="row"><label for="ballastFill">Ballast: print the base solid away from the arm until the CG is centred</label><input type="checkbox" id="ballastFill"></div><div class="row full"><select id="win" class="field"><option value="solid">Touch: through the solid rim (pad under the flat)</option><option value="skin">Touch: concealed under a thin skin of the rim</option><option value="open">Touch: open window over the bare electrode</option></select></div>`;
    if (more) h += `<details class="more"><summary>More</summary>${more.map(row).join('')}</details>`;
    if (id === 'board') h += `<div class="actions"><button class="btn small ghost" id="bDefBoard" type="button">Back to the v3 status-note board</button></div>`;
  });
  h += `<h3>Print</h3><p class="blurb">Walls snap to whole lines and thicknesses to whole layers of each part's nozzle; STLs are scaled up for each material's shrink; clearances come from the nozzles and materials of the parts that meet.</p>`;
  h += `<div class="row"><label for="tolAuto">Clearances from print settings</label><input type="checkbox" id="tolAuto"></div><div id="prints"></div>`;
  h += `<h3>Preview light</h3><div class="row"><label for="lightCol">LED colour</label><input type="color" id="lightCol" style="justify-self:end"></div><div class="row"><label for="n_bright">Brightness</label><input type="number" id="n_bright" min="0" max="1" step="0.05"></div>`;
  h += `<div class="actions"><button class="btn small ghost" id="bReset" type="button">Reset the shell</button></div>`;
  return h;
}
$('#panel').innerHTML = panelHTML();
const PARTS = [['top', 'Top', 'Dome and disk', 'printed'], ['ring', 'Centre ring', 'Holds the board and the diffuser', 'printed'], ['disc', 'Latch disc', 'Twists into the base; the top locks onto it', 'printed'], ['base', 'Base', 'Half-dome bowl', 'printed'], ['cup', 'Diffuser', 'Stays PC', 'pc']];
function filsHTML() {
  return PARTS.map(([k, n, sub, grp]) => {
    const c = colour(S.filament[k]), fams = GROUPS[grp];
    return `<div class="fil" data-part="${k}"><div class="fh"><span class="sw" style="background:${c.hex}"></span><b>${n}</b><span class="nm">${esc(FAMILIES[c.f].name)} · ${esc(c.name)}${c.est ? ' (swatch approx.)' : ''}</span></div>
      <select aria-label="${n} filament">${fams.map((f) => `<option value="${f}"${f === c.f ? ' selected' : ''}>Bambu ${esc(FAMILIES[f].name)}</option>`).join('')}</select>
      <div class="swatches">${COLORS.filter((x) => x.f === c.f).map((x) => `<button type="button" title="${esc(x.name)} · ${x.code}${x.tr ? ' · translucent' : ''}" class="${x.tr ? 'tr' : ''}${x.est ? ' est' : ''}" style="background-color:${x.hex}" data-id="${x.f}/${x.code}" aria-pressed="${x.f + '/' + x.code === S.filament[k]}"></button>`).join('')}</div></div>`;
  }).join('') + `<p class="hover">ABS-GF, ABS and PETG from the Isles Institute fab manager's Bambu catalogue; the diffuser stays PC. Dotted swatches are approximate (no hex in the catalogue).</p>`;
}
function drawFils() { $('#fils').innerHTML = filsHTML(); drawPrints(); }
function drawPrints() {
  const el = $('#prints'); if (!el) return;
  el.innerHTML = PARTS.map(([k, n]) => { const p = S.print[k], m = matOf(k); return `<div class="fil" data-print="${k}"><div class="fh"><span class="sw" style="background:${colour(S.filament[k]).hex}"></span><b>${n}</b><span class="nm">${esc(m.name)}</span></div>
    <div class="row"><label>Nozzle</label><select data-k="n" class="field">${[0.4, 0.6, 0.8].map((v) => `<option value="${v}"${v === +p.n ? ' selected' : ''}>${v} mm</option>`).join('')}</select></div>
    <div class="row"><label>Line width <small>mm</small></label><input type="number" data-k="lw" step="0.01" value="${p.lw}"></div>
    <div class="row"><label>Layer height <small>mm</small></label><input type="number" data-k="h" step="0.02" value="${p.h}"></div>
    <div class="row"><label>Shrink <small>% XY</small></label><input type="number" data-k="shrink" step="0.05" placeholder="${m.shrink}" value="${p.shrink == null ? '' : p.shrink}"></div></div>`; }).join('');
}
$('#panel').addEventListener('change', (e) => {
  const pp = e.target.closest('[data-print]');
  if (pp) { const k = pp.dataset.print, key = e.target.dataset.k, v = e.target.value; if (key === 'shrink') S.print[k].shrink = v === '' ? null : +v; else S.print[k][key] = +v;
    if (key === 'n') { const d = { 0.4: [0.42, 0.16], 0.6: [0.62, 0.24], 0.8: [0.82, 0.24] }[+v]; S.print[k].lw = d[0]; S.print[k].h = d[1]; drawPrints(); } changed(); return; }
  const t = e.target, fil = t.closest('.fil');
  if (fil && t.tagName === 'SELECT') { const k = fil.dataset.part, first = COLORS.find((c) => c.f === t.value); S.filament[k] = first.f + '/' + first.code; drawFils(); applyLook(); changed(); return; }
  if (t.id && t.id.startsWith('n_')) { const k = t.id.slice(2), v = parseFloat(t.value); if (!isFinite(v)) return; S[k] = v; if (k === 'bright') { applyLook(); save(); return; } changed(); }
  if (t.id === 'usbMode') { S.usbMode = t.value; changed(); }
  if (t.id === 'screwFix' && S.sub && S.sub.screw) { S.sub.screw.fix = t.value; changed(); }
  if (t.id === 'win') { S.win = t.value; changed(); }
  if (t.id === 'cup') { S.cup = t.checked; changed(); }
  if (t.id === 'cupHold' || t.id === 'ringHold') { S[t.id] = t.value; changed(); }
  if (t.id === 'tolAuto') { S.tolAuto = t.checked; changed(); }
  if (t.id === 'ballastFill') { S.ballastFill = t.checked; changed(); }
  if (t.id === 'latchOn') { S.latch = t.checked ? 'disc' : 'ring'; changed(); }
  if (t.id === 'modSup') { S.modSup = t.checked; changed(); }
});
$('#panel').addEventListener('click', (e) => {
  const b = e.target.closest('.swatches button'); if (b) { const k = b.closest('.fil').dataset.part, before = matOf(k).name; S.filament[k] = b.dataset.id; drawFils(); applyLook(); if (matOf(k).name !== before) changed(); else { save(); drawSec(); drawPlan(); tableAndStats(); } }
});
$('#panel').addEventListener('input', (e) => { if (e.target.id === 'lightCol') { S.light = e.target.value; applyLook(); save(); } });
$('#stage').addEventListener('change', (e) => { const t = e.target; if (t.id && t.id.startsWith('c_')) { const v = parseFloat(t.value); if (isFinite(v)) { S[t.id.slice(2)] = v; drawCurve(); changed(); } } });
function sync() {
  document.querySelectorAll('[id^=n_],[id^=c_]').forEach((n) => { const k = n.id.slice(2); if (S[k] != null && typeof S[k] !== 'object') n.value = +(+S[k]).toFixed(3); });
  $('#usbMode').value = S.usbMode; if ($('#screwFix')) { $('#screwFix').value = FIX(); $('#screwFix').closest('.row').hidden = !SCR(); } $('#win').value = S.win; $('#cup').checked = !!S.cup; $('#cupHold').value = S.cupHold; $('#ringHold').value = S.ringHold; $('#tolAuto').checked = !!S.tolAuto; $('#ballastFill').checked = !!S.ballastFill; $('#latchOn').checked = S.latch === 'disc'; $('#modSup').checked = !!S.modSup; $('#lightCol').value = S.light;
  $('#found').innerHTML = S.found ? `Loaded <b>${esc(S.found.file)}</b>: ${S.found.list.map(esc).join(', ') || 'outline only'}.${S.found.miss.length ? ' Still assumed: ' + S.found.miss.map(esc).join(', ') + '.' : ''}` : 'The v8 board from the shell spec (10 Dec): outline with the antenna notch, 127 LEDs, the parts on the back and the USB-C sub-board. Drop the .kicad_pcb to take the outline, LEDs, holder and module from the file.';
  $('#boardText').textContent = 'Board · ' + (S.found ? S.found.file : 'v8 shell spec');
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
    const want = Object.assign({ '18650 holder': 'holder', 'ESP32': 'ESP32', 'LEDs': 'LEDs' }, S.usbMode === 'sub' ? {} : { 'USB-C': 'USB-C' });
    S.found = { file: f.name, list: r.found, miss: Object.keys(want).filter((w) => !r.found.some((x) => x.includes(w))).map((m) => want[m]) };
    sync(); changed(); toast('Board loaded');
  } catch (err) { $('#found').textContent = 'Could not read that file: ' + err.message; }
}

/* ---------------- worker ---------------- */
let W = null, wid = 0, inflight = 0, queued = false, R = null, pend = 0;
const wait = {}, busy = $('#busy');
function derived() {
  const pr = S.print, P = {}, W = [];
  const w = (key, part, label) => { const r = wallOf(S[key], pr[part]); P[key] = r.t; W.push([part, label, S[key], r.t, `${r.n} line${r.n > 1 ? 's' : ''}`]); };
  const l = (key, part, label) => { const r = layersOf(S[key], pr[part]); P[key] = r.t; W.push([part, label, S[key], r.t, `${r.n} layers`]); };
  w('domeWall', 'top', 'Top wall'); l('diskT', 'top', 'Disk at the rim'); if (S.shell) l('floorT', 'top', 'Floor plate'); if (S.win === 'skin') l('skin', 'top', 'Touch skin');
  w('baseWall', 'base', 'Bowl wall'); l('floor', 'base', 'Floor'); l('diskT2', 'base', 'Base disk'); if (S.ringHold === 'trapped') w('collarW', 'base', 'Lock collar');
  w('lockW', 'ring', 'Ring wall'); l('ledgeT', 'ring', 'Board ledge'); if (S.ringHold !== 'trapped') w('fingerT', 'ring', 'Snap fingers'); if (S.cupHold === 'spring') l('leafT', 'ring', 'Spring bridge');
  if (S.cup) { w('cupWall', 'cup', 'Diffuser wall'); l('cupT', 'cup', 'Diffuser plate'); }
  const T = [], r2 = (v) => +v.toFixed(2);
  if (S.tolAuto) {
    const carrier = S.ringHold === 'trapped' ? 'base' : 'ring';
    P.lockC = r2(sig('top') + sig(carrier) + 0.05); P.boardCl = r2(0.15 + sig('ring') + 0.03); P.cupCl = r2(sig('cup') + sig('ring') + 0.05);
    P.bayCl = r2(0.6 * (sig('cup') + sig('ring')) + 0.03); P.baseRingCl = r2(sig('ring') + sig('base') + 0.05); P.roofCl = r2(sig('top') + sig('ring'));
    P.tolSpread = r2(sig('cup') + sig('ring'));
  }
  const v = (k) => (P[k] != null ? P[k] : S[k]);
  T.push([S.ringHold === 'trapped' ? 'Top on the base collar (twist-lock)' : 'Top on the ring (twist-lock)', v('lockC')], ['Board in the ring', v('boardCl')], ['Ring in the base', v('baseRingCl')], ['Diffuser in the ring', v('cupCl')], ['Diffuser lugs in their groove', v('bayCl')]);
  return { P, W, T };
}
function plain() {
  const P = {}; Object.keys(DEFAULTS).forEach((k) => (P[k] = S[k]));
  const d = derived(); Object.assign(P, d.P);
  P.prt = {}; P.mat = {}; P.scale = {};
  for (const k of ['top', 'ring', 'disc', 'base', 'cup']) { if (!S.print[k] || !S.filament[k]) continue; const p = S.print[k], s2 = shrinkOf(k); P.prt[k] = { n: p.n, lw: p.lw, h: p.h }; P.mat[k] = Object.assign({ density: FAMILIES[colour(S.filament[k]).f].density }, matOf(k)); P.scale[k] = [1 / (1 - s2 / 100), 1 / (1 - s2 / 200)]; }
  return P;
}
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
  const dl = new THREE.DirectionalLight(0xffffff, 2.0); dl.position.set(120, 260, 160); scene.add(dl); const dl2 = new THREE.DirectionalLight(0xffffff, 1.6); dl2.position.set(160, -220, 120); scene.add(dl2);
  glow = new THREE.PointLight(0xff8a3d, 0, 0, 0); scene.add(glow);
  const mk = (o) => new THREE.MeshStandardMaterial(Object.assign({ side: THREE.DoubleSide, roughness: 0.75 }, o));
  M3 = { top: mk({}), ring: mk({}), disc: mk({}), base: mk({}), cup: mk({ roughness: 0.4 }), pcb: mk({ color: 0x1c3a33, roughness: 0.6 }), hol: mk({ color: 0x6b6f74, metalness: 0.3 }), mod: mk({ color: 0x9aa4ae, metalness: 0.6, roughness: 0.4 }), usb: mk({ color: 0xc0c4c8, metalness: 0.8, roughness: 0.3 }), led: new THREE.MeshBasicMaterial({ color: 0xffffff }) };
  ['top', 'cup', 'ring', 'disc', 'base', 'board'].forEach((k) => { G3[k] = new THREE.Group(); scene.add(G3[k]); });
  new ResizeObserver(() => { const w = viewer.clientWidth, h = viewer.clientHeight; ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }).observe(viewer);
  let last = performance.now();
  const loop = (now) => { const dt = Math.min(0.1, (now - last) / 1000); last = now; expl += (explT - expl) * Math.min(1, dt * 6); if (Math.abs(explT - expl) > 1e-3) placeParts(); ctr.update(); ren.render(scene, cam); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
} catch (e) { ren = null; viewer.insertAdjacentHTML('beforeend', '<p class="empty" style="position:absolute;inset:0;display:grid;place-items:center">The 3D view needs WebGL. The drawings, checks and downloads still work.</p>'); }
// smooth normals across gentle curves, sharp across creases (> 35 deg), from the indexed mesh
const geo = (m) => { const p = m.pos, np = m.np || 3, I = m.idx, nF = I.length / 3, fn = new Float32Array(I.length), vf = new Map();
  for (let f = 0; f < nF; f++) { const a = I[3 * f] * np, b = I[3 * f + 1] * np, c = I[3 * f + 2] * np, ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2], vx = p[c] - p[a], vy = p[c + 1] - p[a + 1], vz = p[c + 2] - p[a + 2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1; fn[3 * f] = nx / l; fn[3 * f + 1] = ny / l; fn[3 * f + 2] = nz / l;
    for (let k = 0; k < 3; k++) { const key = p[I[3 * f + k] * np].toFixed(4) + ',' + p[I[3 * f + k] * np + 1].toFixed(4) + ',' + p[I[3 * f + k] * np + 2].toFixed(4); let L = vf.get(key); if (!L) vf.set(key, (L = [])); L.push(f); } }
  const o = new Float32Array(I.length * 3), nrm = new Float32Array(I.length * 3), cs = Math.cos(35 * D2R);
  for (let f = 0; f < nF; f++) for (let k = 0; k < 3; k++) { const v = I[3 * f + k] * np, t = 3 * (3 * f + k); o[t] = p[v]; o[t + 1] = p[v + 2]; o[t + 2] = -p[v + 1];
    const key = p[v].toFixed(4) + ',' + p[v + 1].toFixed(4) + ',' + p[v + 2].toFixed(4); let sx = 0, sy = 0, sz = 0;
    for (const g of vf.get(key)) if (fn[3 * g] * fn[3 * f] + fn[3 * g + 1] * fn[3 * f + 1] + fn[3 * g + 2] * fn[3 * f + 2] >= cs) { sx += fn[3 * g]; sy += fn[3 * g + 1]; sz += fn[3 * g + 2]; }
    const l = Math.hypot(sx, sy, sz) || 1; nrm[t] = sx / l; nrm[t + 1] = sz / l; nrm[t + 2] = -sy / l; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(o, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nrm, 3)); return g; };
const clear = (g) => { while (g.children.length) { const c = g.children.pop(); c.geometry && c.geometry.dispose(); } };
function applyLook() {
  if (!ren) return;
  const L = new THREE.Color(S.light), b = lit ? S.bright : 0;
  for (const k of ['top', 'ring', 'disc', 'base', 'cup']) {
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
function placeParts() { const e = expl; G3.top.position.y = e * 46; G3.cup.position.y = e * 22; G3.ring.position.y = -e * 8; G3.disc.position.y = e * 6; G3.base.position.y = -e * 36; }
function show3() {
  if (!ren) return;
  Object.values(G3).forEach(clear);
  const add = (k, mat, g, order) => { if (R.msh[k]) { const me = new THREE.Mesh(geo(R.msh[k]), M3[mat]); me.renderOrder = order || 0; g.add(me); } };
  add('top', 'top', G3.top, 3); add('cup', 'cup', G3.cup, 2); add('ring', 'ring', G3.ring); add('disc', 'disc', G3.disc); add('base', 'base', G3.base);
  ['pcb', 'hol', 'mod', 'usb'].forEach((k) => add(k, k, G3.board)); add('clip', 'base', G3.board); add('bezel', 'base', G3.board); add('post', 'mod', G3.top);
  const L = R.leds, im = new THREE.InstancedMesh(new THREE.BoxGeometry(S.ledW, S.ledH, S.ledW), M3.led, Math.max(1, L.length)); im.count = L.length;
  const o = new THREE.Object3D(); L.forEach((l, i) => { o.position.set(l.x, S.ledH / 2, -l.y); o.rotation.set(0, l.a * D2R, 0); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); G3.board.add(im);
  glow.position.set(0, R.cupZ ? R.cupZ.zp : 8, 0);
  applyLook(); setCut(); placeParts(); if (!framed) { frame('34'); framed = true; }
}
function frame(kind) {
  if (!ren || !R) return; const n = R.num.size, span = Math.max(n[0], n[1], n[2]) * 1.05, cy = (R.apex - R.depth) / 2;
  if (kind === 'port' && S.usbMode === 'sub') { const x = S.sub.x1, z = -S.pcbT - S.sub.mouth; ctr.target.set(x, z, 0); cam.position.set(x + 75, z - 14, 0.001); ctr.update(); document.querySelectorAll('[data-view]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.view === kind)); return; }
  ctr.target.set(0, cy, 0); const d = span / (2 * Math.tan(15 * D2R));
  const v = kind === 'top' ? [0.0001, 1, 0] : kind === 'side' ? [0, 0.05, 1] : kind === 'below' ? [0.75, -0.55, 0.4] : [0.55, 0.5, 0.85], l = Math.hypot(...v);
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
    const fills = { top: colour(S.filament.top).hex, cup: colour(S.filament.cup).hex, ring: colour(S.filament.ring).hex, disc: colour(S.filament.disc).hex, pcb: '#1c3a33' };
    ['pcb', 'ring', 'disc', 'cup', 'top'].forEach((k) => (R.sec[k] ? R.sec[k].arm : []).forEach((p) => { if (p.every(([x]) => x < 0)) return; h += `<path d="M${p.map(([x, z]) => X(Math.max(-1, x)).toFixed(1) + ',' + Y(z).toFixed(1)).join('L')}Z" fill="${fills[k]}" fill-opacity="${k === 'top' ? 0.35 : 0.5}" stroke="${k === 'top' ? 'var(--ink)' : 'none'}" stroke-width=".6"/>`; }));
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
const SECOL = () => ({ top: [colour(S.filament.top).hex, 0.4, 'Top'], ring: [colour(S.filament.ring).hex, 0.75, 'Centre ring'], disc: [colour(S.filament.disc).hex, 0.8, 'Latch disc'], cup: [colour(S.filament.cup).hex, 0.45, 'PC diffuser'], base: [colour(S.filament.base).hex, 0.7, 'Base'], pcb: ['#1c3a33', 0.9, 'Board'], hol: ['#b27a70', 0.3, '18650 holder'], mod: ['#6a8fb8', 0.35, 'ESP32 and back parts'], usb: ['#c8a93a', 0.6, 'USB-C sub-board'], clip: [colour(S.filament.base).hex, 0.8, 'USB-C clip'], post: ['#3b3b3b', 0.85, 'Touch post'] });
let secMode = 'arm';
$('#sArm').onclick = () => { secMode = 'arm'; $('#sArm').setAttribute('aria-pressed', true); $('#sUsb').setAttribute('aria-pressed', false); drawSec(); };
$('#sUsb').onclick = () => { secMode = 'usb'; $('#sUsb').setAttribute('aria-pressed', true); $('#sArm').setAttribute('aria-pressed', false); drawSec(); };
function drawSec() {
  const s = $('#sec'), W = s.clientWidth, H = s.clientHeight; if (!W || !R) return; const C = SECOL();
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; const polys = [];
  Object.keys(C).forEach((k) => { const v = R.sec[k]; if (!v) return; v[secMode].forEach((p) => { p.forEach(([x, z]) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }); polys.push([k, p]); }); });
  const m = 14, sc = Math.min((W - 2 * m) / (x1 - x0), (H - 2 * m - 12) / (z1 - z0)), ox = (W - (x1 - x0) * sc) / 2 - x0 * sc, oy = m + z1 * sc, X = (x) => ox + x * sc, Y = (z) => oy - z * sc;
  let h = `<line x1="${X(x0)}" x2="${X(x1)}" y1="${Y(R.J)}" y2="${Y(R.J)}" stroke="var(--signal)" stroke-opacity=".45" stroke-dasharray="4 4"/>`;
  ['base', 'hol', 'mod', 'usb', 'clip', 'bezel', 'pcb', 'ring', 'disc', 'cup', 'top', 'post'].forEach((k) => polys.filter((p) => p[0] === k).forEach(([, q]) => { h += `<path d="M${q.map(([x, z]) => X(x).toFixed(1) + ',' + Y(z).toFixed(1)).join('L')}Z" fill="${C[k][0]}" fill-opacity="${C[k][1]}" stroke="${k === 'top' || k === 'cup' ? 'var(--ink)' : 'none'}" stroke-width=".5"${k === 'hol' || k === 'mod' ? ' stroke-dasharray="3 3"' : ''}/>`; }));
  h += `<line x1="${W - 14 - 20 * sc}" x2="${W - 14}" y1="${H - 8}" y2="${H - 8}" stroke="var(--ink)"/><text x="${W - 18 - 20 * sc}" y="${H - 4}" text-anchor="end">20 mm</text>`;
  s.innerHTML = h;
  $('#secCap').textContent = secMode === 'arm' ? 'Along the arm: dome and diffuser over the LEDs, the centre ring at the joint, the holder in the half-dome base, the arm inside the rim with the ESP32 and the USB-C sub-board under it, the slot in the end of the pod where the plug goes in under the rim, and the touch window over the tip.' : S.usbMode === 'sub' ? (SCR() ? 'Across the arm at x 83, through the USB-C socket and the two hidden screws: each goes down from the arm\'s front through its standoff and the sub-board into ' + (FIX() === 'insert' ? 'a heat-set insert in the base' : FIX() === 'direct' ? 'the base itself' : 'a nut shut inside the base') + '. Nothing opens to the outside; the heads sit under the latch disc.' : 'Across the arm at x 83, through the USB-C socket: the sub-board on its two ledges, the clip on its top face under the arm, and the pod round them.') : S.usbMode === 'arm' ? `Across the arm through the USB-C at x ${S.usbX}: the receptacle under the arm's edge, facing sideways into the rim.` : 'Through the USB-C.';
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
  if (R.latch) { const L = R.latch; h += circ((L.rIn + L.rC1) / 2, `fill="none" stroke="${colour(S.filament.disc).hex}" stroke-opacity=".5" stroke-width="${Math.max(1.5, (L.rC1 - L.rIn) * sc)}"`); (L.at || []).forEach((t) => { h += `<line x1="${X(L.rC1 * Math.cos(t))}" y1="${Y(L.rC1 * Math.sin(t))}" x2="${X((L.rC1 + 3) * Math.cos(t))}" y2="${Y((L.rC1 + 3) * Math.sin(t))}" stroke="var(--ink)" stroke-width="3"/>`; }); }
  if (R.lock && !R.latch) { const L = R.lock; h += circ((L.ri + L.ro) / 2, `fill="none" stroke="${colour(S.filament.ring).hex}" stroke-opacity=".9" stroke-width="${Math.max(1.5, (L.ro - L.ri) * sc)}"`); (R.lug || []).forEach((t) => { h += `<line x1="${X(L.ro * Math.cos(t))}" y1="${Y(L.ro * Math.sin(t))}" x2="${X((L.ro + 2) * Math.cos(t))}" y2="${Y((L.ro + 2) * Math.sin(t))}" stroke="var(--ink)" stroke-width="3"/>`; }); }
  h += circ(S.domeR, 'fill="none" stroke="var(--ink)" stroke-width=".8"');
  (S.pockets || []).forEach(([, a, b, c, d]) => { h += rect((a + b) / 2, (c + d) / 2, b - a, d - c, 0, 'fill="none" stroke="#6a8fb8" stroke-opacity=".7" stroke-dasharray="2 2"'); });
  if (S.usbMode === 'sub') { const u = S.sub; h += rect((u.x0 + u.x1) / 2, 0, u.x1 - u.x0, u.w, 0, 'fill="#c8a93a" fill-opacity=".25" stroke="#c8a93a"') + rect(u.x1 + 1.5, 0, 3, u.slotW, 0, 'fill="#c8a93a" fill-opacity=".35" stroke="#c8a93a" stroke-dasharray="3 2"'); }
  if (R.usbPt) { const u = R.usbPt, c = u.ud[0], sn = u.ud[1], r1 = Math.min(u.reach, 20) + 1, r0 = -S.usbD; h += rect(u.um[0] + c * (r0 + r1) / 2, u.um[1] + sn * (r0 + r1) / 2, r1 - r0, S.usbW, u.urot, `fill="#c8a93a" fill-opacity=".35" stroke="${u.reach < 15 ? '#c8a93a' : 'var(--warn)'}"`); }
  h += `<line x1="10" x2="${10 + 20 * sc}" y1="${H - 6}" y2="${H - 6}" stroke="var(--ink)"/><text x="${14 + 20 * sc}" y="${H - 2}">20 mm</text>`;
  s.innerHTML = h;
}
{ const ro = new ResizeObserver(() => { drawSec(); drawPlan(); drawCurve(); }); ro.observe($('.figs')); ro.observe(curveSvg); }

/* ---------------- numbers, checks, parts ---------------- */
const MNAME = { top: 'Top', ring: 'Centre ring', disc: 'Latch disc', base: 'Base', cup: 'PC diffuser' };
const mass = (k) => { const q = R && R.mass && R.mass.parts.find((p) => p.name === MNAME[k]); return q ? q.g : 0; };
function tableAndStats() {
  if (!R) return; const n = R.num;
  $('#sizeLine').textContent = `Ø${n.size[0].toFixed(0)} × ${n.size[2].toFixed(0)} mm`;
  const st = [['Disk', `Ø${n.size[0].toFixed(0)}`], ['Height', `${n.size[2].toFixed(1)} mm`], ['Rim', `${n.rim.toFixed(1)} mm`], ['LEDs', n.leds], ['Top', `${mass('top').toFixed(0)} g`], ['Ring', `${mass('ring').toFixed(0)} g`], ...(R.latch ? [['Latch disc', `${mass('disc').toFixed(0)} g`]] : []), ['Base', `${mass('base').toFixed(0)} g`], ['Diffuser', S.cup ? `${mass('cup').toFixed(0)} g` : '—'], ...(R.mass ? [['Weight (est.)', `${R.mass.total.toFixed(0)} g`], ['CG off centre', `${Math.hypot(R.mass.cg[0], R.mass.cg[1]).toFixed(1)} mm`, Math.hypot(R.mass.cg[0], R.mass.cg[1]) > R.mass.flat], ['Press to rock it', `${Math.max(0, R.mass.fTip).toFixed(0)} g at the pad`, R.mass.fTip < 60]] : []), S.usbMode === 'sub' ? ['USB-C port', `${(S.diskR - S.sub.x1).toFixed(1)} mm in, under the rim`] : ['USB-C mouth inside the rim', n.usbReach < 15 ? `${n.usbReach.toFixed(1)} mm` : 'buried', n.usbReach >= 15]];
  $('#stats').innerHTML = st.map(([k, v, bad]) => `<div><div class="k">${k}</div><div class="v${bad ? ' bad' : ''}">${v}</div></div>`).join('');
  $('#checks').innerHTML = R.checks.map((t) => `<div class="check warn"><span class="tag">Fix</span><span>${esc(t)}</span></div>`).join('') + R.warn.map((t) => `<div class="check warn"><span class="tag">Note</span><span>${esc(t)}</span></div>`).join('') + R.ok.map((t) => `<div class="check ok"><span class="tag">OK</span><span>${esc(t)}</span></div>`).join('');
  const fl = (k) => { const c = colour(S.filament[k]); return `Bambu ${esc(FAMILIES[c.f].name)} · ${esc(c.name)} <span class="mute">${c.code}</span>`; };
  const d = derived();
  $('#printTab').innerHTML = PARTS.filter(([k]) => (k !== 'cup' || S.cup) && (k !== 'disc' || (R && R.latch))).map(([k, n]) => { const p = S.print[k], s2 = shrinkOf(k), walls = d.W.filter((x) => x[0] === k).map((x) => `${x[1]} ${x[3].toFixed(2)} mm (${x[4]}${Math.abs(x[3] - x[2]) > 0.01 ? `, asked ${x[2]}` : ''})`).join('<br>');
    return `<tr><td>${n}</td><td>${fl(k)}</td><td>${p.n} · ${p.lw} · ${p.h} mm</td><td>${s2}% → ×${(1 / (1 - s2 / 100)).toFixed(4)} XY, ×${(1 / (1 - s2 / 200)).toFixed(4)} Z</td><td>${walls}</td></tr>`; }).join('');
  $('#fitTab').innerHTML = d.T.map(([a, b]) => `<tr><td>${a}</td><td>${(+b).toFixed(2)} mm${S.tolAuto ? '' : ' (manual)'}</td></tr>`).join('');
  const rows = [
    R && R.latch ? ['Top', fl('top'), `Dome blended into the disk, an open shell inside the latch and solid from there to the rim. Prints rim down on a ${S.print.top.n} mm nozzle; the crown and shoulder rest on the modelled supports (domelab-top-support-*.stl), which stand on the bed and come out from below. Drop it over the latch disc's ${S.latchN} lugs and turn ${S.latchTwist}° clockwise until it clicks.`]
      : ['Top', fl('top'), `Dome blended into the disk. Prints rim down on a ${S.print.top.n} mm nozzle, no supports, outer wall clean off the printer. Drop it over the ${S.ringHold === 'trapped' ? "base collar's" : "ring's"} 3 lugs and turn ${S.twist}° until it clicks.`],
    R && R.latch ? ['Latch disc', fl('disc'), `No glue. A disc that sits on the base's joint face round the centre ring and over the arm. Drop it on with its ${S.latchN} hooks in the base's slots and turn it ${S.hookTwist}° clockwise until its spring tab clicks into the base (lift the tab's end to release). It goes on after the ring and board. Its edge at r ${S.latchR} carries the ${S.latchN} lugs the top locks under, on a spring flange (the last ${S.flangeL} mm of its skin), so the top is pressed down whatever the print variation. Same filament as the top and base, so they shrink alike. Prints upside down (flat top face on the bed, hooks up) on a ${S.print.disc.n} mm nozzle, no supports.`] : null,
    ['Centre ring', fl('ring'), `Prints flat side down on a ${S.print.ring.n} mm nozzle. The board drops onto its ledge with the arm through its gap; the diffuser twists into its bore; ${S.ringHold === 'trapped' ? 'it sits in the base and the top pins it there' : 'its fingers snap into the base'}.`],
    ['Base', fl('base'), `Half-dome with a Ø${S.flat} flat spot. Prints upside down, joint face on the bed, no supports (inner walls close in at ${S.ovhA}° or steeper; the holder pocket and the bowl's floor end in short bridges). Holds the arm on ledges along its edges, with pockets for the parts on the back${S.usbMode === 'sub' ? ', and a small pod under the arm holding the USB-C sub-board, with a slot in its end for the plug' : ''}.`],
    R && R.ballast && R.ballast.reach && R.ballast.g > 0.05 ? ['Ballast', 'Base filament at 100% infill', `The base is printed solid from its far edge to x ${R.ballast.xc.toFixed(0)}, on the side away from the arm: about ${R.ballast.g.toFixed(0)} g more, which puts the centre of gravity on the axis. No shape change; in Bambu Studio it's a box modifier (domelab-base-ballast-modifier.stl) with sparse infill at 100%.`] : null,
    S.win === 'skin' && S.touchPost ? ['Touch post', 'Conductive filament (e.g. conductive PLA)', 'Fills the pocket under the touch skin and carries the touch down to the pad. Print it with the top as a second filament (the STL is in the top\'s frame, so it loads into place as a part), or on its own and press it in.'] : null,
    SCR() ? ['Port bezel', fl('base'), `A 0.48 mm plate with a USB-C-shaped opening that sits in front of the socket, so only the socket shows through the port. It carries no load, but it also hides the standoffs from the port, so leave it in: two M${S.sub.screw.d} × ${S.sub.screw.len} button-head screws from above, into ${fixInto()}, hold the sub-board and the arm. Prints in the base's filament on a 0.4 mm nozzle, flat on the bed.`] : S.usbMode === 'sub' ? ['USB-C clip', fl('base'), `One small part: a clip on the USB-C sub-board's top face (the arm above keeps it, and the sub-board, down) joined to a 0.48 mm bezel in front of the socket with a USB-C-shaped opening, so only the socket shows through the port. Prints in the base's filament on a 0.4 mm nozzle (its bezel shows at the port), bezel face on the bed.`] : null,
    S.cup ? ['PC diffuser', fl('cup'), `Prints plate down on a ${S.print.cup.n} mm nozzle. Lower it into the ring with its lugs in the channels and turn ${S.bayTwist}° clockwise: ${S.cupHold === 'spring' ? 'the lugs ride up into the spring bridges, which press its foot onto the board' : 'the ramp pulls its foot down onto the board'}. No screws.`] : null,
    ['Assembly', '', (SCR() ? fixFirst() + `Port bezel into its slot at the front of the pocket. FPC into the arm's J1, fold it under and into the sub-board's J2. Then: ` : S.usbMode === 'sub' ? 'FPC into the arm\'s J1, fold it under and into the sub-board\'s J2; set the USB-C clip over the sub-board\'s top and front (its bezel in front of the socket). Then: ' : '') + (S.ringHold === 'trapped' ? 'Board into the ring, diffuser twisted in (this locks the board), ring and board set into the base, top on and twisted until it clicks over the touch window: the top holds the ring down.' : 'Board into the ring, diffuser twisted in (this locks the board), ring pressed into the base until it clicks, ' + (SCR() ? `two M${S.sub.screw.d} × ${S.sub.screw.len} button-head screws down through the arm's two standoffs (snug, about 0.05 N·m; the heads end up under the latch disc, nothing shows outside), ` : '') + (R && R.latch ? 'latch disc on (hooks into the slots) and turned clockwise until its tab clicks, ' : '') + 'top on and twisted until it clicks.') + (SCR() ? ' The sub-board drops into its pocket, socket toward the port, as the board goes into the base, with the standoffs landing on its two holes.' : S.usbMode === 'sub' ? ' The sub-board and its clip drop into their pocket, bezel first toward the port, just before the board goes into the base.' : '')],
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
  return [`DOMELAB lamp shell — ${new Date().toLocaleDateString('en-GB')}`, '', R && R.latch ? `domelab-top.stl            ${fl('top')}. Rim down. One wall from the crown to the latch, open underneath; solid from the latch to the rim.` : `domelab-top.stl            ${fl('top')}. Rim down. One wall from the rim to the crown over a flat floor plate.`, R && R.latch ? `domelab-latch-disc.stl     ${fl('disc')}. Already upside down (flat top face on the bed, hooks up). No glue: after the ring and board are in, hooks into the base's slots and turn clockwise until the tab clicks.` : '', R && R.num && R.num.crownSup > 1 ? `domelab-top-crown-support-enforcer.stl  Not a part: load it with the top as one object and set it to Support Enforcer, so only the crown gets support (from the bed, up through the open middle). Support type tree (manual); Support for ABS as the interface.` : '', `domelab-centre-ring.stl    ${fl('ring')}. Flat side down.`, `domelab-base.stl           ${fl('base')}. Already upside down: joint face on the bed.`, SCR() ? `domelab-port-bezel.stl     ${fl('base')}. A cosmetic plate in front of the USB-C socket; flat on the bed; 0.4 mm nozzle. Also needed: two M2.5 × ${S.sub.screw.len} pan-head screws (and the two standoffs soldered to the arm).` : S.usbMode === 'sub' ? `domelab-usb-clip.stl       ${fl('base')} (its bezel shows at the port, so it matches the base). Clip and port bezel in one; bezel face on the bed; 0.4 mm nozzle.` : '', R && R.ballast && R.ballast.reach && R.ballast.g > 0.05 ? `domelab-base-ballast-modifier.stl  Modifier for the base, not a part: load it onto the base as a modifier and set its sparse infill to 100% (from the far edge to x ${R.ballast.xc.toFixed(0)}, away from the arm; about ${R.ballast.g.toFixed(0)} g, centres the CG).` : '', S.win === 'skin' && S.touchPost ? 'domelab-touch-post.stl     Conductive filament. In the top\'s frame: add it to the top as a part for a two-filament print, or print it alone and press it into the pocket under the touch skin.' : '', S.cup ? `domelab-diffuser-pc.stl    ${fl('cup')}. Plate down.` : '', '',
    (SCR() ? `domelab-base-screw-hole-support-blocker.stl  Not a part: load it with the base (or the base test section) as one object and set it to Support Blocker, so no support is put inside the two screw holes (support in there can't be got out).\n` + `Hardware: 2 × M${S.sub.screw.d} × ${S.sub.screw.len} button-head screws (ISO 7380)` + (FIX() === 'insert' ? ` and 2 × M${S.sub.screw.d} heat-set inserts, ${S.sub.screw.insL} mm long, Ø${S.sub.screw.insOD} (for a Ø${S.sub.screw.insHole} hole)` : FIX() === 'nut' ? ` and 2 × M${S.sub.screw.d} hex nuts (${S.sub.screw.nutAF} mm across flats)` : '') + `. ` + fixFirst() + `\nSub-board: FPC into J1 on the arm, fold it under, into J2 on the sub-board; port bezel into its slot in front of the socket. The sub-board drops into its pocket (socket toward the slot) as the board goes in. Then two M${S.sub.screw.d} × ${S.sub.screw.len} button-head screws (ISO 7380, head no wider than ${S.sub.screw.headD} mm) down through the arm's standoffs, snug only (about 0.05 N·m), before the latch disc and top. Nothing shows outside.\n` : S.usbMode === 'sub' ? 'Sub-board: FPC into J1 on the arm, fold it under, into J2 on the sub-board; clip on the sub-board\'s top face. It drops into the pocket in the base (socket toward the slot) as the board goes in.\n' : '') + 'Assembly: board into the ring (arm through the gap) → diffuser in, turn clockwise until it stops (clamps the board) → ring into the base → top on, turn clockwise until it clicks.', '',
    'Print plan (STLs are already scaled for shrink; do not add shrink compensation in the slicer):', ...['top', 'ring', ...(R && R.latch ? ['disc'] : []), 'base', 'cup'].map((k) => { const p = S.print[k], s2 = shrinkOf(k); return `  ${k.padEnd(5)} nozzle ${p.n}, line ${p.lw}, layer ${p.h}, shrink ${s2}% (scale ×${(1 / (1 - s2 / 100)).toFixed(4)} XY, ×${(1 / (1 - s2 / 200)).toFixed(4)} Z)`; }),
    '  Walls: ' + derived().W.map((x) => `${x[1]} ${x[3].toFixed(2)} (${x[4]})`).join('; '), '  Top: finest layers where the outside is shallow, 0.12 where it is steep (see the slope bands in the checks); top and bottom surface pattern Concentric; outer wall first; scarf seam on the back.', '',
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
