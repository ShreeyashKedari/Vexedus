# Asset pipeline

## Blender inspection

Blender was checked through PATH and the running-process inventory in the development environment. No executable or running process was found, so no Blender version, background-mode capability, or generated GLB can be honestly reported. No installer or executable was downloaded.

## Original Blender automation

`scripts/generate_observatory.py` is a reusable Blender Python script that creates a compact observatory bay, floor rings, console stations, and emissive guide markers from original procedural geometry and materials. When Blender is installed, run:

```powershell
blender --background --python scripts/generate_observatory.py
```

It writes a `.blend` source and GLB under `assets/generated/`. It uses no downloaded models or textures. The generated environment asset has not been run or validated in this workspace because Blender is unavailable.

## Runtime graphics

The current V1 visual centrepiece is generated in Three.js: a procedural accretion ring uses a custom fragment shader for turbulent bands and a temperature-inspired color falloff. A screen-space procedural star layer bends near the center to illustrate lensing. The bend is a visual approximation, not relativistic ray tracing. A separate low-poly point field supplies depth. A dark horizon sphere is a silhouette marker only; it does not claim a material surface. Quality presets bound DPR and point/disk complexity for mobile, balanced desktop, and high-detail desktop.
