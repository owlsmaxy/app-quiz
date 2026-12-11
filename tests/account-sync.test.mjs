import assert from 'node:assert/strict';
import test from 'node:test';
import '../account-sync.js';

const sync = globalThis.AtlasAccountSync;

const sampleState = () => ({
  profile: { name: 'Student One', education: { countryId: 'KE', levelId: 'university' } },
  settings: { theme: 'system', notifications: true, automationContinue: false, automationBadges: false },
  stats: { xp: 75, activeDates: ['2026-11-18', '2026-11-19'] },
  history: Array.from({ length: 5 }, (_, index) => ({
    quizId: 'biology-101',
    title: 'Cell Biology',
    date: `2026-11-1${index}T10:00:00.000Z`,
    correct: 3,
    total: 4,
    xp: 55
  })),
  quizAttempts: [],
  questionStats: {
    'cell-1': { attempts: 2, correct: 1, incorrect: 1 }
  },
  questionStatsLocal: {
    'cell-1': { attempts: 2, correct: 1, incorrect: 1 }
  }
});

test('guest merge batches have stable IDs and retain detailed attempts', () => {
  const state = sampleState();
  const first = sync.makeMergeBatches(state, 'install-123456789012345');
  const retry = sync.makeMergeBatches(state, 'install-123456789012345');

  assert.deepEqual(first, retry);
  assert.equal(first.flatMap(batch => batch.attempts || []).length, 5);
  assert.equal(first[0].profile.display_name, 'Student One');
  assert.equal(first[0].notification_preferences.daily_reminder_enabled, true);
  assert.equal(first[0].profile.preferences.automation_continue, false);
  assert.equal(first[0].profile.preferences.automation_badges, false);
});

test('a network failure after a committed batch is safely retried without duplicate attempts', async () => {
  const state = sampleState();
  const sourceId = 'install-123456789012345';
  const committedReceipts = new Set();
  const savedAttempts = new Map();
  let shouldLoseResponse = true;

  const sendBatch = async batch => {
    for (const attempt of batch.attempts || []) savedAttempts.set(attempt.client_id, attempt);
    committedReceipts.add(batch.batch_id);
    if (shouldLoseResponse && committedReceipts.size === 2) {
      shouldLoseResponse = false;
      throw new Error('simulated dropped response');
    }
    return { data: { batch_id: batch.batch_id } };
  };
  const confirm = async ids => ({ data: ids.filter(id => committedReceipts.has(id)).map(batch_id => ({ batch_id })) });

  await assert.rejects(sync.mergeGuestState(state, sourceId, sendBatch, confirm), /dropped response/);
  const result = await sync.mergeGuestState(state, sourceId, sendBatch, confirm);

  assert.equal(result.attempts, 5);
  assert.equal(savedAttempts.size, 5);
  assert.equal(committedReceipts.size, sync.makeMergeBatches(state, sourceId).length);
});

test('local guest history remains unconfirmed when any merge receipt is missing', async () => {
  const state = sampleState();
  await assert.rejects(
    sync.mergeGuestState(state, 'install-123456789012345', async batch => ({ data: { batch_id: batch.batch_id } }), async () => ({ data: [] })),
    /not confirmed every/
  );
});
