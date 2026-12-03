import test from "node:test";
import assert from "node:assert";
import { percentage, gradeMessage, allAnswered } from "../src/quiz.js";

test("percentage calculates correctly", () => {
  assert.strictEqual(percentage(4, 8), 50);
  assert.strictEqual(percentage(8, 8), 100);
  assert.strictEqual(percentage(0, 0), 0);
});

test("gradeMessage returns the right tier", () => {
  assert.match(gradeMessage(8, 8), /QuizMaster/);
  assert.match(gradeMessage(6, 8), /Great/);
  assert.match(gradeMessage(1, 8), /learning/);
});

test("allAnswered detects missing answers", () => {
  const qs = [{ id: 1 }, { id: 2 }];
  assert.strictEqual(allAnswered({ 1: 0 }, qs), false);
  assert.strictEqual(allAnswered({ 1: 0, 2: 3 }, qs), true);
});
