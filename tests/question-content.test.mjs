import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import content from '../question-content.js';
import { parseCsv, validateRows } from '../scripts/import-questions.mjs';

globalThis.window = globalThis;
await import('../question-bank.js');
const dataUrl = new URL('../question-data/primary-primary-math-upper.json', import.meta.url);
const mathQuestions = JSON.parse(await readFile(dataUrl, 'utf8'));

test('new question schema rejects invalid answer indices and accepts unreviewed content', () => {
  const valid = mathQuestions[0];
  assert.equal(content.validateQuestion(valid).valid, true);
  assert.equal(content.validateQuestion({ ...valid, answerIndex: valid.options.length }).valid, false);
  assert.equal(content.validateQuestion({ ...valid, reviewed: 'false' }).valid, false);
});

test('legacy bank questions adapt to the expanded schema without losing old grading data', () => {
  const legacy = globalThis.AtlasQuestionBank.questions;
  assert.equal(legacy.length, 18);
  const adapted = legacy.map(content.adaptLegacyQuestion);
  assert.equal(adapted[0].question, legacy[0].prompt);
  assert.equal(adapted[0].answerIndex, 1);
  assert.equal(adapted[0].reviewed, false);
  assert.ok(adapted.every(question => question.curriculumTag === 'unverified'));
  assert.deepEqual(adapted[2].answerIndex, [0]);
});

test('the seeded fraction topic has 30 questions split evenly across its sub-levels', () => {
  assert.equal(mathQuestions.length, 30);
  assert.equal(new Set(mathQuestions.map(question => question.topic)).size, 1);
  assert.deepEqual(
    Object.fromEntries(['beginner', 'intermediate', 'advanced'].map(level => [
      level, mathQuestions.filter(question => question.difficulty === level).length
    ])),
    { beginner: 10, intermediate: 10, advanced: 10 }
  );
  assert.ok(mathQuestions.every(question => question.reviewed === false && question.curriculumTag === 'unverified'));
  assert.ok(mathQuestions.every(question => content.validateQuestion(question).valid));
});

test('lazy loader caches successful data but retries after a network failure', async () => {
  let calls = 0;
  const loader = content.createLoader(async () => {
    calls += 1;
    return { ok: true, json: async () => mathQuestions };
  }, '/question-data/', ['primary|primary-math-upper']);
  assert.equal(loader.hasDataset('primary', 'primary-math-upper'), true);
  assert.equal(loader.hasDataset('primary', 'missing-subject'), false);
  const [first, concurrent] = await Promise.all([
    loader.load('primary', 'primary-math-upper'),
    loader.load('primary', 'primary-math-upper')
  ]);
  assert.equal(calls, 1);
  assert.deepEqual(first, concurrent);
  await loader.load('primary', 'primary-math-upper');
  assert.equal(calls, 1);
  first[0].tags.push('local mutation');
  assert.ok(!(await loader.load('primary', 'primary-math-upper'))[0].tags.includes('local mutation'));

  let attempts = 0;
  const retrying = content.createLoader(async () => {
    attempts += 1;
    if (attempts === 1) throw new Error('offline');
    return { ok: true, json: async () => mathQuestions.slice(0, 1) };
  });
  await assert.rejects(retrying.load('primary', 'primary-math-upper'), /offline/);
  assert.equal((await retrying.load('primary', 'primary-math-upper')).length, 1);
});

test('importer parses CSV arrays and flags duplicate IDs and invalid answer indices', () => {
  const csv = [
    'id,level,subject,unit,topic,subtopic,difficulty,examStyle,curriculumTag,question,options,answerIndex,explanation,tags,reviewed',
    'q1,primary,math,Numbers,fractions,parts,beginner,practice,unverified,"Which is one half?","[""1/2"",""1/3""]",0,"One of two equal parts.","fractions|halves",false'
  ].join('\n');
  const [question] = parseCsv(csv);
  assert.equal(question.answerIndex, 0);
  assert.deepEqual(question.options, ['1/2', '1/3']);
  assert.equal(validateRows([question, { ...question, id: 'q2', answerIndex: 2 }]).valid, false);
  assert.match(validateRows([question, { ...question }]).errors.join(' '), /duplicate question ID/);
});

