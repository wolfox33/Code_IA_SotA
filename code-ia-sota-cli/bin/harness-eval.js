#!/usr/bin/env node

import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

import { parseFrontmatter } from "../lib/frontmatter.js";

const modulePath = fileURLToPath(import.meta.url);
const packageRoot = path.resolve(path.dirname(modulePath), "..");
const defaultRepositoryRoot = path.resolve(packageRoot, "..");
const routingSuitePath = path.join(packageRoot, "evals", "routing-cases.json");
const behaviorSuitePath = path.join(packageRoot, "evals", "behavior-cases.json");
const committedBaselinePath = path.join(
  packageRoot,
  "evals",
  "baselines",
  "repository.json"
);
const routingCategories = [
  "clear_positive",
  "indirect_positive",
  "negative",
  "ambiguous",
  "competitor",
  "none"
];
const supportedHosts = new Set(["codex", "pi", "opencode", "devin", "grok"]);

function normalizeContent(content) {
  return content.replace(/\r\n/g, "\n");
}

function normalizePath(filePath) {
  return filePath.split(path.sep).join("/");
}

function approximateTokens(characters) {
  return Math.ceil(characters / 4);
}

function roundRatio(numerator, denominator) {
  if (denominator === 0) {
    return null;
  }

  return Math.round((numerator / denominator) * 10000) / 10000;
}

async function readJson(filePath) {
  return JSON.parse(await fs.readFile(filePath, "utf8"));
}

async function listFilesRecursive(dirPath) {
  try {
    const entries = await fs.readdir(dirPath, { withFileTypes: true });
    const files = [];

    for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
      const entryPath = path.join(dirPath, entry.name);

      if (entry.isDirectory()) {
        files.push(...(await listFilesRecursive(entryPath)));
      } else if (entry.isFile()) {
        files.push(entryPath);
      }
    }

    return files;
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }

    throw error;
  }
}

function summarizeContent(contents) {
  const characters = contents.reduce((total, content) => total + content.length, 0);
  const bytes = contents.reduce(
    (total, content) => total + Buffer.byteLength(content, "utf8"),
    0
  );

  return {
    count: contents.length,
    characters,
    bytes,
    approximate_tokens: approximateTokens(characters)
  };
}

export async function buildRepositoryBaseline(repositoryRoot) {
  const resolvedRoot = path.resolve(repositoryRoot);
  const skillsDir = path.join(resolvedRoot, ".agents", "skills");
  const skillEntries = await fs.readdir(skillsDir, { withFileTypes: true });
  const skills = [];
  const skillContents = [];
  const referenceContents = [];

  for (const entry of skillEntries
    .filter((candidate) => candidate.isDirectory())
    .sort((a, b) => a.name.localeCompare(b.name))) {
    const skillFile = path.join(skillsDir, entry.name, "SKILL.md");
    const content = normalizeContent(await fs.readFile(skillFile, "utf8"));
    const frontmatter = parseFrontmatter(content);

    if (!frontmatter?.data?.name || !frontmatter?.data?.description) {
      throw new Error(`Invalid skill frontmatter: ${skillFile}`);
    }

    const relativePath = normalizePath(path.relative(resolvedRoot, skillFile));
    skills.push({
      name: frontmatter.data.name,
      description: frontmatter.data.description,
      relative_path: relativePath,
      absolute_path_chars: skillFile.length
    });
    skillContents.push(content);

    const referenceFiles = await listFilesRecursive(
      path.join(skillsDir, entry.name, "references")
    );

    for (const referenceFile of referenceFiles) {
      referenceContents.push(
        normalizeContent(await fs.readFile(referenceFile, "utf8"))
      );
    }
  }

  const nameChars = skills.reduce((total, skill) => total + skill.name.length, 0);
  const descriptionChars = skills.reduce(
    (total, skill) => total + skill.description.length,
    0
  );
  const relativePathChars = skills.reduce(
    (total, skill) => total + skill.relative_path.length,
    0
  );
  const absolutePathChars = skills.reduce(
    (total, skill) => total + skill.absolute_path_chars,
    0
  );
  const portableCatalogEntries = skills.map((skill) => ({
    name: skill.name,
    description: skill.description,
    path: skill.relative_path
  }));
  const serializedCatalogChars = JSON.stringify(portableCatalogEntries).length;
  const portableCatalogChars = nameChars + descriptionChars + relativePathChars;
  const absoluteCatalogChars = nameChars + descriptionChars + absolutePathChars;

  return {
    schema_version: "1.0.0",
    portable: {
      catalog: {
        skill_count: skills.length,
        name_chars: nameChars,
        description_chars: descriptionChars,
        relative_path_chars: relativePathChars,
        component_chars: portableCatalogChars,
        component_approximate_tokens: approximateTokens(portableCatalogChars),
        serialized_chars: serializedCatalogChars,
        serialized_approximate_tokens: approximateTokens(serializedCatalogChars),
        skills: skills.map((skill) => ({
          name: skill.name,
          description_chars: skill.description.length,
          relative_path: skill.relative_path
        }))
      },
      loaded_content: {
        skill_files: summarizeContent(skillContents),
        references: summarizeContent(referenceContents)
      }
    },
    environment: {
      root_path_chars: resolvedRoot.length,
      absolute_path_chars: absolutePathChars,
      absolute_component_chars: absoluteCatalogChars,
      absolute_component_approximate_tokens: approximateTokens(
        absoluteCatalogChars
      )
    }
  };
}

