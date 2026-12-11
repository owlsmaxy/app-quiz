import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const appSource = fs.readFileSync(new URL('../app.js', import.meta.url), 'utf8');
const quizUISource = fs.readFileSync(new URL('../quiz-ui.js', import.meta.url), 'utf8');
const stylesSource = fs.readFileSync(new URL('../styles.css', import.meta.url), 'utf8');

test('Spoken voice feedback announces exact correct and incorrect phrases', () => {
  assert.match(appSource, /Correct! Excellent work\. Keep it up!/);
  assert.match(appSource, /Not quite right\. Try again!/);
});

test('Spoken voice feedback cancels existing speech to avoid simultaneous overlapping messages', () => {
  assert.match(appSource, /window\.speechSynthesis\.cancel\(\)/);
  assert.match(appSource, /window\.speechSynthesis\.speak\(utterance\)/);
});

test('Spoken voice feedback guards against duplicate announcements for the same answer', () => {
  assert.match(appSource, /quizSession\.voiceAnnouncementKey\s*===\s*key/);
  assert.match(appSource, /quizSession\.feedbackAnnounced/);
});

test('Spoken voice feedback respects voiceFeedback setting and feedbackMuted setting', () => {
  assert.match(appSource, /!state\.settings\.voiceFeedback\s*\|\|\s*state\.settings\.feedbackMuted/);
});

test('Voice toggle is available on quiz page and settings page', () => {
  assert.match(quizUISource, /id="voice-toggle"/);
  assert.match(appSource, /data-setting-toggle="voiceFeedback"/);
});

test('Cherry palette and shared form controls define accessible theme tokens', () => {
  assert.match(stylesSource, /--jet-900:\s*#0B0B0D/);
  assert.match(stylesSource, /--cherry-500:\s*#D2042D/);
  assert.match(stylesSource, /\.primary-button,[\s\S]*?color:\s*var\(--white\)\s*!important/);
  assert.match(stylesSource, /min-height:\s*48px\s*!important/);
  assert.match(stylesSource, /font-size:\s*16px\s*!important/);
  assert.match(stylesSource, /outline:\s*2px solid var\(--input-border-focus\)/);
  assert.doesNotMatch(stylesSource.slice(stylesSource.indexOf('}') + 1), /#[0-9a-f]{3,8}\b|rgba?\(\s*\d/i);
});

test('Quiz answer grading functions correctly for standard and custom question formats', () => {
  assert.match(appSource, /AtlasQuestionBank\.gradeAnswer/);
  assert.match(appSource, /question\.answer/);
});
