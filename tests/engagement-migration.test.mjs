import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const migration = fs.readFileSync(new URL('../supabase/migrations/20261122000100_phase_three_engagement.sql', import.meta.url), 'utf8');

test('Phase 3 tables enable RLS and user-owned rows have auth.uid-scoped policies', () => {
  for (const table of ['engagement_quiz_keys', 'daily_challenges', 'streak_freeze_usage', 'exam_plans']) {
    assert.match(migration, new RegExp(`alter table public\\.${table} enable row level security`, 'i'));
  }
  for (const table of ['daily_challenges', 'streak_freeze_usage', 'exam_plans']) {
    const policies = migration.match(new RegExp(`create policy [^;]+ on public\\.${table}[^;]+;`, 'gi')) || [];
    assert.ok(policies.length, `${table} should have owner policies`);
    assert.ok(policies.every(policy => /auth\.uid\(\)/i.test(policy)));
  }
  assert.match(migration, /revoke all on public\.engagement_quiz_keys from anon, authenticated/i);
});

test('engagement schema additions and seeded quiz keys are repeatable', () => {
  for (const column of ['daily_goal', 'in_app_enabled', 'push_enabled', 'email_enabled', 'verified', 'correct_streak', 'next_review_at']) {
    assert.match(migration, new RegExp(`add column if not exists ${column}`, 'i'), `${column} should be repeatable`);
  }
  assert.match(migration, /create table if not exists public\.daily_challenges/i);
  assert.match(migration, /create table if not exists public\.exam_plans/i);
  assert.match(migration, /on conflict \(quiz_id\) do update/i);
  assert.doesNotMatch(migration, /premium-ai/);
});

test('only server grading RPCs can create verified attempts and stats', () => {
  assert.match(migration, /current_setting\('atlas\.verified_engagement_write', true\) is distinct from 'on'/i);
  assert.match(migration, /revoke insert, update, delete on public\.quiz_attempts, public\.question_stats, public\.streaks from anon, authenticated/i);
  assert.match(migration, /create or replace function public\.complete_validated_quiz\([\s\S]+?quiz_key\.correct_answers\[item_index\]/i);
  assert.match(migration, /if existing_attempt\.verified then[\s\S]+?update public\.quiz_attempts set[\s\S]+?verified = true/i);
  assert.match(migration, /create or replace function public\.complete_daily_challenge\([\s\S]+?get_daily_challenge\(\)/i);
  assert.match(migration, /complete_daily_challenge\(p_answers jsonb, p_challenge_date date\)[\s\S]+?p_challenge_date is distinct from today/i);
  assert.match(migration, /answer = 'null'::jsonb then\s+raise exception 'Every quiz question must be answered'/i);
  assert.match(migration, /p_answers -> answer_index = 'null'::jsonb then\s+raise exception 'Every daily challenge question must be answered'/i);
  assert.match(migration, /p_activity_date - 2[\s\S]+?streak_freeze_usage/i);
  assert.match(migration, /on conflict \(user_id, achievement_id\) do nothing/i);
});

test('server summary reads verified activity and account deletion includes Phase 3 data', () => {
  assert.match(migration, /create or replace function public\.get_engagement_summary\(\)[\s\S]+?verified = true/i);
  for (const table of ['daily_challenges', 'streak_freeze_usage', 'exam_plans']) {
    assert.match(migration, new RegExp(`delete from public\\.${table} where`, 'i'));
  }
  assert.match(migration, /rollback[\s\S]+?engagement_quiz_keys,[\s\S]+?daily_challenges,[\s\S]+?streak_freeze_usage,[\s\S]+?exam_plans/i);
});
