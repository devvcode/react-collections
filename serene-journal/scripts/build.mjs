import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const projectDirectory = process.cwd();
const exportScript = fileURLToPath(new URL("./export-static.mjs", import.meta.url));
const isWindows = process.platform === "win32";

function runStage(command, args, stageName) {
  console.log("\n[Serene build] " + stageName);

  const result = spawnSync(command, args, {
    cwd: projectDirectory,
    env: process.env,
    stdio: "inherit",
    shell: isWindows
  });

  if (result.error) {
    console.error("[Serene build] Could not start " + stageName + ":", result.error);
    process.exit(1);
  }

  if (result.status !== 0) {
    const reason = result.signal
      ? "terminated by signal " + result.signal
      : "exited with code " + result.status;
    console.error("[Serene build] FAILED: " + stageName + " " + reason + ".");
    process.exit(result.status || 1);
  }

  console.log("[Serene build] Completed: " + stageName);
}

runStage(
  "react-router",
  ["build", "--logLevel", "debug"],
  "React Router client build and static prerender (debug logging enabled)"
);
runStage(process.execPath, [exportScript], "Static export into the workspace dist folder");

console.log("\n[Serene build] All stages completed successfully.");
