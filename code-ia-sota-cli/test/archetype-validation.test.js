import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const testDir = path.dirname(fileURLToPath(import.meta.url));
const cliPath = path.resolve(testDir, "../bin/code-ia-sota.js");

async function writeArchetypeSkill(rootDir, name, archetype, sections) {
  const skillDir = path.join(rootDir, ".agents", "skills", name);
  await mkdir(skillDir, { recursive: true });
  const content = [
    "---",
    `name: ${name}`,
    'description: "Archetype validation fixture."',
    "metadata:",
    `  archetype: ${archetype}`,
    "---",
    "",
    `# ${name}`,
    "",
    ...sections.flatMap((section) => [`## ${section}`, "", "Fixture content.", ""])
  ].join("\n");
  await writeFile(path.join(skillDir, "SKILL.md"), content, "utf8");
}

function validate(rootDir, env = {}) {
  return execFileSync(process.execPath, [cliPath, "validate", rootDir], {
    encoding: "utf8",
    env: { ...process.env, NO_COLOR: "1", ...env }
  });
}

test("reference archetype accepts a knowledge contract without Procedure", async (t) => {
  const rootDir = await mkdtemp(path.join(os.tmpdir(), "code-ia-sota-reference-"));
  t.after(() => rm(rootDir, { recursive: true, force: true }));

  await writeArchetypeSkill(rootDir, "reference-skill", "reference", [
    "Objective",
    "Use this skill when",
    "Do not use this skill when",
    "Output contracts",
    "Verification"
  ]);

  const output = validate(rootDir, { HARNESS_FAIL_ON_WARNINGS: "true" });
  assert.match(output, /Checked 1 skills/);
  assert.match(output, /Validation passed/);
});

test("high-risk archetype warns when invariants and pitfalls are missing", async (t) => {
  const rootDir = await mkdtemp(path.join(os.tmpdir(), "code-ia-sota-high-risk-"));
  t.after(() => rm(rootDir, { recursive: true, force: true }));

  await writeArchetypeSkill(rootDir, "high-risk-skill", "high-risk", [
    "Objective",
    "Use this skill when",
    "Do not use this skill when",
    "Output contracts",
    "Procedure",
    "Verification"
  ]);

  assert.throws(
    () => validate(rootDir, { HARNESS_FAIL_ON_WARNINGS: "true" }),
    (error) => {
      const output = `${error.stdout || ""}${error.stderr || ""}`;
      return error.status === 1 && /archetype `high-risk` section group `Invariants/.test(output);
    }
  );
});

test("high-risk archetype warns when operational controls are implicit", async (t) => {
  const rootDir = await mkdtemp(path.join(os.tmpdir(), "code-ia-sota-high-risk-controls-"));
  t.after(() => rm(rootDir, { recursive: true, force: true }));

  await writeArchetypeSkill(rootDir, "high-risk-skill", "high-risk", [
    "Objective",
    "Use this skill when",
    "Do not use this skill when",
    "Output contracts",
    "Invariants",
    "Pitfalls",
    "Procedure",
    "Verification"
  ]);

  assert.throws(
    () => validate(rootDir, { HARNESS_FAIL_ON_WARNINGS: "true" }),
    (error) => {
      const output = `${error.stdout || ""}${error.stderr || ""}`;
      return error.status === 1 &&
        /requires explicit authorization boundary/.test(output) &&
        /requires explicit rollback or reconciliation/.test(output) &&
        /requires explicit deterministic validation/.test(output);
    }
  );
});
