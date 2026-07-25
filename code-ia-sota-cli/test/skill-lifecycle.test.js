import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const testDir = path.dirname(fileURLToPath(import.meta.url));
const cliPath = path.resolve(testDir, "../bin/code-ia-sota.js");

async function writeSkill(rootDir, name, metadata, { nested = true } = {}) {
  const skillDir = path.join(rootDir, ".agents", "skills", name);
  const metadataLines = Object.entries(metadata)
    .map(([key, value]) => `${nested ? "  " : ""}${key}: ${value}`)
    .join("\n");
  const content = `---
name: ${name}
description: "Fixture for lifecycle tests."
${nested ? "metadata:\n" : ""}${metadataLines}
---

# ${name}

## Procedure

- Run the fixture.
`;

  await mkdir(skillDir, { recursive: true });
  await writeFile(path.join(skillDir, "SKILL.md"), content, "utf8");
}

test("skill:lifecycle reads status from nested metadata", async (t) => {
  const rootDir = await mkdtemp(path.join(os.tmpdir(), "code-ia-sota-lifecycle-"));
  t.after(() => rm(rootDir, { recursive: true, force: true }));

  await writeSkill(rootDir, "active-skill", { status: "active" });
  await writeSkill(rootDir, "deprecated-skill", { status: "deprecated" });
  await writeSkill(rootDir, "archived-skill", { status: "archived" });

  const output = execFileSync(
    process.execPath,
    [cliPath, "skill:lifecycle", rootDir],
    { encoding: "utf8", env: { ...process.env, NO_COLOR: "1" } }
  );

  assert.match(output, /Active: 1/);
  assert.match(output, /Deprecated: 1/);
  assert.match(output, /Archived: 1/);
  assert.match(output, /DEPRECATED: deprecated-skill/);
  assert.match(output, /ARCHIVED: archived-skill/);
});

test("skill:lifecycle remains compatible with top-level status", async (t) => {
  const rootDir = await mkdtemp(path.join(os.tmpdir(), "code-ia-sota-legacy-"));
  t.after(() => rm(rootDir, { recursive: true, force: true }));

  await writeSkill(
    rootDir,
    "legacy-deprecated-skill",
    { status: "deprecated" },
    { nested: false }
  );

  const output = execFileSync(
    process.execPath,
    [cliPath, "skill:lifecycle", rootDir],
    { encoding: "utf8", env: { ...process.env, NO_COLOR: "1" } }
  );

  assert.match(output, /Active: 0/);
  assert.match(output, /Deprecated: 1/);
  assert.match(output, /DEPRECATED: legacy-deprecated-skill/);
});