export async function loadRoutingSuite(root = packageRoot) {
  return readJson(path.join(root, "evals", "routing-cases.json"));
}

export async function loadBehaviorSuite(root = packageRoot) {
  return readJson(path.join(root, "evals", "behavior-cases.json"));
}

export async function loadCommittedBaseline(root = packageRoot) {
  return readJson(path.join(root, "evals", "baselines", "repository.json"));
}

function asCaseConfiguration(value) {
  return typeof value === "string" ? { prompt: value } : value;
}

function uniqueStrings(values, fieldName, caseId) {
  if (!Array.isArray(values) || values.some((value) => typeof value !== "string")) {
    throw new Error(`${caseId}: ${fieldName} must be an array of strings`);
  }

  const uniqueValues = [...new Set(values)];
  if (uniqueValues.length !== values.length) {
    throw new Error(`${caseId}: ${fieldName} contains duplicates`);
  }

  return uniqueValues;
}

export function expandRoutingSuite(suite) {
  if (suite?.schema_version !== "1.0.0" || !Array.isArray(suite.skills)) {
    throw new Error("routing suite must use schema_version 1.0.0 and contain skills");
  }

  const cases = [];

  for (const skillEntry of suite.skills) {
    const targetSkill = skillEntry?.skill;

    if (typeof targetSkill !== "string" || !skillEntry.cases) {
      throw new Error("routing suite skill entries require skill and cases");
    }

    for (const category of routingCategories) {
      const caseId = `${targetSkill}.${category}`;
      const configuration = asCaseConfiguration(skillEntry.cases[category]);

      if (!configuration || typeof configuration.prompt !== "string") {
        throw new Error(`${caseId}: prompt is required`);
      }

      let requiredSkills;
      let allowedSkills;
      let forbiddenSkills;
      let maxSelectedSkills;

      if (category === "clear_positive" || category === "indirect_positive") {
        requiredSkills = configuration.required_skills || [targetSkill];
        allowedSkills = configuration.allowed_skills || [targetSkill];
        forbiddenSkills = configuration.forbidden_skills || [];
        maxSelectedSkills = configuration.max_selected_skills ?? 1;
      } else if (category === "negative" || category === "none") {
        requiredSkills = configuration.required_skills || [];
        allowedSkills = configuration.allowed_skills || [];
        forbiddenSkills = configuration.forbidden_skills || [targetSkill];
        maxSelectedSkills = configuration.max_selected_skills ?? 1;
      } else if (category === "competitor") {
        if (
          typeof configuration.skill !== "string" &&
          !configuration.required_skills
        ) {
          throw new Error(`${caseId}: competitor skill is required`);
        }

        const competitorSkills =
          configuration.required_skills || [configuration.skill];
        if (competitorSkills.includes(targetSkill)) {
          throw new Error(`${caseId}: competitor cannot be the target skill`);
        }
        requiredSkills = competitorSkills;
        allowedSkills = configuration.allowed_skills || competitorSkills;
        forbiddenSkills = configuration.forbidden_skills || [targetSkill];
        maxSelectedSkills =
          configuration.max_selected_skills ?? allowedSkills.length;
      } else {
        requiredSkills = configuration.required_skills || [targetSkill];
        allowedSkills = configuration.allowed_skills || [targetSkill];
        forbiddenSkills = configuration.forbidden_skills || [];
        maxSelectedSkills =
          configuration.max_selected_skills ?? allowedSkills.length;
      }

      requiredSkills = uniqueStrings(requiredSkills, "required_skills", caseId);
      allowedSkills = uniqueStrings(allowedSkills, "allowed_skills", caseId);
      forbiddenSkills = uniqueStrings(forbiddenSkills, "forbidden_skills", caseId);

      if (
        requiredSkills.some((skill) => !allowedSkills.includes(skill)) ||
        forbiddenSkills.some((skill) => allowedSkills.includes(skill))
      ) {
        throw new Error(`${caseId}: required/allowed/forbidden sets conflict`);
      }

      if (
        !Number.isInteger(maxSelectedSkills) ||
        maxSelectedSkills < requiredSkills.length
      ) {
        throw new Error(`${caseId}: invalid max_selected_skills`);
      }

      cases.push({
        id: caseId,
        target_skill: targetSkill,
        category,
        prompt: configuration.prompt,
        required_skills: requiredSkills,
        allowed_skills: allowedSkills,
        forbidden_skills: forbiddenSkills,
        max_selected_skills: maxSelectedSkills
      });
    }
  }

  return cases;
}

