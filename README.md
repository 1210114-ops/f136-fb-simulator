# Ferrari 458 Italia F136 FB — High Fidelity Interactive Engine Simulator

## Run
```bash
npm install
npm run dev
```
Then open the Vite URL shown in the terminal. Production build: `npm run build`, deploy the `dist/` directory to Vercel/Netlify/static hosting.

## What is implemented
- Procedural Three.js engine study: block, two banks/heads, 8 pistons, 8 rods, 4 camshafts, 32 valves, springs/valve motion representation, timing chains/sprockets, flywheel/ring gear, intake/throttle bodies, exhaust headers, accessory belt and pulleys.
- The visual assembly now includes a ribbed aluminium bedplate, cylinder liners, piston crowns/pins, rod big ends, valve spring packs, injectors, plugs, cam lobes, VVT phaser discs, chain links/guides/tensioners, twin red plenums, eight intake runners, three central throttle valves, equal-length primary exhaust runners, flywheel teeth, belt routing and sensor hardware.
- One 0–720° crank state drives piston kinematics, rods, cams, valves and belt. Piston travel uses slider-crank geometry (94 mm bore / 81 mm stroke target proportions).
- Continuous pointer-capture throttle, touch/mouse drag, hold/release return-to-zero, keyboard arrows/W/S.
- Dynamics: `J dω/dt = Tengine − Tfriction − Tload`, estimated interpolated torque anchors, limiter, engine braking, synchronized telemetry.
- Part selection, camera focus, exploded/assembled views, internal/external framing, quality selector UI, responsive mobile layout.
- Web Audio unlock button and RPM/throttle-driven procedural saw/filtered engine tone. This is explicitly a simulation, not a Ferrari recording.

## Data / licensing
The geometry is original procedural code under this project. No Ferrari CAD, logo artwork, recordings or third-party 3D assets are bundled. Public references used for structural orientation include the Ferrari 458 technical documentation (DOHC, four valves per cylinder, continuous variable timing on all four cams, one timing chain per bank), the public timing-drive parts schematic, and publicly available engine-bay photographs. The Ferrari technical manual is also the specification reference for F136 FB, bore/stroke, displacement, compression, power/torque, limiter and gearbox ratios. Torque points between published anchors are engineering estimates and are labelled in the UI. The reference URL was attempted in-browser on 2026-12-14 but timed out in the available environment, so no claim is made that its private DOM/assets were reproduced.

## Known limits
This is a high-fidelity interactive engineering visualization, not a validated OEM ECU/FEA model. Exact firing order/cylinder numbering, VVT maps, injection timing, combustion pressure, thermal network, and legally licensed 458 recordings are not asserted without authoritative source data. The scene uses a detailed parametric approximation rather than an OEM mesh.
