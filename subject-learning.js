(() => {
  const difficultyOrder = ['beginner', 'intermediate', 'advanced'];

  function topicReadiness(questions) {
    const counts = Object.fromEntries(difficultyOrder.map(level => [
      level, questions.filter(question => question.difficulty === level).length
    ]));
    const total = Object.values(counts).reduce((sum, count) => sum + count, 0);
    return {
      ready: total >= 20 && difficultyOrder.every(level => counts[level] >= 5),
      total,
      counts
    };
  }

  function topicAvailabilityLabel(readiness, questionCount) {
    return readiness?.ready
      ? `${questionCount} sample questions`
      : 'Coming soon · question set under preparation';
  }

  function questionsForSublevel(questions, topicId, difficulty) {
    if (!difficultyOrder.includes(difficulty)) return [];
    return questions.filter(question => question.topicId === topicId && question.difficulty === difficulty);
  }

  function getSublevelStatuses(questions, questionStats = {}) {
    return difficultyOrder.map((difficulty, index) => {
      const currentQuestions = questions.filter(question => question.difficulty === difficulty);
      const attempts = currentQuestions.reduce((sum, question) =>
        sum + Math.max(0, Number(questionStats[question.id]?.attempts) || 0), 0);
      const correct = currentQuestions.reduce((sum, question) =>
        sum + Math.max(0, Number(questionStats[question.id]?.correct) || 0), 0);
      const previous = index === 0 ? null : difficultyOrder[index - 1];
      const previousQuestions = previous
        ? questions.filter(question => question.difficulty === previous)
        : [];
      const previousAttempts = previousQuestions.reduce((sum, question) =>
        sum + Math.max(0, Number(questionStats[question.id]?.attempts) || 0), 0);
      const previousCorrect = previousQuestions.reduce((sum, question) =>
        sum + Math.max(0, Number(questionStats[question.id]?.correct) || 0), 0);
      const unlocked = index === 0 || previousAttempts >= 5 && previousCorrect / previousAttempts >= 0.7;
      return {
        difficulty,
        available: currentQuestions.length > 0,
        unlocked,
        attempts,
        accuracy: attempts ? Math.round(correct / attempts * 100) : null,
        canJumpAhead: currentQuestions.length > 0
      };
    });
  }

  function topicProgress(questions, questionStats = {}) {
    const stats = questions.map(question => questionStats[question.id]).filter(Boolean);
    const attempts = stats.reduce((sum, item) => sum + Math.max(0, Number(item.attempts) || 0), 0);
    const correct = stats.reduce((sum, item) => sum + Math.max(0, Number(item.correct) || 0), 0);
    return {
      attempts,
      correct,
      accuracy: attempts ? Math.round(correct / attempts * 100) : null,
      questionsSeen: stats.filter(item => Number(item.attempts) > 0).length
    };
  }

  const api = Object.freeze({ difficultyOrder, topicReadiness, topicAvailabilityLabel, questionsForSublevel, getSublevelStatuses, topicProgress });
  if (typeof window !== 'undefined') window.AtlasSubjectLearning = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
