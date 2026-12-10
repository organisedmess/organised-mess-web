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

## Board: v8 (10 Dec 2026)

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
