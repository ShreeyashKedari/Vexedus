const reusableLicences = new Set(["CC0", "public-domain", "CC-BY", "generated"]);

export function validateAssetRecord(record) {
  const required = ["id", "name", "category", "licence", "source", "filePath", "format"];
  const missing = required.filter(key => typeof record?.[key] !== "string" || !record[key].trim());
  if (missing.length) return { valid: false, reusable: false, missing };
  return { valid: true, reusable: reusableLicences.has(record.licence), missing: [], attributionRequired: record.licence === "CC-BY" || record.licence === "CC-BY-SA" };
}

export function filterReusableAssets(records) {
  return records.filter(record => validateAssetRecord(record).reusable);
}
