(() => {
  function selectDailyChallenge(questionIds, dateKey, count = 5) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateKey) || !Number.isInteger(count) || count < 1) return [];
    const pool = [...new Set(questionIds || [])].filter(id => typeof id === 'string' && id.length).sort();
    if (pool.length < count) return [];
    const dayNumber = Math.floor(Date.parse(`${dateKey}T00:00:00Z`) / 86_400_000);
    const start = ((dayNumber % pool.length) + pool.length) % pool.length;
    return Array.from({ length: count }, (_, index) => pool[(start + index) % pool.length]);
  }

  function challengeCompletedToday(completions, dateKey) {
    return (completions || []).some(item => item?.challenge_date === dateKey || item?.date === dateKey);
  }

  globalThis.AtlasDailyChallenge = Object.freeze({ selectDailyChallenge, challengeCompletedToday });
})();
