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

**The lamp.** A dome blended into a thin disk that sweeps up into it; the board's arm hides inside the rim, with a
window over the touch electrode at its tip. A centre ring sits round the board edge: the board drops onto its ledge
(keyed by the arm in the ring's gap), the PC diffuser twists into its bore and its lugs ride a ramp that pulls the
diffuser's foot down onto the board edge, clamping it — no screws, nothing screwed into the PC. The top twist-locks
onto three lugs on the ring; the ring's fingers snap into the half-dome base. Everything prints without supports:
top rim-down, ring flat side down, base upside down, diffuser plate-down.

**PCB rules it assumes.** Part-free rim at the circle's edge on both sides (the panel and checks give the radii).
Standoffs and diffuser peg holes are not used.

**Dome curve.** Superellipse (flatness and shoulder) or a free curve: drag the points; the curve is kept monotone.

**State.** Settings live in the browser (`localStorage`, key `domelab.v2`); *Copy settings* / *Load settings* move them.
The STL zip carries the settings and a README with the chosen filaments.

**Needs WebAssembly** (see GRIDLAB's note on Content-Security-Policy).
