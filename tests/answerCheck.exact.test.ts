import test from "node:test";
import assert from "node:assert/strict";
import { checkAnswer, checkWithTraps } from "../lib/answerCheck.ts";
import type { AnswerSpec } from "../lib/types.ts";
import { practice as oil } from "../lib/topics/oil-and-pollution/practice.ts";
import { practice as salts } from "../lib/topics/making-and-purifying/practice.ts";

type Q = { id?: string; question?: string; answer?: AnswerSpec };

function find(node: unknown, match: (q: Q) => boolean): Q | undefined {
  if (!node || typeof node !== "object") return undefined;
  if ((node as Q).answer && match(node as Q)) return node as Q;
  for (const child of Object.values(node as Record<string, unknown>)) {
    const hit = find(child, match);
    if (hit) return hit;
  }
  return undefined;
}

function specOf(source: unknown, id: string): AnswerSpec {
  const q = find(source, (x) => x.id === id);
  assert.ok(q?.answer, `question ${id} not found`);
  return q.answer;
}

function assertExact(spec: AnswerSpec, label: string, right: string, wrong: string[]) {
  assert.equal(spec.type === "text" && spec.exact, true, `${label} should be exact`);
  assert.equal(checkAnswer(spec, right).status, "correct", `${label}: ${right}`);
  assert.equal(checkAnswer(spec, `  ${right.toUpperCase()} `).status, "correct", `${label}: case/whitespace`);
  for (const w of wrong) assert.equal(checkWithTraps(spec, w).status, "incorrect", `${label}: ${w}`);
}

test("alkane/alkene names are exact: one letter is a different compound", () => {
  const cases: [id: string, right: string, wrong: string[]][] = [
  ["oil-and-pollution-quiz-q06", "ethane", ["ethene", "ethyne", "ethan"]],
  ["oil-and-pollution-p1-q02", "butane", ["butene"]],
  ["oil-and-pollution-p1-q06", "ethene", ["ethane", "ethyne"]],
  ];
  for (const [id, right, wrong] of cases) assertExact(specOf(oil, id), id, right, wrong);
});

test("salt and halogen names are exact: -ate/-ite/-ide and -ine/-ide differ", () => {
  const cases: [id: string, right: string, wrong: string[]][] = [
  ["making-and-purifying-quiz-q01", "magnesium sulfate", ["magnesium sulfite", "magnesium sulfide", "magnesium sulphite"]],
  ["making-and-purifying-p1-q01", "calcium chloride", ["calcium chlorine", "calcium chlorate"]],
  ["making-and-purifying-p2-q01", "copper(II) nitrate", ["copper(II) nitrite", "copper nitrite"]],
  ["making-and-purifying-p2-q07", "chlorine", ["chloride", "chlorin"]],
  ];
  for (const [id, right, wrong] of cases) assertExact(specOf(salts, id), id, right, wrong);
});

test("sulfate/sulphate spellings listed in accept are both still correct", () => {
  const spec = specOf(salts, "making-and-purifying-quiz-q01");
  assert.equal(checkAnswer(spec, "magnesium sulphate").status, "correct");
});

test("questions without exact keep their typo tolerance", () => {
  const term: AnswerSpec = { type: "text", accept: ["chlorophyll"] };
  assert.equal(checkAnswer(term, "chlorophyl").status, "correct");
  assert.equal(checkAnswer({ ...term, exact: true }, "chlorophyl").status, "incorrect");
});
