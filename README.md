# WILDER — Interactive 3D Presentation (ILDA · LISN · Paris-Saclay)

An interactive **Three.js** 3D architectural and technical presentation of the **WILDER** ultra-high-resolution wall-sized display located in Bâtiment 660 (ILDA & ExSitu teams, LISN — Inria, CNRS, Université Paris-Saclay), adapted for both smartphones and desktop browsers.

## Hardware & Systems Represented
- **Display Matrix**: 75 (`15 × 5`) Planar 20″ LCD tiles (`960 × 960 px` each, `< 7 mm` bezels) = `14,400 × 4,800` (**69.12 Mpx**) across `5.90 m × 2.00 m` (`11.8 m²`, `62 DPI`).
- **Multi-Touch**: PQ Labs 32-point optical infrared perimeter frame with live interactive raycasted touch coordinate testing on the 3D wall.
- **Motion Capture**: 12-camera overhead **VICON** 6-DoF infrared optical tracking rig with toggleable camera frustums and capture volume.
- **Compute Cluster**: EquipEx+ CONTINUUM rack with **5× Intel Xeon w5-3435X + NVIDIA RTX 6000 Ada (48 GB)** nodes (`240 GB` total VRAM, `455.5 TFLOPS`).
- **Audio & Collaboration**: 8-speaker spatialized audio array, 3 proxemic interaction zones, and companion **WildOS** tablet / hybrid XR station.

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
```
