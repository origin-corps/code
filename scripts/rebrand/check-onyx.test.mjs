import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { checkOnyxSeat } from "./check-onyx.mjs";

const SOURCE = "windows/onyx/SOURCE/vscode-main";

function makeFixture({ source = true, executable = true, launchScript } = {}) {
  const root = mkdtempSync(join(tmpdir(), "onyx-smoke-"));
  mkdirSync(join(root, "arch"), { recursive: true });
  mkdirSync(join(root, "launcher"), { recursive: true });
  mkdirSync(join(root, "windows/onyx"), { recursive: true });

  writeFileSync(
    join(root, "arch/windows.json"),
    JSON.stringify({
      parts: [{ codename: "Onyx", alias: "Studio", folder: "windows/onyx", status: "present" }],
      aliasResolve: { Studio: "Onyx" },
    }),
  );
  writeFileSync(
    join(root, "arch/layouts.json"),
    JSON.stringify({
      host: { id: "vscode-oss", source: SOURCE, version: "1.147.0" },
      layouts: [{ id: "studio", part: "Onyx" }],
    }),
  );
  writeFileSync(
    join(root, "windows/onyx/window.json"),
    JSON.stringify({ codename: "Onyx", alias: "Studio", folder: "windows/onyx", status: "present" }),
  );

  if (source) mkdirSync(join(root, SOURCE), { recursive: true });
  if (executable) writeFileSync(join(root, "windows/onyx/Onyx.exe"), "stub");
  writeFileSync(
    join(root, "launcher/launch.ps1"),
    launchScript ??
      [
        "$exe = Join-Path $folder \"Onyx.exe\"",
        "if (-not (Test-Path $exe)) { exit 1 }",
        "Start-Process -FilePath $exe -WorkingDirectory $folder",
      ].join("\n"),
  );

  return root;
}

function cleanup(root) {
  rmSync(root, { recursive: true, force: true });
}

function failureCodes(result) {
  return result.failures.map((failure) => failure.code);
}

test("passes when the configured source, executable and launch contract are present", () => {
  const root = makeFixture();
  try {
    const result = checkOnyxSeat({ root });
    assert.deepEqual(failureCodes(result), []);
    assert.equal(result.failures.length, 0);
  } finally {
    cleanup(root);
  }
});

test("distinguishes a missing source tree from a missing executable", () => {
  const root = makeFixture({ source: false, executable: false });
  try {
    const result = checkOnyxSeat({ root });
    assert.deepEqual(failureCodes(result), ["source-missing", "executable-missing"]);
    const source = result.failures.find((failure) => failure.code === "source-missing");
    const executable = result.failures.find((failure) => failure.code === "executable-missing");
    assert.match(source.detail, /VS Code OSS 1\.147\.0/);
    assert.match(source.detail, /SOURCE\//);
    assert.match(executable.detail, /Onyx\.exe/);
    assert.match(executable.detail, /working directory/);
  } finally {
    cleanup(root);
  }
});

test("reports only the executable when the source tree is present", () => {
  const root = makeFixture({ source: true, executable: false });
  try {
    assert.deepEqual(failureCodes(checkOnyxSeat({ root })), ["executable-missing"]);
  } finally {
    cleanup(root);
  }
});

test("does not rewrite files inside the vendored source tree", () => {
  const root = makeFixture();
  try {
    const sentinel = join(root, SOURCE, "sentinel.txt");
    writeFileSync(sentinel, "do not touch");
    checkOnyxSeat({ root });
    assert.equal(readFileSync(sentinel, "utf8"), "do not touch");
  } finally {
    cleanup(root);
  }
});

test("catches a stale launch executable", () => {
  const root = makeFixture({
    launchScript:
      "$exe = Join-Path $folder \"CodeFusion.exe\"\nStart-Process -FilePath $exe -WorkingDirectory $folder",
  });
  try {
    assert.deepEqual(failureCodes(checkOnyxSeat({ root })), ["launch-executable", "launch-retired-name"]);
  } finally {
    cleanup(root);
  }
});

test("catches a layout host that points at a different source path", () => {
  const root = makeFixture();
  try {
    const layoutsPath = join(root, "arch/layouts.json");
    const layouts = JSON.parse(readFileSync(layoutsPath, "utf8"));
    layouts.host.source = "windows/onyx/SOURCE/other";
    writeFileSync(layoutsPath, JSON.stringify(layouts));
    assert.deepEqual(failureCodes(checkOnyxSeat({ root })), ["layout-source", "source-missing"]);
  } finally {
    cleanup(root);
  }
});
