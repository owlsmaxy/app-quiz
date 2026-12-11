import assert from 'node:assert/strict';
import test from 'node:test';
import learning from '../subject-learning.js';
import welcome from '../welcome-messages.js';

const questions = [
  ...Array.from({ length: 10 }, (_, index) => ({ id: `b-${index}`, topicId: 'fractions', difficulty: 'beginner' })),
  ...Array.from({ length: 10 }, (_, index) => ({ id: `i-${index}`, topicId: 'fractions', difficulty: 'intermediate' })),
  ...Array.from({ length: 10 }, (_, index) => ({ id: `a-${index}`, topicId: 'fractions', difficulty: 'advanced' })),
  { id: 'other-topic', topicId: 'decimals', difficulty: 'beginner' }
];

test('a topic becomes active only with twenty questions and five at each sub-level', () => {
  assert.equal(learning.topicReadiness(questions).ready, true);
  assert.equal(learning.topicReadiness(questions.slice(0, 19)).ready, false);
  assert.equal(learning.topicReadiness(questions.slice(0, 20)).ready, false);
});

test('topics without a complete question set render an explicit coming-soon state', () => {
  assert.equal(learning.topicAvailabilityLabel({ ready: false }, 0), 'Coming soon · question set under preparation');
  assert.equal(learning.topicAvailabilityLabel({ ready: true }, 30), '30 sample questions');
});

test('a sub-level session cannot include questions from another topic or difficulty', () => {
  const sessionQuestions = learning.questionsForSublevel(questions, 'fractions', 'intermediate');
  assert.equal(sessionQuestions.length, 10);
  assert.ok(sessionQuestions.every(question => question.topicId === 'fractions' && question.difficulty === 'intermediate'));
});

test('next sub-level unlocks at seventy percent after five attempts but remains jumpable', () => {
  const stats = Object.fromEntries(questions.slice(0, 10).map(question => [
    question.id, { attempts: 1, correct: question.id !== 'b-0' ? 1 : 0 }
  ]));
  const statuses = learning.getSublevelStatuses(questions, stats);
  assert.equal(statuses[1].unlocked, true);
  assert.equal(statuses[2].unlocked, false);
  assert.equal(statuses[2].canJumpAhead, true);
});

test('topic progress aggregates attempts and answers without client-supplied scores', () => {
  assert.deepEqual(learning.topicProgress(questions, {
    'b-0': { attempts: 2, correct: 1 },
    'i-0': { attempts: 1, correct: 1 }
  }), { attempts: 3, correct: 2, accuracy: 67, questionsSeen: 2 });
});

test('welcome message selection includes name, subject, and useful context', () => {
  const message = welcome.welcomeMessage({
    name: 'Amina', subject: 'Maths', streak: 4, goalTarget: 10, hour: 9, random: () => 0
  });
  assert.match(message, /Amina/);
  assert.match(message, /Maths/);
  assert.match(message, /4-day streak/);
});
