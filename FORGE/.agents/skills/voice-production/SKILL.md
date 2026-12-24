---
name: voice-production
description: Use when planning, generating, segmenting, caching, captioning or evaluating narration for a FORGE or VEXEDUS production.
---
# Voice production workflow

- Check model and weight licence separately from hosted inference terms, provider price, quotas, availability and data handling. Do not equate open weights with free hosting.
- Use a provider adapter with explicit model, voice, language, segment identifier, cache key and timeout. Keep credentials in environment or secure storage; never ship them to browser code.
- Write narration in short scene-aligned segments. Preserve exact text with each asset and regenerate only a selected segment.
- Store generated audio with source/model/licence metadata and validate that it decodes and plays. Cache by model, voice, text and generation settings.
- Captions must follow the active segment and provide a manual transcript. Handle loading, provider errors, autoplay rejection and offline state.
- Audition generated audio for naturalness, clarity, emphasis, pronunciation, pacing and narrator consistency. Do not report a provider operational until an actual sample has played and been inspected.
- Do not silently switch to browser speech synthesis when neural inference fails. Offer an explicit retry or clearly labelled alternative.