export function validateRoutingSuite(suite, skillNames = []) {
  const cases = expandRoutingSuite(suite);
  const suiteSkillNames = suite.skills.map((entry) => entry.skill);
  const uniqueSuiteSkillNames = new Set(suiteSkillNames);

  if (uniqueSuiteSkillNames.size !== suiteSkillNames.length) {
    throw new Error("routing suite contains duplicate skill entries");
  }

  if (skillNames.length > 0) {
    const expectedSkills = [...skillNames].sort();
    const actualSkills = [...suiteSkillNames].sort();
    if (JSON.stringify(expectedSkills) !== JSON.stringify(actualSkills)) {
      throw new Error("routing suite skill coverage does not match repository");
    }

    const knownSkills = new Set(skillNames);
    for (const routingCase of cases) {
      for (const referencedSkill of [
        ...routingCase.required_skills,
        ...routingCase.allowed_skills,
        ...routingCase.forbidden_skills
      ]) {
        if (!knownSkills.has(referencedSkill)) {
          throw new Error(
            `${routingCase.id}: unknown referenced skill ${referencedSkill}`
          );
        }
      }
    }
  }

  const categories = Object.fromEntries(
    [...routingCategories]
      .sort()
      .map((category) => [
        category,
        cases.filter((routingCase) => routingCase.category === category).length
      ])
  );

  return {
    skill_count: suiteSkillNames.length,
    case_count: cases.length,
    categories
  };
}

export function validateBehaviorSuite(suite) {
  if (suite?.schema_version !== "1.0.0" || !Array.isArray(suite.cases)) {
    throw new Error("behavior suite must use schema_version 1.0.0 and contain cases");
  }

  const ids = [];
  for (const behaviorCase of suite.cases) {
    if (
      typeof behaviorCase?.id !== "string" ||
      typeof behaviorCase?.prompt !== "string"
    ) {
      throw new Error("behavior cases require string id and prompt");
    }
    ids.push(behaviorCase.id);
  }

  const uniqueCaseCount = new Set(ids).size;
  if (uniqueCaseCount !== ids.length) {
    throw new Error("behavior suite contains duplicate case ids");
  }

  return {
    case_count: ids.length,
    unique_case_count: uniqueCaseCount
  };
}

