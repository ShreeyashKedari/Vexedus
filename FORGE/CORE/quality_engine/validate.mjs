import { readFile } from "node:fs/promises";

export async function validateGlb(filePath) {
  const data = await readFile(filePath);
  if (data.length < 20) return { valid: false, checks: ["minimum-length-failed"] };
  const magic = data.toString("ascii", 0, 4);
  const version = data.readUInt32LE(4);
  const declaredLength = data.readUInt32LE(8);
  const firstChunkLength = data.readUInt32LE(12);
  const firstChunkType = data.toString("ascii", 16, 20);
  const valid = magic === "glTF" && version === 2 && declaredLength === data.length && firstChunkType === "JSON" && firstChunkLength <= data.length - 20;
  return { valid, bytes: data.length, version, checks: valid ? ["glb2-header", "declared-length", "json-chunk"] : ["glb-header-or-chunk-failed"] };
}
