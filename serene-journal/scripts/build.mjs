import { spawnSync } from "node:child_process";
import { writeSync } from "node:fs";
import { fileURLToPath } from "node:url";

const projectDirectory = process.cwd();
const exportScript = fileURLToPath(new URL("./export-static.mjs", import.meta.url));
const isWindows = process.platform === "win32";

function writeCapturedOutput(fd, value) {
  if (!value) return;
  const buffer = Buffer.isBuffer(value) ? value : Buffer.from(String(value));
  let offset = 0;
  while (offset < buffer.length) {
    offset += writeSync(fd, buffer, offset, buffer.length - offset);
  }
}

function runStage(command, args, stageName) {
  console.log("\n[Serene build] " + stageName);
  console.log("[Serene build] Command: " + command + " " + args.join(" "));
  console.log("[Serene build] Working directory: " + projectDirectory);

  const childEnv = {
    ...process.env,
    FORCE_COLOR: "0"
  };

  // Do not force Vite's DEBUG namespace: it dumps large internal config
  // objects to stderr and obscures the actual build error in hosted logs.
  delete childEnv.DEBUG;

  const result = spawnSync(command, args, {
    cwd: projectDirectory,
    env: childEnv,
    encoding: "utf8",
    maxBuffer: 32 * 1024 * 1024,
    stdio: ["inherit", "pipe", "pipe"],
    shell: isWindows
  });

  writeCapturedOutput(1, result.stdout);
  writeCapturedOutput(2, result.stderr);

  if (result.error) {
    console.error("[Serene build] Could not start " + stageName + ":");
    console.error(result.error.stack || result.error);
    process.exit(1);
  }

  if (result.status !== 0) {
    const reason = result.signal
      ? "terminated by signal " + result.signal
      : "exited with code " + result.status;

    console.error("[Serene build] FAILED: " + stageName + " " + reason + ".");
    console.error("[Serene build] Child stdout bytes: " + Buffer.byteLength(result.stdout || ""));
    console.error("[Serene build] Child stderr bytes: " + Buffer.byteLength(result.stderr || ""));
    process.exit(result.status || 1);
  }

  console.log("[Serene build] Completed: " + stageName);
}

// Use React Router's default log level. Normal build output includes errors
// without dumping the full Vite configuration object.
runStage(
  "react-router",
  ["build"],
  "React Router client build and static prerender"
);
runStage(process.execPath, [exportScript], "Static export into the workspace dist folder");

console.log("\n[Serene build] All stages completed successfully.");