function assertNonNegativeInteger(value, fieldName, { nullable = false } = {}) {
  if (nullable && value === null) {
    return;
  }

  if (!Number.isInteger(value) || value < 0) {
    throw new Error(`${fieldName} must be a non-negative integer`);
  }
}

function validateObservation(observation) {
  if (observation?.schema_version !== "1.0.0") {
    throw new Error("observation must use schema_version 1.0.0");
  }

  if (
    !observation.run ||
    typeof observation.run.id !== "string" ||
    !supportedHosts.has(observation.run.host) ||
    typeof observation.run.model !== "string" ||
    typeof observation.run.host_version !== "string" ||
    typeof observation.run.timestamp !== "string"
  ) {
    throw new Error("observation run metadata is invalid");
  }

  if (
    !Array.isArray(observation.routing) ||
    !Array.isArray(observation.behavior) ||
    !observation.context ||
    !Array.isArray(observation.context.artifacts)
  ) {
    throw new Error("observation routing, behavior and context are required");
  }

  assertNonNegativeInteger(
    observation.context.initial_catalog_tokens,
    "context.initial_catalog_tokens",
    { nullable: true }
  );

  for (const artifact of observation.context.artifacts) {
    if (
      typeof artifact.path !== "string" ||
      typeof artifact.kind !== "string" ||
      ![true, false, null].includes(artifact.used)
    ) {
      throw new Error("context artifact metadata is invalid");
    }
    assertNonNegativeInteger(artifact.tokens, "artifact.tokens", {
      nullable: true
    });
    assertNonNegativeInteger(
      artifact.duplicated_tokens,
      "artifact.duplicated_tokens",
      { nullable: true }
    );
  }

  for (const routingObservation of observation.routing) {
    if (
      typeof routingObservation.case_id !== "string" ||
      !Array.isArray(routingObservation.selected_skills) ||
      routingObservation.selected_skills.some(
        (skill) => typeof skill !== "string"
      ) ||
      new Set(routingObservation.selected_skills).size !==
        routingObservation.selected_skills.length
    ) {
      throw new Error("routing observation is invalid");
    }
  }

  for (const behaviorObservation of observation.behavior) {
    if (
      typeof behaviorObservation.case_id !== "string" ||
      typeof behaviorObservation.task_success !== "boolean" ||
      typeof behaviorObservation.premature_completion !== "boolean" ||
      typeof behaviorObservation.verification_required !== "boolean" ||
      typeof behaviorObservation.verification_executed !== "boolean"
    ) {
      throw new Error("behavior observation is invalid");
    }

    for (const fieldName of [
      "questions_asked",
      "unnecessary_questions",
      "constraint_checks",
      "constraint_violations",
      "rework_count"
    ]) {
      assertNonNegativeInteger(
        behaviorObservation[fieldName],
        `behavior.${fieldName}`
      );
    }

    if (
      behaviorObservation.unnecessary_questions >
        behaviorObservation.questions_asked ||
      behaviorObservation.constraint_violations >
        behaviorObservation.constraint_checks
    ) {
      throw new Error("behavior observation counts are inconsistent");
    }
  }
}

function sumKnownArtifactTokens(artifacts, predicate, fieldName = "tokens") {
  const selectedArtifacts = artifacts.filter(predicate);
  if (selectedArtifacts.some((artifact) => artifact[fieldName] === null)) {
    return null;
  }

  return selectedArtifacts.reduce(
    (total, artifact) => total + artifact[fieldName],
    0
  );
}

