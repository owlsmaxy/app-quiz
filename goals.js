(() => {
  const DEFAULT_GOAL = 10;

  function normalizeGoal(value) {
    const number = Number(value);
    return Number.isFinite(number) ? Math.min(50, Math.max(5, Math.round(number))) : DEFAULT_GOAL;
  }

  function goalProgress(attempts, dateKey, goal = DEFAULT_GOAL) {
    const target = normalizeGoal(goal);
    const answered = (attempts || []).reduce((total, attempt) => {
      if (attemptDate(attempt) !== dateKey) return total;
      if (Number.isFinite(Number(attempt.answered_count))) {
        return total + Math.max(0, Number(attempt.answered_count));
      }
      if (Array.isArray(attempt.quizAnswers)) {
        return total + attempt.quizAnswers.filter(answer => answer !== null && answer !== undefined).length;
      }
      return total + Math.max(0, Number(attempt.total_questions ?? attempt.total) || 0);
    }, 0);
    return { answered, target, remaining: Math.max(0, target - answered), complete: answered >= target, percent: Math.min(100, Math.round(answered / target * 100)) };
  }

  function attemptDate(attempt) {
    const timestamp = attempt?.completed_at || attempt?.completedAt || attempt?.date;
    if (typeof timestamp === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(timestamp)) return timestamp;
    return globalThis.AtlasStreaks?.nairobiDateKey(timestamp);
  }

  globalThis.AtlasGoals = Object.freeze({ DEFAULT_GOAL, normalizeGoal, goalProgress });
})();
