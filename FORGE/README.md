# FORGE

FORGE is an independent, resource-conscious foundation for planning and executing digital production workflows. It currently interprets natural-language requests into portable production specs, detects local tools, writes workspace run plans, validates resource licence metadata, and runs a Blender GLB smoke workflow.

The current version is a foundation, not a universal asset generator. Domain-specific generation and permitted source adapters can be added without coupling them to projects or to the core planner. No network resource acquisition is enabled by default.

## Requirements

- Node.js 20 or later; no npm dependencies.
- Blender 4.0 or later only for the Blender smoke adapter. FORGE discovers Blender from `FORGE_BLENDER`, PATH, and common Windows install locations.

## Commands

From the `FORGE` directory:

```powershell
node forge.mjs doctor
node forge.mjs plan "Create a realistic black hole visualization"
node forge.mjs run "Create a realistic black hole visualization" --workspace WORKSPACES/black-hole-study
node forge.mjs smoke --output WORKSPACES/smoke/scene.glb
node --test TESTS/*.test.mjs
```

`plan` prints a production specification and workflow plan. `run` writes a request-specific specification, plan, empty asset manifest, and execution report to the selected workspace. It does not invent a generator or acquire resources for a domain that has no adapter yet. `smoke` creates and reimports a tiny camera, light, and cube GLB to verify Blender automation and export.

## Configuration

- `CONFIG/settings.json` contains relative workspace and library locations.
- `CONFIG/tool_registry.json` contains executable overrides. Runtime detection still checks the live environment.
- `CONFIG/source_registry.json` starts with no remote sources enabled. Add a source only after checking its documented access method and licence metadata.

Read `ARCHITECTURE.md` for boundaries and current implementation status.