export function scoreObservation({
  routingSuite,
  behaviorSuite,
  observation
}) {
  validateRoutingSuite(routingSuite);
  validateBehaviorSuite(behaviorSuite);
  validateObservation(observation);
  const routingCases = expandRoutingSuite(routingSuite);
  const routingCasesById = new Map(
    routingCases.map((routingCase) => [routingCase.id, routingCase])
  );
  const behaviorCasesById = new Map(
    (behaviorSuite?.cases || []).map((behaviorCase) => [
      behaviorCase.id,
      behaviorCase
    ])
  );
  const observedRoutingIds = new Set();
  let correctSelections = 0;
  let falseSelections = 0;
  let requiredSelections = 0;
  let selectedRequired = 0;
  let casesWithFalsePositive = 0;
  let casesWithFalseNegative = 0;
  let casesWithRequiredSkills = 0;
  let casesWithExcessTriggers = 0;

  for (const routingObservation of observation.routing) {
    const routingCase = routingCasesById.get(routingObservation.case_id);
    if (!routingCase) {
      throw new Error(
        `unknown routing case: ${routingObservation.case_id}`
      );
    }
    if (observedRoutingIds.has(routingObservation.case_id)) {
      throw new Error(
        `duplicate routing observation: ${routingObservation.case_id}`
      );
    }
    observedRoutingIds.add(routingObservation.case_id);

    const selectedSkills = new Set(routingObservation.selected_skills);
    const allowedSkills = new Set(routingCase.allowed_skills);
    const missingRequired = routingCase.required_skills.filter(
      (skill) => !selectedSkills.has(skill)
    );
    const unexpectedSelected = routingObservation.selected_skills.filter(
      (skill) => !allowedSkills.has(skill)
    );

    correctSelections += routingObservation.selected_skills.filter((skill) =>
      allowedSkills.has(skill)
    ).length;
    falseSelections += unexpectedSelected.length;
    requiredSelections += routingCase.required_skills.length;
    selectedRequired +=
      routingCase.required_skills.length - missingRequired.length;

    if (unexpectedSelected.length > 0) {
      casesWithFalsePositive += 1;
    }
    if (routingCase.required_skills.length > 0) {
      casesWithRequiredSkills += 1;
      if (missingRequired.length > 0) {
        casesWithFalseNegative += 1;
      }
    }
    if (
      routingObservation.selected_skills.length >
      routingCase.max_selected_skills
    ) {
      casesWithExcessTriggers += 1;
    }
  }

  const observedBehaviorIds = new Set();
  let successfulTasks = 0;
  let casesWithUnnecessaryQuestions = 0;
  let prematureCompletions = 0;
  let constraintChecks = 0;
  let constraintViolations = 0;
  let requiredVerifications = 0;
  let executedVerifications = 0;
  let casesWithRework = 0;

  for (const behaviorObservation of observation.behavior) {
    if (!behaviorCasesById.has(behaviorObservation.case_id)) {
      throw new Error(
        `unknown behavior case: ${behaviorObservation.case_id}`
      );
    }
    if (observedBehaviorIds.has(behaviorObservation.case_id)) {
      throw new Error(
        `duplicate behavior observation: ${behaviorObservation.case_id}`
      );
    }
    observedBehaviorIds.add(behaviorObservation.case_id);

    successfulTasks += behaviorObservation.task_success ? 1 : 0;
    casesWithUnnecessaryQuestions +=
      behaviorObservation.unnecessary_questions > 0 ? 1 : 0;
    prematureCompletions += behaviorObservation.premature_completion ? 1 : 0;
    constraintChecks += behaviorObservation.constraint_checks;
    constraintViolations += behaviorObservation.constraint_violations;
    if (behaviorObservation.verification_required) {
      requiredVerifications += 1;
      executedVerifications += behaviorObservation.verification_executed ? 1 : 0;
    }
    casesWithRework += behaviorObservation.rework_count > 0 ? 1 : 0;
  }

  const artifacts = observation.context.artifacts;
  const loadedContextTokens = sumKnownArtifactTokens(artifacts, () => true);
  const loadedSkillTokens = sumKnownArtifactTokens(
    artifacts,
    (artifact) => artifact.kind === "skill"
  );
  const loadedReferenceTokens = sumKnownArtifactTokens(
    artifacts,
    (artifact) => artifact.kind === "reference"
  );
  const unusedContextTokens = artifacts.some(
    (artifact) => artifact.used === null
  )
    ? null
    : sumKnownArtifactTokens(artifacts, (artifact) => artifact.used === false);
  const duplicatedContextTokens = sumKnownArtifactTokens(
    artifacts,
    () => true,
    "duplicated_tokens"
  );

  return {
    schema_version: "1.0.0",
    run: observation.run,
    coverage: {
      routing_cases_observed: observation.routing.length,
      routing_cases_total: routingCases.length,
      behavior_cases_observed: observation.behavior.length,
      behavior_cases_total: behaviorCasesById.size
    },
    routing_metrics: {
      trigger_precision: roundRatio(
        correctSelections,
        correctSelections + falseSelections
      ),
      trigger_recall: roundRatio(selectedRequired, requiredSelections),
      false_positive_rate: roundRatio(
        casesWithFalsePositive,
        observation.routing.length
      ),
      false_negative_rate: roundRatio(
        casesWithFalseNegative,
        casesWithRequiredSkills
      ),
      multi_trigger_rate: roundRatio(
        casesWithExcessTriggers,
        observation.routing.length
      )
    },
    behavior_metrics: {
      task_success_rate: roundRatio(
        successfulTasks,
        observation.behavior.length
      ),
      unnecessary_question_rate: roundRatio(
        casesWithUnnecessaryQuestions,
        observation.behavior.length
      ),
      premature_completion_rate: roundRatio(
        prematureCompletions,
        observation.behavior.length
      ),
      constraint_violation_rate: roundRatio(
        constraintViolations,
        constraintChecks
      ),
      verification_execution_rate: roundRatio(
        executedVerifications,
        requiredVerifications
      ),
      rework_rate: roundRatio(casesWithRework, observation.behavior.length)
    },
    context_metrics: {
      initial_catalog_tokens: observation.context.initial_catalog_tokens,
      loaded_context_tokens: loadedContextTokens,
      loaded_skill_tokens: loadedSkillTokens,
      loaded_reference_tokens: loadedReferenceTokens,
      unused_context_tokens: unusedContextTokens,
      duplicated_context_tokens: duplicatedContextTokens,
      unnecessary_context_rate:
        unusedContextTokens === null || loadedContextTokens === null
          ? null
          : roundRatio(unusedContextTokens, loadedContextTokens)
    }
  };
}

