# Voice system

## Kokoro neural segment

`NarrationControls` plays the bundled 14-second Kokoro-82M segment for the lensing scene. The audio is static and served by Vite; playback does not call an inference service or require an API key. Captions show the exact segment transcript. The app currently has no generated neural audio for the other four lesson stages.

The audio and source details are in `public/audio/voice-manifest.json`. The file was generated from the author's Hugging Face Space with the default Heart voice. The model card lists Apache-2.0 weights, while the public demo warns that service availability is not guaranteed and rate limits may apply. A public demo completing one request does not establish a reliable production host or a continuing free inference plan. See [FORGE voice-provider notes](./FORGE/.agents/skills/voice-production/references/tts-provider-notes.md).

The remaining stages clearly offer browser SpeechSynthesis only as an optional device-voice fallback. It is not selected automatically. The bundled sample has been checked for WAV integrity and player startup; naturalness, pronunciation, pacing and presenter quality have not been independently auditioned.

## Optional live instructor

`LiveInstructor` is a separate feature. It starts only after the learner presses **Start live voice**, requests microphone permission and sends audio through the local Vite middleware to the configured provider. Keys remain server-side and may incur provider charges. The feature was not called in this setup. Do not treat it as a replacement for the scene-aligned Kokoro narration or claim it works without an actual credential-backed request.

## Remaining voice work

- Generate and validate four additional Kokoro segments from the lesson scripts.
- Add a documented segment regeneration/import workflow with per-segment provenance and cache invalidation.
- Confirm hosting terms and availability before implementing a live Kokoro inference adapter.
- Audition each scene clip for narrator consistency, scientific pronunciation, pacing, clarity and naturalness.
- Synchronize captions at sentence/segment boundaries; the current static clip caption is the full segment transcript.
