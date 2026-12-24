---
name: visual-quality-assurance
description: Use when reviewing visual, interactive, audio or responsive production outputs before delivery.
---
# Production visual QA

1. Verify the actual target build starts and that expected routes and interactions work.
2. Inspect a desktop and narrow-screen rendering. Check overflow, clipping, touch target size, text hierarchy, contrast and loading/error states.
3. For WebGL, verify scene load, controls, camera framing, adaptive quality, context-loss behavior and mobile fallback. Capture and inspect a real preview.
4. For audio, play the generated file, inspect duration/codec, check caption timing and compare wording with the intended scene.
5. For exported 3D assets, reimport and inspect hierarchy, transforms, materials, geometry and textures.
6. Report reproducible findings with evidence and severity; fix major issues and recheck. Separate tested capabilities from planned or blocked ones.
7. Avoid repeated full test runs: run focused checks after local changes and one final build/workflow pass.