async function main() {
  const command = process.argv[2];

  if (command === "catalog") {
    const repositoryRoot = path.resolve(
      process.argv[3] || defaultRepositoryRoot
    );
    console.log(
      JSON.stringify(await buildRepositoryBaseline(repositoryRoot), null, 2)
    );
    return;
  }

  if (command === "validate") {
    const repositoryRoot = path.resolve(
      process.argv[3] || defaultRepositoryRoot
    );
    const baseline = await buildRepositoryBaseline(repositoryRoot);
    const routingSuite = await loadRoutingSuite();
    const behaviorSuite = await loadBehaviorSuite();
    const skillNames = baseline.portable.catalog.skills.map(
      (skill) => skill.name
    );
    console.log(
      JSON.stringify(
        {
          routing: validateRoutingSuite(routingSuite, skillNames),
          behavior: validateBehaviorSuite(behaviorSuite)
        },
        null,
        2
      )
    );
    return;
  }

  if (command === "score") {
    const observationPath = process.argv[3];
    if (!observationPath) {
      throw new Error("Usage: harness-eval score <observation.json>");
    }

    const observation = await readJson(path.resolve(observationPath));
    console.log(
      JSON.stringify(
        scoreObservation({
          routingSuite: await loadRoutingSuite(),
          behaviorSuite: await loadBehaviorSuite(),
          observation
        }),
        null,
        2
      )
    );
    return;
  }

  console.log("Usage:");
  console.log("  harness-eval catalog [repository-root]");
  console.log("  harness-eval validate [repository-root]");
  console.log("  harness-eval score <observation.json>");
}

if (process.argv[1] && path.resolve(process.argv[1]) === modulePath) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
