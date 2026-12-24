---
name: 3d-production
description: Use when creating, modifying, exporting or reviewing Blender, glTF, Three.js or React Three Fiber assets and environments.
---
# 3D production workflow

- Inspect existing scene, asset licences, target device and current adapter before editing.
- Use Blender background mode with an explicit executable, input script and output path. Keep scripts deterministic and validate expected Blender capabilities first.
- Build procedural geometry from reusable parameters; separate scene composition, materials, lighting and export settings. Avoid executing scripts embedded in acquired files.
- For Three.js/R3F, respect the existing renderer and component patterns, dispose expensive resources, use demand/adaptive quality where suitable, and keep touch controls usable.
- Export GLB with embedded or correctly referenced resources. Reimport the export in Blender and inspect object count, transforms, materials and file integrity.
- Check camera framing, scale, normals, hierarchy, texture size, draw calls and mobile performance. Capture a rendered preview when visual quality matters.
- Record visual approximations and platform limits; a successful export alone does not prove visual quality.
