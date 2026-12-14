/**
 * Regression tests for the Ingot launch contract.
 *
 * A synthetic fixture proves the validator fails loudly (exit 1 + a named
 * FAIL line) when an entry point is missing or renamed; a final case runs it
 * against this checkout. Nothing here reads or writes the vendored source
 * beyond the manifests the validator itself inspects.
 *
 * Usage: node --test scripts/rebrand/check-ingot-contract.test.mjs
 */
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { after, test } from "node:test";
import assert from "node:assert/strict";

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(here, "..", "..");
const script = join(here, "check-ingot-contract.mjs");
const fixtures = [];

after(() => {
  for (const dir of fixtures) rmSync(dir, { recursive: true, force: true });
});

function write(path, contents) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, typeof contents === "string" ? contents : `${JSON.stringify(contents, null, 2)}\n`);
}

function makeFixture() {
  const dir = mkdtempSync(join(tmpdir(), "ingot-contract-"));
  fixtures.push(dir);
  const ingot = join(dir, "windows", "ingot");
  write(join(dir, "arch", "windows.json"), {
    parts: [{ codename: "Ingot", alias: "Max", folder: "windows/ingot", contents: "fixture", status: "present" }],
    aliasResolve: { Max: "Ingot" },
  });
  write(join(ingot, "window.json"), { codename: "Ingot", alias: "Max", folder: "windows/ingot" });
  write(join(ingot, "package.json"), {
    name: "code-fusion",
    engines: { node: ">=24.0.0" },
    scripts: { "dev:desktop": "pnpm run dev:desktop:prod", "dev:desktop:prod": "node scripts/dev-desktop-env.mjs production" },
  });
  write(join(ingot, ".nvmrc"), "24");
  write(join(ingot, "pnpm-workspace.yaml"), "packages:\n  - packages/*\n  - apps/cli\n");
  write(join(ingot, "scripts", "dev-desktop-env.mjs"), "");
  write(join(ingot, "scripts", "build-desktop-agent-cli.mjs"), "");
  write(join(ingot, "packages", "desktop", "package.json"), {
    name: "@origin-ai/cf-desktop",
    scripts: { "dev:runtime": "concurrently tsup vite electron" },
  });
  write(join(ingot, "apps", "cli", "package.json"), { name: "cf-cli" });
  write(join(ingot, "apps", "cli", "packages", "cli", "package.json"), {
    name: "@origin-ai/cf-cli",
    main: "./dist/cf.cjs",
    bin: { cf: "./dist/cf.cjs" },
  });
  write(join(ingot, "apps", "cli", "packages", "cli", "src", "main.ts"), "");
  return dir;
}

function run(root) {
  return spawnSync(process.execPath, [script, root], { encoding: "utf8" });
}

test("a complete fixture passes", () => {
  const result = run(makeFixture());
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.match(result.stdout, /checks passed/);
});

test("a renamed dev:desktop entry point is a named failure", () => {
  const dir = makeFixture();
  write(join(dir, "windows", "ingot", "package.json"), {
    name: "code-fusion",
    engines: { node: ">=24.0.0" },
    scripts: { "dev:desktop": "pnpm run dev:desktop:prod" },
  });
  const result = run(dir);
  assert.equal(result.status, 1);
  assert.match(result.stdout, /FAIL {2}dev:desktop resolves to a command/);
  assert.match(result.stdout, /script "dev:desktop:prod" is missing/);
});

test("a missing @origin-ai/cf-desktop package is a named failure", () => {
  const dir = makeFixture();
  rmSync(join(dir, "windows", "ingot", "packages", "desktop"), { recursive: true, force: true });
  const result = run(dir);
  assert.equal(result.status, 1);
  assert.match(result.stdout, /FAIL {2}@origin-ai\/cf-desktop package exists/);
  assert.match(result.stdout, /missing windows\/ingot\/packages\/desktop\/package\.json/);
});

test("a missing cf bin is a named failure", () => {
  const dir = makeFixture();
  write(join(dir, "windows", "ingot", "apps", "cli", "packages", "cli", "package.json"), {
    name: "@origin-ai/cf-cli",
    main: "./dist/cf.cjs",
  });
  const result = run(dir);
  assert.equal(result.status, 1);
  assert.match(result.stdout, /FAIL {2}cf-cli declares the cf bin/);
});

test("this checkout passes", () => {
  const result = run(repoRoot);
  assert.equal(result.status, 0, result.stdout + result.stderr);
});
