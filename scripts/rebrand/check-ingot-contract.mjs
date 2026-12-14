/**
 * Ingot (ZCode) seat launch contract.
 *
 * Read-only: it inspects the registry entry and the manifest files of the
 * vendored ZCode tree (package.json, pnpm-workspace.yaml, .nvmrc). It never
 * edits, copies, builds or reformats the vendor source.
 *
 * The contract the launcher relies on:
 *
 *   code-fusion   root package of windows/ingot; `pnpm dev:desktop` starts the
 *                 desktop dev stack:
 *                   dev:desktop -> dev:desktop:prod
 *                     -> node scripts/dev-desktop-env.mjs production
 *                        -> @origin-ai/cf-desktop (pre-dev, dev:runtime)
 *   @origin-ai/cf-*  every workspace package under packages/ uses this prefix;
 *                    @origin-ai/cf-desktop is the window the launcher starts.
 *   cf-cli        apps/cli is `cf-cli`; apps/cli/packages/cli is
 *                 `@origin-ai/cf-cli`, bin `cf` -> ./dist/cf.cjs (built
 *                 artifact; the tracked source entry is src/main.ts).
 *
 * Missing or renamed entry points fail here with the exact path and expected
 * value instead of surfacing later as a silent launch failure.
 *
 * Usage: node scripts/rebrand/check-ingot-contract.mjs [repo-root]
 * Exit code 1 when any part of the contract is broken.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = process.argv[2]
  ? resolve(process.argv[2])
  : resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
const ingotFolder = "windows/ingot";
const ingotRoot = join(root, ingotFolder);

const checks = [];
const check = (label, ok, detail = "", hint = "") => checks.push({ label, ok: Boolean(ok), detail, hint });

const rel = (path) => (path.startsWith(root) ? path.slice(root.length + 1) : path);

function readJson(path) {
  if (!existsSync(path)) return { ok: false, error: `missing ${rel(path)}` };
  try {
    return { ok: true, value: JSON.parse(readFileSync(path, "utf8")) };
  } catch (error) {
    return { ok: false, error: `${rel(path)} does not parse: ${error.message}` };
  }
}

function readText(path) {
  return existsSync(path) ? readFileSync(path, "utf8") : "";
}

// ---- registry -------------------------------------------------------------
const registry = readJson(join(root, "arch", "windows.json"));
if (!registry.ok) {
  console.error(`FAIL  registry  (${registry.error})`);
  process.exit(1);
}
const ingot = registry.value.parts.find((part) => part.codename.toLowerCase() === "ingot");
check("registry has an Ingot part", ingot, ingot ? "found" : "missing from arch/windows.json parts[]", "add the Ingot record to arch/windows.json");
check("Ingot folder is windows/ingot", ingot?.folder === ingotFolder, `registry=${ingot?.folder ?? "n/a"}`, "arch/windows.json parts[].folder must point at the seat folder");
check("Ingot alias is Max", ingot?.alias === "Max", `registry=${ingot?.alias ?? "n/a"}`, "the ladder assigns Max -> Ingot");
check("Max resolves to Ingot", registry.value.aliasResolve?.Max === "Ingot", `aliasResolve.Max=${registry.value.aliasResolve?.Max ?? "n/a"}`, "arch/windows.json aliasResolve must map Max -> Ingot");
check("Ingot status is present", ingot?.status === "present", `registry=${ingot?.status ?? "n/a"}`, "a startable seat must be present, not empty");
check("Ingot seat folder exists", existsSync(ingotRoot), ingotFolder, "check out the seat or mark it local-only in the gate");

const windowJson = readJson(join(ingotRoot, "window.json"));
check(
  "Ingot window.json matches the registry",
  windowJson.ok && windowJson.value.codename === ingot?.codename && windowJson.value.folder === ingot?.folder && windowJson.value.alias === ingot?.alias,
  windowJson.ok ? `codename=${windowJson.value.codename} alias=${windowJson.value.alias} folder=${windowJson.value.folder}` : windowJson.error,
  "regenerate derived files with node scripts/rebrand/sync-window-json.mjs",
);

// ---- root package: code-fusion --------------------------------------------
const rootPkg = readJson(join(ingotRoot, "package.json"));
check("Ingot package.json exists and parses", rootPkg.ok, rootPkg.ok ? `${ingotFolder}/package.json` : rootPkg.error, "the launcher reads this manifest before starting Ingot");
const pkg = rootPkg.value ?? {};
check("root package is code-fusion", pkg.name === "code-fusion", `name=${pkg.name ?? "n/a"}`, "the Ingot seat is the code-fusion monorepo");
check("root package declares engines.node", Boolean(pkg.engines?.node), `engines.node=${pkg.engines?.node ?? "missing"}`, "document the required Node line in windows/ingot/package.json");
check(".nvmrc pins the Node line", existsSync(join(ingotRoot, ".nvmrc")), `${ingotFolder}/.nvmrc`, "keep the Node pin with the vendored tree");

const scripts = pkg.scripts ?? {};
function resolveScriptChain(name) {
  const chain = [];
  let current = name;
  for (let depth = 0; depth < 5; depth += 1) {
    const command = scripts[current];
    if (typeof command !== "string") {
      return { ok: false, chain, reason: `script "${current}" is missing` };
    }
    chain.push(current);
    const delegated = /^pnpm run ([\w:.-]+)$/.exec(command.trim());
    if (!delegated) return { ok: true, chain, leaf: command.trim() };
    current = delegated[1];
  }
  return { ok: false, chain, reason: "script chain does not terminate" };
}

const devChain = resolveScriptChain("dev:desktop");
check(
  "dev:desktop resolves to a command",
  devChain.ok,
  devChain.ok ? `${devChain.chain.join(" -> ")} => ${devChain.leaf}` : devChain.reason,
  "launch.ps1 starts Ingot with `pnpm dev:desktop`",
);
const leafNodeScript = devChain.ok ? /^node (\S+)/.exec(devChain.leaf)?.[1] : undefined;
check("dev:desktop runs scripts/dev-desktop-env.mjs", leafNodeScript === "scripts/dev-desktop-env.mjs", `node script=${leafNodeScript ?? "n/a"}`, "the desktop dev launcher is windows/ingot/scripts/dev-desktop-env.mjs");
check("scripts/dev-desktop-env.mjs exists", existsSync(join(ingotRoot, "scripts", "dev-desktop-env.mjs")), `${ingotFolder}/scripts/dev-desktop-env.mjs`, "restore the entry point or update the contract");

// ---- workspace: pnpm + @origin-ai/cf-* -------------------------------------
const workspace = readText(join(ingotRoot, "pnpm-workspace.yaml"));
check("pnpm-workspace.yaml exists", Boolean(workspace), `${ingotFolder}/pnpm-workspace.yaml`, "the monorepo is a pnpm workspace");
check("workspace includes packages/*", /^\s*-\s*packages\/\*\s*$/m.test(workspace), "packages/*", "add the glob back to windows/ingot/pnpm-workspace.yaml");
check("workspace includes apps/cli", /^\s*-\s*apps\/cli\s*$/m.test(workspace), "apps/cli", "add the glob back to windows/ingot/pnpm-workspace.yaml");

const desktopPkg = readJson(join(ingotRoot, "packages", "desktop", "package.json"));
const desktop = desktopPkg.value ?? {};
check("@origin-ai/cf-desktop package exists", desktopPkg.ok && desktop.name === "@origin-ai/cf-desktop", desktopPkg.ok ? `name=${desktop.name}` : desktopPkg.error, "the launcher starts the desktop window from packages/desktop");
check("@origin-ai/cf-desktop has dev:runtime", Boolean(desktop.scripts?.["dev:runtime"]), `scripts.dev:runtime=${desktop.scripts?.["dev:runtime"] ?? "missing"}`, "dev-desktop-env.mjs ends with `pnpm --filter @origin-ai/cf-desktop dev:runtime`");
check("scripts/build-desktop-agent-cli.mjs exists", existsSync(join(ingotRoot, "scripts", "build-desktop-agent-cli.mjs")), `${ingotFolder}/scripts/build-desktop-agent-cli.mjs`, "dev-desktop-env.mjs builds the desktop agent CLI before starting");

const packagesDir = join(ingotRoot, "packages");
const packageDirs = existsSync(packagesDir)
  ? readdirSync(packagesDir, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort()
  : [];
const manifests = packageDirs
  .map((name) => ({ name, ...readJson(join(packagesDir, name, "package.json")) }))
  .filter((manifest) => manifest.ok);
const badNames = manifests.filter((manifest) => !/^@origin-ai\/cf-/.test(manifest.value.name));
check(
  "every packages/* manifest is @origin-ai/cf-*",
  manifests.length > 0 && badNames.length === 0,
  badNames.length ? badNames.map((manifest) => `${manifest.name}=${manifest.value.name}`).join(", ") : `${manifests.length} packages`,
  "workspace packages share the @origin-ai/cf- prefix",
);

// ---- cf-cli ---------------------------------------------------------------
const cliWorkspacePkg = readJson(join(ingotRoot, "apps", "cli", "package.json"));
check("apps/cli is cf-cli", cliWorkspacePkg.ok && cliWorkspacePkg.value.name === "cf-cli", cliWorkspacePkg.ok ? `name=${cliWorkspacePkg.value.name}` : cliWorkspacePkg.error, "the CLI workspace keeps its name for build:sea / release");

const cliPkg = readJson(join(ingotRoot, "apps", "cli", "packages", "cli", "package.json"));
const cli = cliPkg.value ?? {};
check("apps/cli/packages/cli is @origin-ai/cf-cli", cliPkg.ok && cli.name === "@origin-ai/cf-cli", cliPkg.ok ? `name=${cli.name}` : cliPkg.error, "the CLI package is @origin-ai/cf-cli");
check("cf-cli declares the cf bin", typeof cli.bin?.cf === "string", `bin.cf=${cli.bin?.cf ?? "missing"}`, "the published command is `cf`");
check("cf-cli main matches the cf bin", typeof cli.main === "string" && cli.main === cli.bin?.cf, `main=${cli.main ?? "n/a"} bin.cf=${cli.bin?.cf ?? "n/a"}`, "main and bin must point at the same built file");
check("cf-cli source entry exists", existsSync(join(ingotRoot, "apps", "cli", "packages", "cli", "src", "main.ts")), `${ingotFolder}/apps/cli/packages/cli/src/main.ts`, "the tracked entry is src/main.ts; dist/cf.cjs is a build artifact");

// ---- report ---------------------------------------------------------------
let failed = 0;
for (const { label, ok, detail, hint } of checks) {
  console.log(`${ok ? "PASS" : "FAIL"}  ${label}${detail ? `  (${detail})` : ""}`);
  if (!ok) {
    failed += 1;
    if (hint) console.log(`      hint: ${hint}`);
  }
}
console.log(`\n${checks.length - failed}/${checks.length} checks passed`);
if (failed > 0) {
  console.log("Ingot launch contract is broken. Fix the named entry point (or the registry), not the vendored source.");
}
process.exitCode = failed === 0 ? 0 : 1;
