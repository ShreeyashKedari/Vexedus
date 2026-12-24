# Architecture

## Boundaries

- `CORE/orchestrator`: command entry and sequencing.
- `CORE/task_planner`: domain classification and production-spec construction.
- `CORE/capability_detector`: runtime tool discovery and version checks.
- `CORE/workflow_engine`: records workflow phases and executes only known adapters.
- `CORE/resource_manager`: local metadata and licence gates; remote acquisition is disabled until a source adapter is configured.
- `CORE/quality_engine`: deliverable file and metadata validation.
- `CORE/delivery_engine`: workspace output and run-report writing.
- `ADAPTERS/blender`: isolated Blender CLI adapter and smoke-scene script.
- `SKILLS`: future domain workflows; these must depend on contracts, not VEXEDUS paths.
- `LIBRARY`: shared metadata/index location. Large binaries stay outside core source.
- `WORKSPACES`: per-request outputs and logs.
- `TESTS`: Node built-in unit and orchestration tests.

The request path is: interpret → plan → detect capabilities → inspect local resource metadata → execute supported adapter(s) → validate → write a report. The core passes structured specs to adapters. Adapter failures are recorded and do not get reported as successful delivery.

## Production spec

Each task includes a stable ID, original objective, inferred domains, deliverables, quality and accuracy notes, defaults, required capabilities, and checks. Nonessential omissions use defaults; high-impact unknowns remain explicit in the spec instead of being silently guessed.

## Resource and security model

Resource records distinguish generated, CC0, public-domain, and attribution licences. The resource manager refuses automatic use of unknown or incompatible licences. No internet adapter is enabled. Future adapters must use documented access, preserve provenance, verify file integrity, and never bypass authentication, paywalls, or rate limits. Downloaded scripts are data and are never executed.

## Current status

Implemented: request classification across common digital production domains; portable production specs; deterministic plans; Blender and Node capability detection; workspace manifests/reports; licence metadata gate; Blender smoke export and re-import validation; tests.

Not implemented: arbitrary domain generators, remote repository adapters, semantic asset similarity, CAD/character/animation integrations, full asset catalogue/search/versioning, visual preview QA, renderer integrations, or medical-grade anatomical modelling. The Blender smoke scene is an adapter check, not a production asset.

## Extension contracts

Add an adapter with a capability declaration, input spec validation, controlled outputs, explicit exit/result state, and post-run quality checks. Add source adapters independently and default them off. Add skills with activation metadata, workflow, tool requirements, quality gates, and only valuable reusable scripts. Keep third-party file sizes, licences, and attribution in asset metadata.
