import test from "node:test";
import assert from "node:assert/strict";
import { interpretRequest } from "../CORE/task_planner/interpreter.mjs";
import { createProductionSpec, renderPlan } from "../CORE/task_planner/plan.mjs";
import { validateAssetRecord, filterReusableAssets } from "../CORE/resource_manager/registry.mjs";

test("interprets multi-domain request without losing its objective", () => {
  const result = interpretRequest("Create an anatomically detailed heart model for a scientific visualization");
  assert.match(result.objective, /heart model/);
  assert.ok(result.domains.includes("anatomy"));
  assert.ok(result.domains.includes("scientific-visualization"));
  assert.match(result.accuracyRequirements, /validate/);
});

test("builds portable specs and labels adapter limits", () => {
  const spec = createProductionSpec("Create a realistic black hole visualization", { id: "fixture" });
  assert.equal(spec.id, "fixture");
  assert.ok(spec.requiredCapabilities.includes("blender:background"));
  assert.match(renderPlan(spec), /Only the Blender smoke adapter is implemented/);
});

test("requires provenance and rejects unknown asset licences", () => {
  assert.equal(validateAssetRecord({ id: "x", name: "X", category: "mesh", licence: "unknown", source: "site", filePath: "x.glb", format: "glb" }).reusable, false);
  assert.equal(validateAssetRecord({ id: "x", name: "X", category: "mesh", licence: "CC-BY", source: "site", filePath: "x.glb", format: "glb" }).attributionRequired, true);
  assert.equal(validateAssetRecord({ id: "sa", name: "SA", category: "mesh", licence: "CC-BY-SA", source: "site", filePath: "sa.glb", format: "glb" }).reusable, false);
  assert.equal(filterReusableAssets([{ id: "1", name: "a", category: "mesh", licence: "CC0", source: "local", filePath: "a.glb", format: "glb" }]).length, 1);
});
