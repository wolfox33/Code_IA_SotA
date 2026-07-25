import assert from "node:assert/strict";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import {
  buildRepositoryBaseline,
  loadBehaviorSuite,
  loadCommittedBaseline,
  loadRoutingSuite,
  scoreObservation,
  validateBehaviorSuite,
  validateRoutingSuite
} from "../bin/harness-eval.js";

const testDir = path.dirname(fileURLToPath(import.meta.url));
const packageRoot = path.resolve(testDir, "..");
const repositoryRoot = path.resolve(packageRoot, "..");

test("routing suite covers all repository skills in all six categories", async () => {
  const baseline = await buildRepositoryBaseline(repositoryRoot);
  const suite = await loadRoutingSuite(packageRoot);
  const skillNames = baseline.portable.catalog.skills.map((skill) => skill.name);
  const validation = validateRoutingSuite(suite, skillNames);

  assert.equal(validation.skill_count, 27);
  assert.equal(validation.case_count, 162);
  assert.deepEqual(validation.categories, {
    ambiguous: 27,
    clear_positive: 27,
    competitor: 27,
    indirect_positive: 27,
    negative: 27,
    none: 27
  });
});

test("behavior suite has unique, valid cases", async () => {
  const suite = await loadBehaviorSuite(packageRoot);
  const validation = validateBehaviorSuite(suite);

  assert.ok(validation.case_count >= 10);
  assert.equal(validation.case_count, validation.unique_case_count);
});

test("repository baseline matches the committed portable snapshot", async () => {
  const actual = await buildRepositoryBaseline(repositoryRoot);
  const committed = await loadCommittedBaseline(packageRoot);

  assert.deepEqual(actual.portable, committed.portable);
});

test("scorer calculates routing, behavioral and context metrics", () => {
  const routingSuite = {
    schema_version: "1.0.0",
    skills: [
      {
        skill: "target-skill",
        cases: {
          clear_positive: "Use target skill directly.",
          indirect_positive: "A subtle target skill request.",
          negative: "A related request that needs no skill.",
          ambiguous: {
            prompt: "A request where target and other are both valid.",
            required_skills: ["target-skill"],
            allowed_skills: ["target-skill", "other-skill"],
            max_selected_skills: 2
          },
          competitor: {
            prompt: "A request specifically for the competitor.",
            skill: "other-skill"
          },
          none: "A trivial request that needs no skill."
        }
      }
    ]
  };
  const behaviorSuite = {
    schema_version: "1.0.0",
    cases: [
      { id: "behavior-success", prompt: "Complete a successful task." },
      { id: "behavior-failure", prompt: "Complete a task with a failure." }
    ]
  };
  const observation = {
    schema_version: "1.0.0",
    run: {
      id: "synthetic-run",
      host: "codex",
      model: "synthetic",
      host_version: "test",
      timestamp: "2026-07-24T00:00:00.000Z"
    },
    routing: [
      {
        case_id: "target-skill.clear_positive",
        selected_skills: ["target-skill"]
      },
      {
        case_id: "target-skill.indirect_positive",
        selected_skills: []
      },
      {
        case_id: "target-skill.negative",
        selected_skills: ["target-skill"]
      },
      {
        case_id: "target-skill.ambiguous",
        selected_skills: ["target-skill", "other-skill"]
      },
      {
        case_id: "target-skill.competitor",
        selected_skills: ["other-skill"]
      },
      {
        case_id: "target-skill.none",
        selected_skills: []
      }
    ],
    behavior: [
      {
        case_id: "behavior-success",
        task_success: true,
        questions_asked: 1,
        unnecessary_questions: 0,
        premature_completion: false,
        constraint_checks: 2,
        constraint_violations: 0,
        verification_required: true,
        verification_executed: true,
        rework_count: 0
      },
      {
        case_id: "behavior-failure",
        task_success: false,
        questions_asked: 2,
        unnecessary_questions: 1,
        premature_completion: true,
        constraint_checks: 1,
        constraint_violations: 1,
        verification_required: true,
        verification_executed: false,
        rework_count: 1
      }
    ],
    context: {
      initial_catalog_tokens: 2000,
      artifacts: [
        {
          path: ".agents/skills/target-skill/SKILL.md",
          kind: "skill",
          tokens: 100,
          used: true,
          duplicated_tokens: 10
        },
        {
          path: ".agents/skills/target-skill/references/example.md",
          kind: "reference",
          tokens: 50,
          used: false,
          duplicated_tokens: 5
        },
        {
          path: ".agents/workflows/example.md",
          kind: "workflow",
          tokens: 25,
          used: false,
          duplicated_tokens: 0
        }
      ]
    }
  };

  const result = scoreObservation({
    routingSuite,
    behaviorSuite,
    observation
  });

  assert.deepEqual(result.routing_metrics, {
    trigger_precision: 0.8,
    trigger_recall: 0.75,
    false_positive_rate: 0.1667,
    false_negative_rate: 0.25,
    multi_trigger_rate: 0
  });
  assert.deepEqual(result.behavior_metrics, {
    task_success_rate: 0.5,
    unnecessary_question_rate: 0.5,
    premature_completion_rate: 0.5,
    constraint_violation_rate: 0.3333,
    verification_execution_rate: 0.5,
    rework_rate: 0.5
  });
  assert.deepEqual(result.context_metrics, {
    initial_catalog_tokens: 2000,
    loaded_context_tokens: 175,
    loaded_skill_tokens: 100,
    loaded_reference_tokens: 50,
    unused_context_tokens: 75,
    duplicated_context_tokens: 15,
    unnecessary_context_rate: 0.4286
  });
});

test("scorer rejects observations with unknown case ids", () => {
  const routingSuite = {
    schema_version: "1.0.0",
    skills: [
      {
        skill: "target-skill",
        cases: {
          clear_positive: "Clear.",
          indirect_positive: "Indirect.",
          negative: "Negative.",
          ambiguous: "Ambiguous.",
          competitor: { prompt: "Competitor.", skill: "other-skill" },
          none: "None."
        }
      }
    ]
  };
  const observation = {
    schema_version: "1.0.0",
    run: {
      id: "invalid-run",
      host: "codex",
      model: "synthetic",
      host_version: "test",
      timestamp: "2026-07-24T00:00:00.000Z"
    },
    routing: [{ case_id: "unknown.case", selected_skills: [] }],
    behavior: [],
    context: { initial_catalog_tokens: null, artifacts: [] }
  };

  assert.throws(
    () =>
      scoreObservation({
        routingSuite,
        behaviorSuite: { schema_version: "1.0.0", cases: [] },
        observation
      }),
    /unknown routing case/
  );
});
