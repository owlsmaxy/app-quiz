(() => {
  const INTERVALS = Object.freeze([1, 3, 7, 14]);
  const DAY_MS = 86_400_000;

  function scheduleReview(correctStreak, answeredCorrectly, answeredAt = new Date()) {
    const streak = Math.max(0, Math.floor(Number(correctStreak) || 0));
    const nextStreak = answeredCorrectly ? streak + 1 : 0;
    const intervalDays = INTERVALS[Math.min(nextStreak === 0 ? 0 : nextStreak - 1, INTERVALS.length - 1)];
    const answered = answeredAt instanceof Date ? answeredAt : new Date(answeredAt);
    if (!Number.isFinite(answered.getTime())) throw new TypeError('answeredAt must be a valid date');
    const nextReviewAt = new Date(answered.getTime() + intervalDays * DAY_MS).toISOString();
    return { correctStreak: nextStreak, intervalDays, nextReviewAt };
  }

  function dueReviews(questionStats, now = new Date()) {
    const timestamp = (now instanceof Date ? now : new Date(now)).getTime();
    return Object.entries(questionStats || {}).filter(([, stats]) =>
      Number.isFinite(Date.parse(stats?.next_review_at)) && Date.parse(stats.next_review_at) <= timestamp
    ).map(([questionId, stats]) => ({ questionId, ...stats }));
  }

  globalThis.AtlasReviewScheduler = Object.freeze({ INTERVALS, scheduleReview, dueReviews });
})();
