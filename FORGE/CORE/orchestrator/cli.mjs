import { resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { createProductionSpec, renderPlan } from "../task_planner/plan.mjs";
import { detectCapabilities } from "../capability_detector/detect.mjs";
import { runPlanningWorkflow } from "../workflow_engine/run.mjs";
import { validateGlb } from "../quality_engine/validate.mjs";

const forgeRoot = resolve(fileURLToPath(new URL("../..", import.meta.url)));
const blenderScript = resolve(forgeRoot, "ADAPTERS", "blender", "smoke_scene.py");

function usage() {
  return `FORGE commands:\n  node forge.mjs doctor\n  node forge.mjs plan <request>\n  node forge.mjs run <request> [--workspace path]\n  node forge.mjs smoke --output path.glb\n`;
}

function option(args, name, fallback) {
  const index = args.indexOf(name);
  return index >= 0 ? args[index + 1] : fallback;
}

export async function main(args) {
  const [command, ...rest] = args;
  if (command === "doctor") {
    console.log(JSON.stringify(detectCapabilities(), null, 2));
    return;
  }
  if (command === "plan") {
    const request = rest.join(" ");
    const spec = createProductionSpec(request);
    console.log(JSON.stringify(spec, null, 2));
    console.log(renderPlan(spec));
    return;
  }
  if (command === "run") {
    const workspace = option(rest, "--workspace", resolve(forgeRoot, "WORKSPACES", `task-${Date.now()}`));
    const request = rest.filter((part, index) => part !== "--workspace" && rest[index - 1] !== "--workspace").join(" ");
    const result = await runPlanningWorkflow(request, workspace);
    console.log(JSON.stringify({ workspace: result.workspace, status: result.report.status, requiredCapabilitiesReady: result.requiredCapabilitiesReady }, null, 2));
    return;
  }
  if (command === "smoke") {
    const output = option(rest, "--output", resolve(forgeRoot, "WORKSPACES", "smoke", "scene.glb"));
    const blender = detectCapabilities().blender;
    if (!blender.available) throw new Error("Blender was not found. Set FORGE_BLENDER to the executable path.");
    const run = spawnSync(blender.executable, ["--background", "--python", blenderScript, "--", "--output", resolve(output)], { encoding: "utf8", timeout: 120000 });
    process.stdout.write(run.stdout || "");
    process.stderr.write(run.stderr || "");
    if (run.error) throw run.error;
    if (run.status !== 0 || !String(run.stdout).includes("FORGE_GLB_OK")) throw new Error(`Blender adapter failed (status ${run.status}).`);
    const validation = await validateGlb(resolve(output));
    if (!validation.valid) throw new Error("Post-export GLB validation failed.");
    console.log(JSON.stringify({ status: "validated", output: resolve(output), ...validation }, null, 2));
    return;
  }
  console.log(usage());
  if (command && command !== "help" && command !== "--help") process.exitCode = 2;
}
