---
name: forge-orchestration
description: Use when interpreting a production request, planning multi-tool workflows, tracking assets, or delivering outputs through the project-independent FORGE engine.
---
# FORGE orchestration

1. Inspect the active workspace, existing output and project instructions before planning.
2. Convert the request into a production spec: goal, deliverables, formats, constraints, tools and checks. Mark unknowns; use safe defaults unless they change the result materially.
3. Run the FORGE capability detector. Plan only capabilities that are installed and verified. Mark missing production stages as blocked or planned.
4. Prefer reusable workspace assets and procedural generation. Before acquisition, record source, creator, licence, attribution and integrity; reject unclear or incompatible licences.
5. Execute in small reproducible steps. Keep generated files in a named workspace run, preserve source files and avoid large redundant operations.
6. Validate actual outputs, not just process exit codes. Record commands, file paths, checks and limitations in the delivery report.
7. Keep FORGE project-independent: project-specific outputs belong in `WORKSPACES/<project>` and adapters must accept paths/configuration.

For this milestone, use `node forge.mjs run <request> --workspace <path>` for request interpretation and `node forge.mjs doctor` for local capability detection. Do not imply that planning has generated a deliverable.
