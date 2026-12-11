import assert from 'node:assert/strict';
import test from 'node:test';
import '../streaks.js';
import '../daily-challenge.js';
import '../review-scheduler.js';
import '../goals.js';
import '../badges.js';
import '../recommendations.js';

test('Nairobi date keys cross UTC midnight at the correct local boundary', () => {
  const streaks = globalThis.AtlasStreaks;
  assert.equal(streaks.nairobiDateKey(new Date('2026-03-01T20:59:59.000Z')), '2026-03-01');
  assert.equal(streaks.nairobiDateKey(new Date('2026-03-01T21:00:00.000Z')), '2026-03-02');
  assert.equal(streaks.shiftDay('2026-03-02', -1), '2026-03-01');
});

test('a streak freeze is applied once per Nairobi week without erasing a live streak', () => {
  const streaks = globalThis.AtlasStreaks;
  const result = streaks.calculateStreaks(['2026-11-16', '2026-11-18'], new Date('2026-11-18T12:00:00Z'));
  assert.equal(result.current, 3);
  assert.equal(result.longest, 3);
  assert.equal(result.freezeApplied, true);
  const spent = streaks.calculateStreaks(['2026-11-16', '2026-11-18'], new Date('2026-11-18T12:00:00Z'), ['2026-11-16']);
  assert.equal(spent.current, 1);
});

test('daily challenge selection is stable for the same Nairobi date and changes by date', () => {
  const challenge = globalThis.AtlasDailyChallenge;
  const pool = Array.from({ length: 20 }, (_, index) => `question-${String(index).padStart(2, '0')}`);
  const first = challenge.selectDailyChallenge(pool, '2026-11-18');
  assert.equal(first.length, 5);
  assert.deepEqual(challenge.selectDailyChallenge(pool, '2026-11-18'), first);
  assert.notDeepEqual(challenge.selectDailyChallenge(pool, '2026-11-19'), first);
});

test('spaced repetition advances through 1, 3, 7, and 14-day intervals and resets on a miss', () => {
  const scheduler = globalThis.AtlasReviewScheduler;
  const answeredAt = new Date('2026-11-18T10:00:00Z');
  const intervals = [0, 1, 2, 3].map(streak => scheduler.scheduleReview(streak, true, answeredAt).intervalDays);
  assert.deepEqual(intervals, [1, 3, 7, 14]);
  assert.equal(scheduler.scheduleReview(3, false, answeredAt).intervalDays, 1);
});

test('badge unlocking is idempotent and topic mastery requires at least twenty answers', () => {
  const badges = globalThis.AtlasBadges;
  const metrics = {
    quizCount: 1, longestStreak: 7, correctAnswers: 100, dailyChallenges: 5,
    topics: [{ attempts: 19, correct: 19 }, { attempts: 20, correct: 18 }]
  };
  const awarded = badges.evaluateBadges(metrics);
  assert.ok(awarded.some(item => item.id === 'topic-mastery'));
  assert.deepEqual(badges.newlyUnlocked(awarded, awarded.map(item => item.id)), []);
  assert.ok(!badges.evaluateBadges({ ...metrics, topics: [{ attempts: 19, correct: 19 }] }).some(item => item.id === 'topic-mastery'));
});

test('daily goal progress clamps goals, counts Nairobi-day attempts and caps the ring', () => {
  const goals = globalThis.AtlasGoals;
  const attempts = [
    { total_questions: 6, completed_at: '2026-11-18T21:30:00Z' },
    { total_questions: 5, completed_at: '2026-11-18T20:30:00Z' }
  ];
  assert.equal(goals.normalizeGoal(99), 50);
  assert.deepEqual(goals.goalProgress(attempts, '2026-11-19', 10), {
    answered: 6, target: 10, remaining: 4, complete: false, percent: 60
  });
  assert.equal(goals.goalProgress(attempts, '2026-11-19', 5).percent, 100);
});

test('recommendations explain weak areas and prefer the most missed quiz', () => {
  const result = globalThis.AtlasRecommendations.recommendQuiz([
    { id: 'math', title: 'Math', questions: [{ id: 'm1' }] },
    { id: 'science', title: 'Science', questions: [{ id: 's1' }] }
  ], {
    m1: { attempts: 6, incorrect: 4 },
    s1: { attempts: 4, incorrect: 1 }
  }, []);
  assert.equal(result.quiz.id, 'math');
  assert.match(result.reason, /missed 4 of 6/);
});
