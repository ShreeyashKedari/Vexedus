import { existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { delimiter, join } from "node:path";

const windowsCandidates = [
  "C:\\Program Files\\Blender Foundation\\Blender 5.3\\blender.exe",
  "C:\\Program Files\\Blender Foundation\\Blender 4.5\\blender.exe",
  "C:\\Program Files\\Blender Foundation\\Blender 4.4\\blender.exe",
  "C:\\Program Files\\Blender Foundation\\Blender 4.3\\blender.exe",
  "C:\\Program Files\\Blender Foundation\\Blender 4.2\\blender.exe",
  "C:\\Program Files\\Blender Foundation\\Blender 4.1\\blender.exe",
  "C:\\Program Files\\Blender Foundation\\Blender 4.0\\blender.exe"
];

function pathCandidates(command) {
  return (process.env.PATH || "").split(delimiter).filter(Boolean).map(folder => join(folder, process.platform === "win32" ? `${command}.exe` : command));
}

export function detectCapabilities({ blenderOverride = process.env.FORGE_BLENDER, candidates = windowsCandidates } = {}) {
  const blenderPath = [blenderOverride, ...pathCandidates("blender"), ...candidates].filter(Boolean).find(existsSync) ?? null;
  const blender = blenderPath ? spawnSync(blenderPath, ["--version"], { encoding: "utf8", timeout: 15000 }) : null;
  const versionOutput = blender?.stdout || "";
  const version = versionOutput.match(/^Blender\s+([^\r\n]+)/m)?.[1] ?? null;
  return {
    node: { available: true, version: process.version, executable: process.execPath },
    blender: { available: Boolean(blenderPath && blender?.status === 0), executable: blenderPath, version, pathLookup: Boolean(pathCandidates("blender").find(existsSync)) },
    adapters: { blenderSmoke: Boolean(blenderPath && blender?.status === 0), remoteSources: false, cad: false, imageGeneration: false }
  };
}
