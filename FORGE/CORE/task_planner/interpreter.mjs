const domainRules = [
  ["anatomy", /\b(heart|anatom|organ|artery|vein|skeleton|muscle)\b/i],
  ["scientific-visualization", /\b(scientific|physics|black hole|molecule|visuali[sz]ation|simulation)\b/i],
  ["mechanical-modeling", /\b(engine|gear|piston|mechanical|mechanism|assembly)\b/i],
  ["architecture", /\b(architect|building|house|skyscraper|interior)\b/i],
  ["environments", /\b(city|environment|underwater|forest|landscape|spacecraft|space station)\b/i],
  ["characters", /\b(character|human|creature|person|avatar)\b/i],
  ["animation", /\b(animate|animation|motion|walk cycle|rig)\b/i],
  ["materials-textures", /\b(texture|material|shader|surface)\b/i],
  ["cad-engineering", /\b(cad|engineering|dimension|tolerance|manufactur)\b/i],
  ["game-assets", /\b(game asset|game-ready|unity|unreal)\b/i],
  ["interactive-applications", /\b(interactive|application|website|web app|vr|virtual reality)\b/i],
  ["media-production", /\b(video|audio|film|cinematic|soundtrack)\b/i],
  ["3d-modeling", /\b(model|3d|mesh|render|scene|asset)\b/i]
];

export function interpretRequest(request) {
  if (typeof request !== "string" || !request.trim()) throw new TypeError("Request must be non-empty text");
  const objective = request.trim();
  const domains = domainRules.filter(([, pattern]) => pattern.test(objective)).map(([domain]) => domain);
  if (domains.length === 0) domains.push("digital-production");
  const lower = objective.toLowerCase();
  const accuracy = /accurate|anatomical|scientific|engineering|medical-grade/.test(lower) ? "accuracy-sensitive; validate against domain references" : "visual quality inferred; validate suitability for intended use";
  const assetDomain = domains.some(d => ["3d-modeling", "anatomy", "environments", "architecture", "characters", "mechanical-modeling"].includes(d));
  const threeDimensionalIntent = /\b(3d|model|mesh|scene|environment|render|black hole|heart|spacecraft|city)\b/i.test(objective);
  const formats = /\bglb|gltf\b/i.test(objective) ? ["glb"] : assetDomain || (domains.includes("scientific-visualization") && threeDimensionalIntent) ? ["glb", "blend"] : ["project files"];
  return { objective, domains, deliverables: formats, qualityTarget: "balanced", accuracyRequirements: accuracy, assumptions: ["Use existing local tools and assets first", "Do not acquire external assets unless a permitted source and compatible licence are confirmed"] };
}
