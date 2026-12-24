import { main } from "./CORE/orchestrator/cli.mjs";

main(process.argv.slice(2)).catch(error => {
  console.error(`FORGE_ERROR: ${error.message}`);
  process.exitCode = 1;
});
