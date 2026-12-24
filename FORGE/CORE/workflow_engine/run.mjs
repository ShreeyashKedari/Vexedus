import { createProductionSpec, renderPlan } from "../task_planner/plan.mjs";
import { detectCapabilities } from "../capability_detector/detect.mjs";
import { writePlanWorkspace } from "../delivery_engine/workspace.mjs";

export async function runPlanningWorkflow(request, workspace) {
  const spec = createProductionSpec(request);
  const capabilities = detectCapabilities();
  const requiredReady = spec.requiredCapabilities.every(capability => {
    if (capability.startsWith("blender:")) return capabilities.blender.available;
    return capability === "node:runtime" && capabilities.node.available;
  });
  const result = await writePlanWorkspace(workspace, spec, renderPlan(spec));
  return { ...result, requiredCapabilitiesReady: requiredReady };
}
