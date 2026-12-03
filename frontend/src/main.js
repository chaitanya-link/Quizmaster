import "./style.css";
import { percentage, gradeMessage, allAnswered } from "./quiz.js";

const app = document.getElementById("app");
const state = { questions: [], answers: {}, name: "", result: null };

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

async function api(path, options) {
  const res = await fetch(path, options);
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || res.statusText);
  return res.json();
}

function renderStart() {
  app.innerHTML = `
    <div class="card">
      <h1>QuizMaster</h1>
      <p class="sub">Test your DevOps knowledge: Docker, Git, Jenkins and CI/CD.</p>
      <input id="name" placeholder="Enter your name" maxlength="30" value="${esc(state.name)}" />
      <button id="start">Start Quiz</button>
      <div id="board"></div>
    </div>`;
  document.getElementById("start").onclick = startQuiz;
  loadBoard();
}

async function loadBoard() {
  try {
    const rows = await api("/api/leaderboard");
    const el = document.getElementById("board");
    if (!el || !rows.length) return;
    el.innerHTML =
      "<h3>Leaderboard</h3><ol>" +
      rows.map((r) => `<li>${esc(r.name)} <b>${r.score}/${r.total}</b></li>`).join("") +
      "</ol>";
  } catch {
    /* leaderboard is optional */
  }
}

async function startQuiz() {
  const name = document.getElementById("name").value.trim();
  if (!name) return alert("Please enter your name");
  state.name = name;
  state.answers = {};
  try {
    state.questions = await api("/api/questions");
    renderQuiz();
  } catch (e) {
    alert("Could not load questions: " + e.message);
  }
}

function renderQuiz() {
  app.innerHTML = `
    <div class="card wide">
      <h2>Hi ${esc(state.name)}, good luck!</h2>
      ${state.questions
        .map(
          (q, i) => `
        <div class="q">
          <p><b>${i + 1}.</b> ${esc(q.question)} <span class="tag">${esc(q.category)}</span></p>
          ${q.options
            .map(
              (o, idx) => `
            <label class="opt"><input type="radio" name="q${q.id}" value="${idx}" /> ${esc(o)}</label>`
            )
            .join("")}
        </div>`
        )
        .join("")}
      <button id="submit">Submit Answers</button>
    </div>`;

  state.questions.forEach((q) =>
    document.querySelectorAll(`input[name=q${q.id}]`).forEach((r) => {
      r.onchange = () => (state.answers[q.id] = Number(r.value));
    })
  );
  document.getElementById("submit").onclick = submit;
}

async function submit() {
  if (!allAnswered(state.answers, state.questions)) return alert("Please answer all questions");
  try {
    state.result = await api("/api/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: state.name, answers: state.answers }),
    });
    renderResult();
  } catch (e) {
    alert("Submit failed: " + e.message);
  }
}

function renderResult() {
  const { score, total, review } = state.result;
  const byId = Object.fromEntries(review.map((r) => [r.id, r]));
  app.innerHTML = `
    <div class="card wide">
      <h1>${score} / ${total}</h1>
      <p class="sub">${percentage(score, total)}% - ${gradeMessage(score, total)}</p>
      ${state.questions
        .map((q) => {
          const r = byId[q.id];
          return `<div class="q ${r.correct ? "ok" : "bad"}">
            <p><b>${esc(q.question)}</b></p>
            <p>Your answer: ${esc(q.options[r.chosen] ?? "-")} ${r.correct ? "✔" : "✘"}</p>
            ${r.correct ? "" : `<p>Correct answer: ${esc(q.options[r.correctAnswer])}</p>`}
          </div>`;
        })
        .join("")}
      <button id="again">Play Again</button>
    </div>`;
  document.getElementById("again").onclick = renderStart;
}

renderStart();
