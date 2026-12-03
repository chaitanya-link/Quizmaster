const test = require("node:test");
const assert = require("node:assert");
const app = require("../src/app");
const questions = require("../src/questions");

let server;
let base;

test.before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, () => {
      base = `http://127.0.0.1:${server.address().port}`;
      resolve();
    });
  });
});

test.after(() => server.close());

test("GET /api/health returns ok", async () => {
  const res = await fetch(`${base}/api/health`);
  assert.strictEqual(res.status, 200);
  const body = await res.json();
  assert.strictEqual(body.status, "ok");
});

test("GET /api/questions hides correct answers", async () => {
  const res = await fetch(`${base}/api/questions`);
  const body = await res.json();
  assert.strictEqual(body.length, questions.length);
  assert.ok(body.every((q) => q.answer === undefined));
});

test("POST /api/submit scores a perfect run", async () => {
  const answers = {};
  questions.forEach((q) => (answers[q.id] = q.answer));
  const res = await fetch(`${base}/api/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "Tester", answers }),
  });
  const body = await res.json();
  assert.strictEqual(body.score, questions.length);
});

test("POST /api/submit rejects missing name", async () => {
  const res = await fetch(`${base}/api/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ answers: {} }),
  });
  assert.strictEqual(res.status, 400);
});

test("GET /api/leaderboard returns the submitted score", async () => {
  const res = await fetch(`${base}/api/leaderboard`);
  const body = await res.json();
  assert.ok(body.length >= 1);
  assert.strictEqual(body[0].name, "Tester");
});
