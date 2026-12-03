const express = require("express");
const cors = require("cors");
const questions = require("./questions");

const app = express();
app.use(cors());
app.use(express.json());

// In-memory leaderboard (resets when the container restarts)
const leaderboard = [];

// Strip the correct answer before sending questions to the browser
const publicQuestions = () =>
  questions.map(({ answer, ...rest }) => rest);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "quizmaster-backend" });
});

app.get("/api/questions", (req, res) => {
  res.json(publicQuestions());
});

// Body: { name: "Asha", answers: { "1": 1, "2": 1, ... } }
app.post("/api/submit", (req, res) => {
  const { name, answers } = req.body || {};
  if (typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ error: "name is required" });
  }
  if (!answers || typeof answers !== "object") {
    return res.status(400).json({ error: "answers object is required" });
  }

  let score = 0;
  const review = questions.map((q) => {
    const chosen = answers[q.id];
    const correct = chosen === q.answer;
    if (correct) score += 1;
    return { id: q.id, chosen: chosen ?? null, correctAnswer: q.answer, correct };
  });

  const entry = {
    name: name.trim().slice(0, 30),
    score,
    total: questions.length,
    date: new Date().toISOString(),
  };
  leaderboard.push(entry);
  leaderboard.sort((a, b) => b.score - a.score);
  if (leaderboard.length > 10) leaderboard.length = 10;

  res.json({ ...entry, review });
});

app.get("/api/leaderboard", (req, res) => {
  res.json(leaderboard);
});

module.exports = app;
