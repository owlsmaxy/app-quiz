import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const migration = fs.readFileSync(new URL('../supabase/migrations/20261120000100_account_progress_sync.sql', import.meta.url), 'utf8');

test('account progress tables all enable row-level security and define owner-scoped policies', () => {
  for (const table of ['profiles', 'quiz_attempts', 'question_stats', 'streaks', 'notification_prefs', 'account_merge_batches']) {
    assert.match(migration, new RegExp(`alter table public\\.${table} enable row level security`, 'i'), `${table} must enable RLS`);
    const tablePolicies = migration.match(new RegExp(`create policy [^;]+ on public\\.${table}[^;]+;`, 'gi')) || [];
    assert.ok(tablePolicies.length > 0, `${table} must define owner policies`);
    assert.ok(tablePolicies.every(policy => /auth\.uid\(\)/i.test(policy)), `${table} policies must scope rows to auth.uid()`);
  }
});

test('account progress migration is safe to re-run and acknowledges committed merge batches', () => {
  for (const table of ['question_stats', 'streaks', 'notification_prefs', 'account_merge_batches']) {
    assert.match(migration, new RegExp(`create table if not exists public\\.${table}`, 'i'), `${table} creation must be repeatable`);
  }
  assert.match(migration, /add column if not exists learning_state/i);
  assert.match(migration, /create unique index if not exists quiz_attempts_user_client_id_idx/i);
  assert.match(migration, /drop policy if exists attempts_select_own/i);
  assert.match(migration, /drop trigger if exists quiz_attempts_force_unverified/i);
  assert.match(migration, /select 1 from public\.account_merge_batches[\s\S]+?return jsonb_build_object\('batch_id', batch_key, 'duplicate', true\)/i);
});

test('client-written attempt scores and streak rows cannot be marked verified', () => {
  assert.match(migration, /create trigger quiz_attempts_force_unverified[\s\S]+?execute function public\.keep_client_progress_unverified\(\)/i);
  assert.match(migration, /create trigger streaks_force_unverified[\s\S]+?execute function public\.keep_client_progress_unverified\(\)/i);
  assert.match(migration, /new\.verified := false/i);
  assert.match(migration, /quiz_attempts_score_not_above_total check \(score <= total_questions\)/i);
  assert.match(migration, /not between 0 and \(item ->> 'total_questions'\)::integer/i);
  assert.match(migration, /create or replace function public\.merge_guest_progress\(p_batch jsonb\)/i);
  assert.match(migration, /on conflict \(user_id, client_id\)[\s\S]+?do nothing/i);
});

test('the account deletion RPC removes all account-owned Phase 2 rows', () => {
  for (const table of ['quiz_attempts', 'question_stats', 'streaks', 'notification_prefs', 'account_merge_batches', 'learning_progress', 'profiles']) {
    assert.match(migration, new RegExp(`delete from public\\.${table} where`, 'i'), `${table} must be deleted`);
  }
});
