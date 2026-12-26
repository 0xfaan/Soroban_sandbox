#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const major = Number(process.versions.node.split(".")[0]);
if (major < 18) {
  console.error(`Node.js >= 18 is required (found ${process.versions.node}).`);
  process.exit(1);
}

const npmCmd = process.platform === "win32" ? "npm.cmd" : "npm";
const installArgs = (dir) => (fs.existsSync(path.join(dir, "package-lock.json")) ? ["ci"] : ["install"]);

console.log("Installing root dependencies...");
const rootRes = spawnSync(npmCmd, installArgs(root), { stdio: "inherit", shell: process.platform === "win32" });
if (rootRes.status !== 0) process.exit(rootRes.status ?? 1);

const webDir = path.join(root, "web");
if (fs.existsSync(path.join(webDir, "package.json"))) {
  console.log("Installing dashboard dependencies (web/)...");
  const webRes = spawnSync(npmCmd, installArgs(webDir), {
    cwd: webDir,
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  if (webRes.status !== 0) process.exit(webRes.status ?? 1);
}

const tools = [
  ["docker", ["--version"], "Required for local --network standalone containers"],
  ["cargo", ["--version"], "Required to test/build Rust contracts under examples/contracts/"],
  ["soroban", ["--version"], "Required for deploy/run/contracts commands (or alias stellar CLI as soroban)"],
];

console.log("\nEnvironment check:");
for (const [cmd, args, note] of tools) {
  const res = spawnSync(cmd, args, { encoding: "utf-8", shell: process.platform === "win32" });
  if (res.status === 0) {
    const versionLine = (res.stdout || res.stderr || "").trim().split(/\r?\n/)[0];
    console.log(`  [ok] ${cmd}: ${versionLine}`);
  } else {
    console.log(`  [missing] ${cmd}: ${note}`);
  }
}

console.log("\nSetup complete. Run `npm test` to execute unit tests.");
