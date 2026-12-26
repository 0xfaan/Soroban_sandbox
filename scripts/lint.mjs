#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const jsRoots = ["src", "test", "integration", "scripts"];
const jsonFiles = [
  "package.json",
  "web/package.json",
  ".devcontainer/devcontainer.json",
  "examples/sandbox.config.json",
  "examples/scenario.example.json",
  "examples/token.scenario.json",
];

function collectFiles(dir, exts) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".git" || entry.name === "dist" || entry.name === "target") {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...collectFiles(full, exts));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      out.push(full);
    }
  }
  return out;
}

let errors = 0;

const jsFiles = [
  ...jsRoots.flatMap((dir) => collectFiles(path.join(root, dir), [".js", ".mjs"])),
  path.join(root, "web", "vite.config.js"),
].filter((f) => fs.existsSync(f));

for (const file of jsFiles) {
  const res = spawnSync(process.execPath, ["--check", file], { encoding: "utf-8" });
  if (res.status !== 0) {
    console.error(`Syntax error in ${path.relative(root, file)}:\n${res.stderr}`);
    errors += 1;
  }
}

for (const rel of jsonFiles) {
  const full = path.join(root, rel);
  if (!fs.existsSync(full)) continue;
  try {
    JSON.parse(fs.readFileSync(full, "utf-8"));
  } catch (err) {
    console.error(`Invalid JSON in ${rel}: ${err.message}`);
    errors += 1;
  }
}

const textFiles = collectFiles(root, [".js", ".mjs", ".jsx", ".json", ".md", ".yml", ".yaml", ".rs"]);
const markerRegex = /^(<<<<<<< |=======$|>>>>>>> )/m;
for (const file of textFiles) {
  const content = fs.readFileSync(file, "utf-8");
  if (markerRegex.test(content)) {
    console.error(`Merge conflict marker detected in ${path.relative(root, file)}`);
    errors += 1;
  }
}

if (errors > 0) {
  console.error(`Lint failed with ${errors} error(s).`);
  process.exit(1);
}

console.log(`Lint passed (${jsFiles.length} JS files, ${jsonFiles.length} JSON files checked).`);
