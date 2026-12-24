# TTS provider notes

Checked for the VEXEDUS black-hole sample on 2026-12-23.

## Kokoro-82M

- The author’s model card describes Kokoro as an 82M open-weight English TTS model with Apache-2.0 weights: <https://huggingface.co/hexgrad/Kokoro-82M>.
- The author’s public Space exposes a Gradio `/generate` endpoint and states that reliability is not guaranteed and Hugging Face/Gradio may rate-limit it: <https://huggingface.co/spaces/hexgrad/Kokoro-TTS>.
- The sample in `public/audio/kokoro-black-hole-intro.wav` was generated with the Space’s default Heart voice and speed 1. The tested request completed without a credential or charge. This describes one demo request, not a promise of free or available hosted inference.
- The provider’s interface was not integrated into the app. VEXEDUS ships this one cached segment; no runtime request, secret, or model download is required. Other lesson segments are clearly marked as not yet generated.
- The model card’s API price note is explicitly dated April 2025 and cites external market rates. Treat it as historical context, not a current quote: it reports below US$1 per million input characters.

## Alternatives considered

- Qwen3-TTS source repository lists Apache-2.0 and open weights: <https://github.com/QwenLM/Qwen3-TTS>. No genuinely free hosted inference path was verified for this task.
- OpenMOSS MOSS-TTS model cards list Apache-2.0, but the flagship model variants described there include 1.7B and 8B parameter sizes: <https://huggingface.co/OpenMOSS-Team/MOSS-TTS>. No free hosted inference path was verified.

## Decision

Use the small Kokoro sample as the first static narration segment. Keep inference and file provenance in the manifest. Add a hosted provider adapter only after a stable endpoint, availability/price terms, and a real end-to-end request have been established. Do not silently substitute browser speech for missing neural segments.
