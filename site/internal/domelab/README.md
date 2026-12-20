# /internal/domelab — DOMELAB

Lamp shells built round a PCB, behind the same `/internal` login as the other tools. First job: the Christmas lamp
(Ø100 LED board with a 50 mm arm, 18650 on the back). No build step: plain ES modules, served as-is.

```
index.html     page shell
domelab.css    what this page adds to GRIDLAB's sheet (../gridlab/gridlab.css carries the site tokens and components)
app.js         the page: panel, 3D lamp, dome-curve editor, section, plan, checks, parts table, STL zip
worker.js      runs the geometry off the main thread
geom.js        geometry (Manifold): dome + disk, centre ring, half-dome base, PC diffuser; checks; .kicad_pcb import
colours.js     Bambu ABS-GF, ABS and PETG colours (printed parts) and PC (diffuser), copied from the Isles Institute
               fab manager's consumables catalogue; PC, PETG HF and PETG-CF swatches are approximations (marked est)
lib/           Manifold 3.5.5 (manifold-3d, Apache-2.0) with its WASM inlined as base64
```
three.js and OrbitControls are imported from `../gridlab/lib/` so both tools run on one copy.

**Board v23, the carrier and the oil ring (17 Dec 2026).** The model now follows board v23 (22 mm arm, every part on the back from the
board's own part list, `BACK_V23`), with no USB-C, FPC or screws. The base is the short-sweep curve (`baseMode: 'sweep'`), the top's
outside is A2 (`domeFinish: 'bands'`, flat rim), and the base holds a charging coil and an oil ring (a 12 x 8 mm tube with steel balls in
silicone oil). How it locks, all clockwise, no screws, no glue:
1. the oil ring lies in its groove on soft strips;
2. **diffuser to carrier** (30 deg): board, cell, coil, carrier and diffuser become one unit. The carrier is the old centre ring with a
   flange that closes the groove over the oil ring. The snap fingers are gone: their groove would have left 0.6 mm to the oil ring's;
3. the unit drops into the base: the cone under the board's edge centres it, the arm in its pocket stops it turning;
4. **latch disc to base** (22 deg, spring tab clicks): two sets of 4 hooks, r 88 as before and a new set at r 70.6 (`hook2R`). The carrier
   stands `press` (0.6 mm) proud of the joint, so the disc's bore bends up over it and holds everything inside down (`pressSpring`,
   axisymmetric plate bending). Without the middle hooks that press would be about 1 N instead of about 31 N;
5. **top to disc** (30 deg, click), unchanged.
The ring's ledge is left out beside the motion sensor (its corner reaches r 49.4) and cut back behind the coil's solder pads. The foam and
pad forces (`foamF`, `padF`) are assumptions. `ringHold: 'snap'` and `'trapped'` still build, without the oil ring. The base now needs
support in two places (`domelab-base-support-enforcer.stl`). The top's modelled supports here are still round 4's: print the top from the
Bambu project. Saved settings take all this once (`boardRev: 23`). On the page: a Locks window (steps, close-up section), See-through, and
Upside down (lean from `leanOf`, estimated weights). Nothing here has been printed.

**Board v9: two hidden screws for the USB-C sub-board and the arm (14 Dec 2026).** The board spec ("Lamp v8 shell spec for DOMELAB",
updated for v9) puts two SMT standoffs (M2.5 thread, 4.5 long) on the arm's back at (83, ±8) and widens the sub-board to 21.6 mm with a
hole under each. No screw may show outside, so the screws go in from above, not from under the keel (`sub.screw` in `geom.js`):
- an M2 × 12 button-head screw (ISO 7380, head Ø3.5 × 1.3) goes down through each standoff, which is only a sleeve for it (an M2 screw
  passes an M2.5 thread), through the sub-board, into the base. The head sits on the standoff's top inside the arm's Ø3.7 hole and ends
  1.1 mm above the arm; the latch disc has an arc pocket under its skin that clears both heads through its 22° turn;
- what the screw goes into is `sub.screw.fix`, also a selector on the page:
  - `insert` (default): a brass heat-set insert (M2 × 3, Ø3.5–3.6) melted into a blind Ø3.2 hole in each shoulder, flush with its top.
    The sub-board sits on the inserts, so the clamp is metal on metal. 1.4 mm of plastic to the socket's trench (the maker asks 1.3);
  - `direct`: the screw cuts its own thread in a blind Ø1.7 hole. On a 0.8 mm nozzle the hole needs opening with a 1.6 mm drill;
  - `nut`: an M2 nut goes down a shaft in the shoulder and slides under a 1.3 mm roof into a pocket whose walls stop it turning;
