---
name: vexedus-3d-production
description: Specialist workflow for developing or improving VEXEDUS 3D environments, scientific visualizations, Blender assets, shaders, black-hole scenes, GLB/glTF pipelines, and VR experiences.
---

# VEXEDUS 3D production

Use this skill when building or changing VEXEDUS 3D scenes, scientific visualizations, Blender assets, rendering shaders, or VR experiences. Keep changes inside the requested scope and preserve the existing learning application.

## Workflow

1. Inspect the existing scene, rendering components, project scripts, dependency versions, and available Blender executable before editing. Reuse current code and tools.
2. Define the learner-facing purpose of a scene change. Prefer a small, testable improvement over a large asset or dependency expansion.
3. Implement reusable procedural geometry or Blender Python automation when it reduces repeated work. Keep scene files and exports reproducible from scripts.
4. Verify Blender scripts in background mode. For GLB, export one representative asset and inspect its header, size, and importability before producing more assets.
5. Check visual output at the target viewport and quality tiers. State clearly when hardware, headset, GPU, or scientific validation is unavailable.

## Blender and asset pipeline

- Use the installed Blender executable; do not reinstall it or download another build when Blender is already available.
- Run scripts with `blender --background --python <script>`. Write outputs to an explicit project asset or scratch path, not the user's home directory.
- Build assets with named objects, sensible scale and origins, clean transforms, efficient mesh density, and simple materials. Use deterministic procedural parameters where practical.
- Export GLB/glTF with only needed objects, materials, cameras, and lights. Avoid embedding oversized textures or unused scene data.
- Keep the generator beside its project-specific assets or in the skill `scripts/` folder when it has reusable value. Record Blender version and export limitations.
- Use only original assets or assets with a verified licence suitable for the intended distribution. Record source and licence for every external asset.

## Three.js, React Three Fiber, and GLSL

- Follow the project's installed Three.js and React Three Fiber APIs. Keep scene components focused and dispose of owned geometry, materials, and listeners correctly.
- Put animation updates in the render loop without allocating temporary objects every frame. Bound draw calls, geometry density, shader work, and pixel ratio by quality tier.
- Keep GLSL uniforms explicit, clamp unsafe math, and use readable shader constants. Compile and inspect shaders in a browser; a TypeScript build alone does not validate GLSL compilation.
- Prefer procedural geometry, compact textures, and lazy asset loading. Keep a clear loading or fallback state when an asset is unavailable.

## Scientific visualization and black holes

- Separate scientific calculations from artistic rendering. Use validated formulas, explicit units, and stated assumptions in the learning UI.
- For Schwarzschild models, identify the non-rotating, uncharged assumptions. Treat the event horizon as a causal boundary and never depict it as a material surface.
- Treat accretion-disk shaders as visual models unless they implement validated physical simulation. Label temperature-inspired color and turbulence as artistic choices.
- Label gravitational lensing as an approximation unless paths are computed with an appropriate relativistic ray-tracing method. Do not imply a shader warp is a physically exact image.
- Keep mass and observation-radius controls connected to the displayed calculations. If visual scale is normalized, say so.

## Mobile VR and visual QA

- Detect WebXR and device-orientation capabilities separately. Do not infer a connected sensor or headset solely from API presence.
- Provide a clearly labelled fallback when immersive WebXR is unavailable. Respect permission prompts, recentering, reduced motion, safe exit, and configurable gaze dwell.
- Avoid high-cost post-processing and desktop-only density in mobile VR. Offer explicit quality tiers and verify layout at a narrow viewport.
- Before reporting success, inspect the browser-rendered scene, check console errors, and exercise relevant scene controls. Do not claim physical-device comfort, frame rate, headset tracking, or shader behavior without testing that hardware.

## Resource discipline

- Do not install packages, generate large asset libraries, or run repeated broad test suites unless the change requires them.
- Run the smallest relevant Blender smoke test, TypeScript/build check, or unit test. Record actual output and known gaps.
- Do not begin a visual redesign when the request is only setup, verification, or tooling.
