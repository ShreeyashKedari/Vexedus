# VEXEDUS project instructions

## Product

VEXEDUS (Virtual Experiential Education System) teaches through the sequence Experience → Discover → Understand → Apply → Verify. The current flagship lesson is *Beyond the Event Horizon*. Preserve the existing learning flow and distinguish Study Mode from the phone Exploration fallback.

## Technology and conventions

- Frontend: React 18, TypeScript 5, Vite 6, Three.js 0.171, React Three Fiber 8, Drei, KaTeX, and lucide-react. Package manager: pnpm.
- Keep modules focused and follow existing TypeScript/React patterns. Keep science and state logic testable outside React when practical. Do not add packages unless existing tools cannot solve the requirement.
- Keep API credentials server-side. `.env.example` is safe to commit; real `.env` files must remain ignored.
- Existing check commands: `pnpm test`, `pnpm build`; local development: `pnpm dev`.

## Scientific accuracy

- Use SI units and validated equations. State model assumptions where relevant.
- Schwarzschild results assume a non-rotating, uncharged black hole. The horizon is a causal boundary, not a surface.
- Clearly label artistic lensing, disk, and horizon visuals. Do not present shader imagery as physical ray tracing or observation.
- Keep scientific outputs linked to learner controls. If a visualization normalizes scale, explain that separately from the calculation.

## Performance and accessibility

- Support mobile browsers and the existing Mobile VR, Balanced, and High detail presets. Keep shader, geometry, pixel ratio, and animation costs bounded for phones.
- Reduced motion, permission handling, recentering, gaze dwell, keyboard access, and safe exit matter. WebXR and sensor availability must be detected and described accurately.
- Inspect the browser output and console for visual or shader changes; a successful TypeScript build does not prove GLSL compiled.

## Assets and licensing

- Prefer original procedural or Blender-generated assets. Do not add external art without recording a licence that permits intended use.
- Keep Blender automation reproducible and exports lean. Do not install Blender or other tools when already installed or unnecessary.

## Resource-conscious work

- Make only the changes requested. Do not generate broad asset collections, install unrelated dependencies, or run repeated test suites without cause.
- Run the smallest relevant checks, report actual outcomes, and disclose unavailable hardware/services. For detailed 3D workflows, use `.agents/skills/vexedus-3d-production/SKILL.md`.
