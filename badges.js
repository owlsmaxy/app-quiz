(() => {
  const DEFINITIONS = Object.freeze([
    { id: 'first-quiz', name: 'First Steps', description: 'Complete your first quiz.' },
    { id: 'streak-3', name: 'Three in a Row', description: 'Build a 3-day learning streak.' },
    { id: 'streak-7', name: 'A Week of Learning', description: 'Build a 7-day learning streak.' },
    { id: 'streak-30', name: 'A Month of Momentum', description: 'Build a 30-day learning streak.' },
    { id: 'correct-100', name: 'One Hundred Bright Answers', description: 'Answer 100 questions correctly.' },
    { id: 'topic-mastery', name: 'Topic Mastery', description: 'Reach 90% accuracy over at least 20 topic answers.' },
    { id: 'daily-challenge-5', name: 'Challenge Regular', description: 'Complete five daily challenges.' }
  ]);

  function evaluateBadges(metrics) {
    const unlocked = new Set();
    if (metrics.quizCount >= 1) unlocked.add('first-quiz');
    if (metrics.longestStreak >= 3) unlocked.add('streak-3');
    if (metrics.longestStreak >= 7) unlocked.add('streak-7');
    if (metrics.longestStreak >= 30) unlocked.add('streak-30');
    if (metrics.correctAnswers >= 100) unlocked.add('correct-100');
    if ((metrics.topics || []).some(topic =>
      topic.attempts >= 20 && topic.correct / topic.attempts >= 0.9
    )) unlocked.add('topic-mastery');
    if (metrics.dailyChallenges >= 5) unlocked.add('daily-challenge-5');
    return DEFINITIONS.filter(item => unlocked.has(item.id));
  }

  function newlyUnlocked(evaluated, existingIds = []) {
    const existing = new Set(existingIds);
    return evaluated.filter(item => !existing.has(item.id));
  }

  globalThis.AtlasBadges = Object.freeze({ DEFINITIONS, evaluateBadges, newlyUnlocked });
})();
