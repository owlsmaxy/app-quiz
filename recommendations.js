(() => {
  function recommendQuiz(quizzes, questionStats = {}, history = []) {
    const recent = new Set((history || []).slice(0, 5).map(attempt => attempt.quizId || attempt.quiz_id));
    const candidates = (quizzes || []).filter(quiz => !quiz.premium);
    const scored = candidates.map(quiz => {
      const questions = (quiz.questions || []).map((question, index) => ({
        id: question.id || `${quiz.id}:${question.originalIndex ?? index}`,
        stat: questionStats[question.id || `${quiz.id}:${question.originalIndex ?? index}`]
      })).filter(item => item.stat?.attempts > 0);
      const missed = questions.reduce((total, item) => total + (Number(item.stat.incorrect) || 0), 0);
      const attempts = questions.reduce((total, item) => total + (Number(item.stat.attempts) || 0), 0);
      return { quiz, missed, attempts, recent: recent.has(quiz.id) };
    });
    scored.sort((left, right) =>
      (right.missed / Math.max(1, right.attempts)) - (left.missed / Math.max(1, left.attempts)) ||
      Number(left.recent) - Number(right.recent) ||
      left.attempts - right.attempts ||
      left.quiz.id.localeCompare(right.quiz.id)
    );
    const best = scored[0];
    if (!best) return null;
    const reason = best.missed
      ? `You missed ${best.missed} of ${best.attempts} tracked answers in ${best.quiz.title}.`
      : best.recent ? 'A short refresher can help make recent learning stick.' : 'A good next step to keep your learning moving.';
    return { quiz: best.quiz, reason };
  }

  globalThis.AtlasRecommendations = Object.freeze({ recommendQuiz });
})();
