import { interpretRequest } from "./interpreter.mjs";

export function createProductionSpec(request, { id = `forge-${Date.now()}`, targetPlatform = "not specified" } = {}) {
  const interpreted = interpretRequest(request);
  const requiresBlender = interpreted.deliverables.includes("glb") || interpreted.deliverables.includes("blend");
  return {
    schemaVersion: 1,
    id,
    createdAt: new Date().toISOString(),
    objective: interpreted.objective,
    domains: interpreted.domains,
    deliverables: interpreted.deliverables,
    qualityTarget: interpreted.qualityTarget,
    scale: "infer from task; record any assumption before generation",
    targetPlatform,
    accuracyRequirements: interpreted.accuracyRequirements,
    requiredCapabilities: requiresBlender ? ["blender:background", "blender:gltf-export"] : ["node:runtime"],
    assumptions: interpreted.assumptions,
    validation: ["output integrity", "format-specific checks", "accuracy and licence claims match evidence"]
  };
}

export function renderPlan(spec) {
  const rows = [
    `# Production plan: ${spec.id}`, "", `**Objective:** ${spec.objective}`, "",
    `**Domains:** ${spec.domains.join(", ")}`, `**Deliverables:** ${spec.deliverables.join(", ")}`,
    `**Quality:** ${spec.qualityTarget}`, `**Accuracy:** ${spec.accuracyRequirements}`, "",
    "## Workflow", "", "1. Understand and classify the request.", "2. Inspect available local tools and reusable assets.",
    "3. Confirm provenance and licence before using any acquired resource.", "4. Select an implemented adapter; do not invent capabilities.",
    "5. Generate and process outputs in the request workspace.", "6. Run format and domain quality checks.", "7. Deliver files with a truthful status report.", "",
    "## Current adapter availability", "", "Only the Blender smoke adapter is implemented. Domain production adapters are not available yet; generation must remain pending until a suitable adapter is added.", ""
  ];
  return rows.join("\n");
}