- the sub-board's cavity is ±11.3 wide, and the two edge ledges are solid shoulders from 5 mm either side of the socket out to the
  cavity's walls. They are 0.15 mm low and the arm's seat is 0.4 mm lower from x 62 to 100, so the screws pull the stack down a little
  instead of a proud printed ceiling pushing the arm up into the disc;
- nothing opens to the trench, the port or the outside; the holes are blind with 5 mm of base under them;
- no clip; the push stops behind the sub-board stay; the port bezel is a loose plate (`domelab-port-bezel.stl`) that also hides the
  standoffs from the port. The keel is 15.0 mm below the rim. The export adds `domelab-base-screw-hole-support-blocker.stl`.
A first version (not released) had M2.5 × 8 screws coming up from wells under the keel; the wells showed from below.
The boost cluster and R13 pockets moved to their v9 places. Saved settings take the v9 board once (`boardRev: 9`). Not proven: that the
standoff's bore is open at the end soldered into the arm (check one with an M2 screw before soldering).

**Latch tabs (13 Dec 2026, after the first disc and top-latch-ring print).** The lugs' ends were 4 steps of 0.2 mm each, which
printed as visible terraces. They are now smooth ramps (smoothstep, built from slices rising under 0.03 mm, finer than a layer):
the leading end, which meets the lip as the top turns on, over `latchRampIn` (6°, about 7° steep); the tail over `latchRampOut`
(2.5°, about 16°), so riding back over the click bump takes more force than riding onto it. Both ends start `latchRampLift`
(0.2 mm) above the bump. The bump is 0.25 mm (was 0.15) and the lugs bite 1.8 mm (was 1.3), so 1.5 mm of each lug overlaps the lip.
The checks still pass: flange stretch 0.50% locked and 0.73% over the click (ABS-GF limit about 1%), and 0.99 mm of room over the
flange against a 0.97 mm lift. Saved settings from before keep everything else but take the new latch numbers.

**Round 4 (12 Dec 2026): latch disc without glue, modelled supports, per-layer heights, top on the 0.4 mm nozzle.** The top no
longer locks onto the centre ring or carries a floor plate (supports got trapped between the plate and the shoulder). It
twist-locks onto a **latch disc** near the rim. The top and base both print joint-face down, so neither can carry a hook that
stands up, but both can carry undercut slots: the disc's 4 hooks (20°, r 88–90.8) drop into slots in the base's joint face and
turn 22° clockwise under lips to a stop, and a spring tab in the disc clicks a nub into a pocket in the base so it can't turn back
(lift the tab to release). The disc goes on after the ring and board (it covers the arm). Its 4 lugs (28°) at r 106 turn 30° under
a lip inside the top's solid rim. The lugs sit on a **spring flange** (the disc's 1 mm skin alone for its last 13 mm, slit at
each lug's ends): they sit 0.45 mm below the lip, so the flange bends 0.13–0.57 mm across ±0.1 mm of print variation in height
and radius and presses the top onto the base (about 27 N); a 0.15 mm bump gives the click, and a stop ends the turn. The checks
give the flange's deflection, force and stretch. The disc is the same filament as the top and base (ABS-GF), so they shrink
alike; it is flat on top and prints upside down. The top is an open shell inside the latch and solid from there to the edge. Its supports are modelled
(`domelab-top-support-skin.stl`, Support for ABS, touching the top; `domelab-top-support-body.stl`, another filament, on the
bed) wherever the underside is flatter than `supA`, and come out from below. `domelab-top-layer-heights.txt` gives a height for
every layer of the top (from its slope, never stepping more than `vlhCusp` normal to the surface, changing ≤ `vlhStep` a layer;
defaults 0.08–0.16 for ABS-GF on a 0.4 mm nozzle). The base's inner walls close in at `ovhA` (55°) from flat: they were 40° (an
inverted tan), which is why the round-2 base ring printed rough. The ring's snap bead is 0.55 mm (was 0.35).
`latch: 'ring'` brings back the old lock and floor plate.

**Top, one wall (10 Dec 2026, after the first test prints).** The top is one wall (2.0 mm, 5 lines on a 0.4 mm nozzle, strong enough to rest on its crown; easing to 1.2 mm toward the rim, with the plate easing to 0.6 mm, so the hollow reaches r 126) from
the rim to the crown, so light reaches the shoulder; the old solid shoulder is gone. A flat 1.2 mm floor plate on the joint plane
carries the lock wall round the ring out to the rim, sits 0.2 mm over the arm and hides it, and is the lit floor seen through the
shoulder. Where the gap between plate and wall would be under 1 mm (the last ~32 mm to the edge, over the touch pad) it stays solid.
Rim-down, the shoulder's underside ledges in under 0.3 mm a layer at 0.04 mm layers and prints on its own; the crown closes over
and needs support from the bed through the open middle (`domelab-top-crown-support-enforcer.stl`). The checks list the heights
flatter than 30° to print at 0.04–0.06 mm layers. `surface-top-sector-over-arm.stl` is a test slice over the arm.

