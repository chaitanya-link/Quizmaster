// Pure helper functions (unit-tested in test/quiz.test.js)

export function percentage(score, total) {
  if (!total) return 0;
  return Math.round((score / total) * 100);
}

export function gradeMessage(score, total) {
  const p = percentage(score, total);
  if (p === 100) return "Perfect! You are a QuizMaster!";
  if (p >= 70) return "Great job!";
  if (p >= 40) return "Good effort, keep practising.";
  return "Keep learning, you will get there!";
}

export function allAnswered(answers, questions) {
  return questions.every((q) => answers[q.id] !== undefined);
}
