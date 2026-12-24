# VEXEDUS / FORGE QA status

## Verified in this continuation

- `tsc -b` and the Vite production build passed. Vite reports a 1.32 MB uncompressed JS chunk and its existing 500 kB advisory.
- VEXEDUS built-in Node tests: 13 passed, 0 failed.
- FORGE core Node tests: 3 passed, 0 failed.
- The Kokoro WAV is 662,444 bytes, RIFF/WAVE, PCM 24 kHz, mono, 16-bit. SHA-256: `b1141fc55d1e3e901b728baea5911b01dc569e66cd080d57475c99859c69cff6`.
- The public Kokoro Space returned a 14-second audio sample without a credential. Its browser player started. A direct attempt to read an undocumented `openapi.json` path returned 404; no API adapter is claimed.
- Blender 5.3.1 and FORGE's smoke-scene GLB export/import were verified earlier in this setup. The generated test asset is in `FORGE/WORKSPACES/smoke/`.

## Implemented with limits

- VEXEDUS now has separate routes for the home Command Centre, Learning Hub, Experience Library, Black Holes introduction, study module, progress and settings.
- The module remains separate from the home screen and includes learning objectives, mode entry, explanation of visual model limits and exit to the platform.
- The black-hole scene adds a layered photon-ring/near-horizon glow and stage-specific lensing strength. Stage changes now move the camera smoothly between five composed views; users can still orbit and zoom after the transition.
- Progress shown in the new screen reads the existing local progress record. Settings currently save interface text size.
- One Kokoro neural narration segment is bundled for the lensing scene. The other four stages have an explicit device SpeechSynthesis fallback. The app does not call Kokoro at runtime.
- The black-hole disk and lensing remain shader-based teaching approximations. They are not numerical ray tracing or validated physical simulation.
- Smartphone VR remains a side-by-side orientation fallback. Immersive WebXR headset support and physical device performance have not been verified.

## Not verified / remaining

- The current build was not visually inspected. Vite reported ready, but the isolated in-app browser could not connect to the local workspace server (`ERR_CONNECTION_REFUSED`); private-LAN navigation was blocked. The screenshot visible in the old tab was stale and was not used to validate the current UI. Route rendering and the new mobile layout therefore lack runtime verification.
- The Kokoro sample has not been independently auditioned for naturalness, pronunciation, pacing or consistent documentary-presenter quality.
- Four neural lesson segments, a hosted provider adapter, segment regeneration/cache invalidation and full caption timing remain outstanding. The public demo can rate-limit and its reliability is not guaranteed.
- Physical mobile/VR hardware, sensor permissions, WebXR sessions and headset comfort were not tested.

## Commands

```powershell
pnpm dev
pnpm test
pnpm build
```

In the managed environment used for this pass, `npm` was not on PATH. Local binaries worked directly with `node_modules/.bin/tsc.cmd`, `vite.cmd`, and Node's built-in test runner.
