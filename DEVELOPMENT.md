# Development notes

## Start and validate

```powershell
pnpm install
pnpm dev
```

Open `http://localhost:5173`. Run the built-in checks with:

```powershell
pnpm test
pnpm build
```

The scientific core, local progress serialization, and VR capability detection are isolated in plain JavaScript modules so Node's built-in test runner can exercise the same code the application uses.

## Application layout

- `src/App.tsx` owns direct-entry route mapping, the five learning stages, study view, phone exploration overlay, and shared lesson state.
- `src/PlatformViews.tsx` provides the Command Centre's companion destinations: Learning Hub, Experience Library, Black Holes introduction, progress and accessibility settings.
- `src/BlackHole.tsx` owns the R3F scene, disk shader, lensing field shader, adjustable quality, and gaze dwell target.
- `src/NarrationControls.tsx` plays the available Kokoro audio segment and offers explicit device-voice fallback for stages without generated clips.
- `public/audio/voice-manifest.json` records the neural sample model, source, licence context, inference location and file hash.
- `src/LiveInstructor.tsx` optionally connects microphone and response audio over WebRTC. It calls the local Vite server only after an explicit user action.
- `src/scienceCore.js` and `src/progressCore.js` contain tested, framework-independent calculations and persistence behavior.
- `vite.config.ts` hosts the local-only live voice proxy. It never returns the project API key to the client.

FORGE remains independent in `FORGE/`; the consumer app uses its relevant production guidance without importing FORGE runtime code.

## Quality levels

Choose Mobile VR, Balanced, or High detail from the field view quality selector. These levels change pixel ratio and star/disk geometry density. Mobile VR uses fewer points and lower resolution. No post-processing pass is enabled, which keeps the scene modest on integrated/mobile GPUs.

## Current interaction limits

The stereoscopic phone view uses device orientation as a 3DoF fallback. It is not an immersive WebXR session. The learner can dwell on the central horizon to advance (1.4 seconds by default; configurable in VR comfort settings) or gaze at the exit target to leave. Recenter is available in the same settings. Headset controller input, gaze-operated voice controls, and a voice-command grammar are not implemented. The browser API may exist without a physical orientation sensor, so verify on the intended Galaxy A23 and headset before relying on sensor behavior or comfort.
