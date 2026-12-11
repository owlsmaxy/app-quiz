import assert from 'node:assert/strict';
import test from 'node:test';
import '../quiz-engine.js';

const engine = globalThis.AtlasQuizEngine;
const questions = Array.from({ length: 12 }, (_, index) => ({ id: `q-${index}` }));
const fixedRandom = () => 0.5;

test('Quick 10 returns ten unique questions and refuses undersized pools', () => {
  const selected = engine.quickTen(questions, fixedRandom);
  assert.equal(selected.length, 10);
  assert.equal(new Set(selected.map(question => question.id)).size, 10);
  assert.deepEqual(engine.quickTen(questions.slice(0, 9), fixedRandom), []);
});

test('endless practice exhausts each cycle before repeating and avoids a boundary repeat', () => {
  const pool = questions.slice(0, 3);
  let state = {};
  const firstCycle = [];
  for (let index = 0; index < pool.length; index += 1) {
    const result = engine.nextEndlessQuestion(pool, {}, state, fixedRandom);
    firstCycle.push(result.question.id);
    state = result.state;
  }
  assert.equal(new Set(firstCycle).size, pool.length);

  const next = engine.nextEndlessQuestion(pool, {}, state, fixedRandom);
  assert.notEqual(next.question.id, firstCycle.at(-1));
  assert.equal(next.state.cycle, 2);
});

test('mistaken questions receive higher priority in the next weighted cycle', () => {
  const pool = questions.slice(0, 3);
  const ordered = engine.weightedQuestionOrder(pool, { 'q-1': { incorrect: 4 } }, fixedRandom);
  assert.equal(ordered[0].id, 'q-1');
});

test('question statistics count answered responses but ignore skipped questions', () => {
  const stats = engine.recordQuestionStats({}, [
    { question: questions[0], answered: true, correct: true },
    { question: questions[1], answered: true, correct: false },
    { question: questions[2], answered: false, correct: false }
  ]);
  assert.deepEqual(stats, {
    'q-0': { attempts: 1, correct: 1, incorrect: 0 },
    'q-1': { attempts: 1, correct: 0, incorrect: 1 }
  });
});