**The lamp.** A dome blended into a thin disk that sweeps up into it; the board's arm hides inside the rim, with a
window over the touch electrode at its tip. A centre ring sits round the board edge: the board drops onto its ledge
(keyed by the arm in the ring's gap), the PC diffuser twists into its bore and its lugs ride a ramp that pulls the
diffuser's foot down onto the board edge, clamping it — no screws, nothing screwed into the PC. The top twist-locks
onto three lugs on the ring; the ring's fingers snap into the half-dome base. Everything but the top's crown prints without supports:
top rim-down, ring flat side down, base upside down, diffuser plate-down.

**PCB rules it assumes.** Part-free rim at the circle's edge on both sides (the panel and checks give the radii).
Standoffs and diffuser peg holes are not used.

**Dome curve.** Superellipse (flatness and shoulder) or a free curve: drag the points; the curve is kept monotone.

**State.** Settings live in the browser (`localStorage`, key `domelab.v2`); *Copy settings* / *Load settings* move them.
The STL zip carries the settings and a README with the chosen filaments.

**Needs WebAssembly** (see GRIDLAB's note on Content-Security-Policy).

## Printing, shrink and fits

- Each part has its own nozzle, line width, layer height and shrink (Print section). Defaults: top, base and PC diffuser on a
  0.8 mm nozzle (1.0 / 0.82 / 1.0 mm lines, 0.24 mm layers); the centre ring on a 0.4 mm nozzle (0.42 mm lines, 0.16 mm layers).
- Walls snap to whole lines (`lw + (n−1)(lw − h(1−π/4))`) and thicknesses to whole layers; the print plan shows asked → printed.
- Dome: support-free rim-down when each layer overlaps the one below by at least half, which holds at any slope while the
  layer height is under half the wall (overlap = 1 − h/t). The crown's flat middle is reported; use variable layer height there.
- Shrink: typical XY values per family (ABS 0.6 %, ABS-GF 0.35 %, PETG 0.3 %, PETG-CF 0.2 %, PC 0.5 %), Z half that. STLs are
  scaled by 1/(1 − s) in XY and 1/(1 − s/2) in Z, so leave the slicer's shrink compensation off. Overwrite per part after a test print.
- Clearances (auto): each part's radial accuracy σ = 0.04 + 0.12·nozzle + 0.3·shrink·r; a fit gets σa + σb + 0.05 mm per side.
- Ring hold: **snap** (fingers, bead past the clearance; strain 1.5·t·y/L² checked against the ring material) or **trapped**
  (no flexing: the top twist-locks onto a collar on the base and pins the ring).
- Diffuser clamp: **spring** (the bayonet roof over each locked lug is a thin bridge that flexes; strain 16·t·δ/L²) or **ramp**
  (rigid; needs the squeeze to survive the tolerance spread).

## Board: v8 (10 Dec 2026, replaced by v23 above)

From the doc "Lamp v8 shell spec for DOMELAB". Its KiCad frame has y flipped and z from the back face; here y = −y(KiCad) and
z = 0 is the LED face (back face at −1.6).
- Outline: Ø100 circle, 26 mm arm to a R13 tip at x 100, antenna notch in the arm's +y edge (x 51.6–68.4, 5.75 deep, R1.6).
- 127 LEDs (1.85 tall). Arm front flat, so the top sits 0.2 mm above it (`joint`). Touch electrode from x 80.2.
- Back: holder + cell envelope 88 × 22 × 21; ESP32-S3-MINI-1 at x 52.35–67.75 (2.5 deep, antenna end over the notch, 1.3 mm of
  air round it); zones and base pockets in `back` and `pockets` (depth = tallest part + 0.5).
- Size: dome radius 74 (bigger than the base's 66 bowl, which the holder sets), disk Ø290 (checked against a 320 mm bed).
- Touch: concealed under a 0.72 mm skin that follows the rim's surface. The rim stands up to ~15 mm over the pad, so a post of
  conductive filament (`domelab-touch-post.stl`, in the top's frame) fills the pocket and carries the touch down to the pad.
- USB-C (`usbMode: 'sub'`): 17.1 × 14.4 sub-board 4.5 mm under the arm, on ledges at |y| 4.8–7.2, push stops behind it clear of
  the FPC fold, pull stops in the corners beside the port; a printed clip on its top face sits 0.1 mm under the arm. The port is a
  12.8 × 7.0 slot in the end of a small pod under the arm; the rest of the rim's underside is flat and the plug comes in under it.
