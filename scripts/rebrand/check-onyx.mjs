/**
 * Onyx (Studio) editor-seat smoke check.
 *
 * Reads `arch/windows.json` and `arch/layouts.json`, then verifies the configured
 * VS Code OSS source tree and the `Onyx.exe` launch contract without reading,
 * changing or rewriting anything inside the vendored source.
 *
 * The source tree and executable are git-ignored, so this command is meant to
 * run on a machine where the Onyx seat has been populated:
 *
 *   node scripts/rebrand/check-onyx.mjs
 *
 * Exit code 1 means at least one check failed; each failure names its exact path.
 */
import { readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const EXECUTABLE = "Onyx.exe";
const EXPECTED_ALIAS = "Studio";
const EXPECTED_FOLDER = "windows/onyx";
const EXPECTED_HOST_ID = "vscode-oss";
const EXPECTED_SOURCE = "SOURCE/vscode-main";
const EXPECTED_LAYOUT_ID = "studio";
const EXPECTED_LAYOUT_PART = "Onyx";

const DEFAULT_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");

function exists(path) {
  try {
    statSync(path);
    return true;
  } catch {
    return false;
  }
}

function isDirectory(path) {
  try {
    return statSync(path).isDirectory();
  } catch {
    return false;
  }
}

function readJson(root, relativePath) {
  return JSON.parse(readFileSync(join(root, relativePath), "utf8"));
}

function readText(root, relativePath) {
  return readFileSync(join(root, relativePath), "utf8");
}

/**
 * Run the Onyx smoke checks against a repository root.
 *
 * @param {{ root?: string }} [options]
 * @returns {{ root: string, checks: Array<{ ok: boolean, code: string, label: string, detail: string }>, failures: Array<{ code: string, label: string, detail: string }> }}
 */
export function checkOnyxSeat({ root = DEFAULT_ROOT } = {}) {
  const checks = [];
  const add = (ok, code, label, detail = "") => {
    checks.push({ ok, code, label, detail });
    return ok;
  };

  let registry;
  let layouts;
  try {
    registry = readJson(root, "arch/windows.json");
  } catch (error) {
    add(false, "registry-missing", "arch/windows.json is readable", error.message);
    return { root, checks, failures: checks.filter((check) => !check.ok) };
  }
  try {
    layouts = readJson(root, "arch/layouts.json");
  } catch (error) {
    add(false, "layouts-missing", "arch/layouts.json is readable", error.message);
    return { root, checks, failures: checks.filter((check) => !check.ok) };
  }

  const onyx = registry.parts?.find((part) => part.codename?.toLowerCase() === "onyx");
  if (!add(Boolean(onyx), "registry-onyx", "registry declares the Onyx part", onyx ? "" : "no part with codename 'Onyx'")) {
    return { root, checks, failures: checks.filter((check) => !check.ok) };
  }

  add(
    onyx.alias === EXPECTED_ALIAS,
    "registry-alias",
    `Onyx keeps alias ${EXPECTED_ALIAS}`,
    `alias=${JSON.stringify(onyx.alias)}`,
  );
  add(
    onyx.folder === EXPECTED_FOLDER,
    "registry-folder",
    `Onyx folder is ${EXPECTED_FOLDER}`,
    `folder=${JSON.stringify(onyx.folder)}`,
  );
  add(
    registry.aliasResolve?.[EXPECTED_ALIAS] === EXPECTED_LAYOUT_PART,
    "registry-alias-map",
    `${EXPECTED_ALIAS} resolves to Onyx`,
    `${EXPECTED_ALIAS}=${JSON.stringify(registry.aliasResolve?.[EXPECTED_ALIAS])}`,
  );

  const host = layouts.host;
  add(
    host?.id === EXPECTED_HOST_ID,
    "layout-host",
    `layout host is ${EXPECTED_HOST_ID}`,
    `host.id=${JSON.stringify(host?.id)}`,
  );

  const expectedSource = `${onyx.folder}/${EXPECTED_SOURCE}`;
  add(
    host?.source === expectedSource,
    "layout-source",
    `layout host source is ${expectedSource}`,
    `host.source=${JSON.stringify(host?.source)}`,
  );

  const studioLayout = layouts.layouts?.find((layout) => layout.id === EXPECTED_LAYOUT_ID);
  add(
    studioLayout?.part === EXPECTED_LAYOUT_PART,
    "layout-seat",
    `layout '${EXPECTED_LAYOUT_ID}' points at Onyx`,
    `part=${JSON.stringify(studioLayout?.part)}`,
  );

  const source = host?.source ?? expectedSource;
  const sourcePath = join(root, source);
  const sourcePresent = isDirectory(sourcePath);
  add(
    sourcePresent,
    "source-missing",
    `Onyx source tree exists at ${source}`,
    sourcePresent
      ? ""
      : `missing directory ${sourcePath}. Place VS Code OSS 1.147.0 at ${source}; SOURCE/ is git-ignored and this check never writes to it.`,
  );

  const exe = join(onyx.folder, EXECUTABLE);
  const exePath = join(root, exe);
  const exePresent = exists(exePath);
  add(
    exePresent,
    "executable-missing",
    `Onyx executable exists at ${exe}`,
    exePresent
      ? ""
      : `missing file ${exePath}. The launch contract starts ${EXECUTABLE} with ${onyx.folder} as its working directory; the retired build's executable is git-ignored.`,
  );

  let launch = "";
  try {
    launch = readText(root, "launcher/launch.ps1");
    add(true, "launch-script", "launcher/launch.ps1 is readable");
  } catch (error) {
    add(false, "launch-script", "launcher/launch.ps1 is readable", error.message);
  }

  if (launch) {
    add(
      launch.includes(`"${EXECUTABLE}"`),
      "launch-executable",
      `launch script starts ${EXECUTABLE}`,
      `launcher/launch.ps1 does not reference "${EXECUTABLE}"`,
    );
    add(
      !launch.includes("CodeFusion.exe"),
      "launch-retired-name",
      "launch script does not use the retired CodeFusion.exe name",
      "launcher/launch.ps1 still references CodeFusion.exe",
    );
    add(
      /Start-Process\s+-FilePath\s+\$exe\s+-WorkingDirectory\s+\$folder/.test(launch),
      "launch-working-directory",
      `launch script starts ${EXECUTABLE} with the seat folder as its working directory`,
      "launcher/launch.ps1 is missing: Start-Process -FilePath $exe -WorkingDirectory $folder",
    );
  }

  try {
    const identity = readJson(root, `${onyx.folder}/window.json`);
    add(
      identity.codename === EXPECTED_LAYOUT_PART &&
        identity.alias === EXPECTED_ALIAS &&
        identity.folder === onyx.folder,
      "window-identity",
      "Onyx window.json matches the registry identity",
      `codename=${JSON.stringify(identity.codename)} alias=${JSON.stringify(identity.alias)} folder=${JSON.stringify(identity.folder)}`,
    );
  } catch (error) {
    add(false, "window-identity", "Onyx window.json is readable", error.message);
  }

  return { root, checks, failures: checks.filter((check) => !check.ok) };
}

function main() {
  const result = checkOnyxSeat();
  for (const { ok, label, detail } of result.checks) {
    console.log(`${ok ? "PASS" : "FAIL"}  ${label}${!ok && detail ? `  (${detail})` : ""}`);
  }
  console.log(`\n${result.checks.length - result.failures.length}/${result.checks.length} checks passed`);
  if (result.failures.length > 0) {
    console.error(`Onyx smoke check failed at ${result.root}`);
    process.exitCode = 1;
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
