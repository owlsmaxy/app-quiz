-- Account progress synchronization. Client-reported quiz scores and streak dates
-- remain unverified and must never be used to grant Plus or authoritative streaks.

alter table public.profiles
  add column if not exists learning_state jsonb not null default '{}'::jsonb;

alter table public.quiz_attempts
  add column if not exists client_id text,
  add column if not exists quiz_id text not null default '',
  add column if not exists category text not null default '',
  add column if not exists xp integer not null default 0 check (xp >= 0),
  add column if not exists premium_quiz boolean not null default false,
  add column if not exists verified boolean not null default false;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'quiz_attempts_score_not_above_total'
      and conrelid = 'public.quiz_attempts'::regclass
  ) then
    alter table public.quiz_attempts
      add constraint quiz_attempts_score_not_above_total check (score <= total_questions);
  end if;
end;
$$;

create unique index if not exists quiz_attempts_user_client_id_idx
  on public.quiz_attempts(user_id, client_id) where client_id is not null;
create index if not exists quiz_attempts_user_client_idx on public.quiz_attempts(user_id, client_id);

create table if not exists public.question_stats (
  user_id uuid not null references auth.users(id) on delete cascade,
  source_id text not null check (char_length(source_id) between 16 and 80),
  question_id text not null check (char_length(question_id) between 1 and 160),
  attempts integer not null check (attempts >= 0),
  correct integer not null check (correct >= 0),
  incorrect integer not null check (incorrect >= 0),
  updated_at timestamptz not null default now(),
  primary key (user_id, source_id, question_id),
  check (attempts = correct + incorrect)
);

create table if not exists public.streaks (
  user_id uuid not null references auth.users(id) on delete cascade,
  source_id text not null check (char_length(source_id) between 16 and 80),
  activity_date date not null,
  activity_count integer not null default 1 check (activity_count between 1 and 1000),
  verified boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, source_id, activity_date)
);

create table if not exists public.notification_prefs (
  user_id uuid primary key references auth.users(id) on delete cascade,
  daily_reminder_enabled boolean not null default false,
  reminder_time time not null default '18:00',
  timezone text not null default 'Africa/Nairobi' check (char_length(timezone) between 1 and 80),
  quiet_start time not null default '21:00',
  quiet_end time not null default '08:00',
  weekly_email_enabled boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.account_merge_batches (
  user_id uuid not null references auth.users(id) on delete cascade,
  batch_id text not null check (char_length(batch_id) between 1 and 160),
  merged_at timestamptz not null default now(),
  primary key (user_id, batch_id)
);

create index if not exists question_stats_user_question_idx on public.question_stats(user_id, question_id);
create index if not exists streaks_user_date_idx on public.streaks(user_id, activity_date desc);

alter table public.profiles enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.question_stats enable row level security;
alter table public.streaks enable row level security;
alter table public.notification_prefs enable row level security;
alter table public.account_merge_batches enable row level security;

drop policy if exists attempts_select_own on public.quiz_attempts;
drop policy if exists attempts_insert_own on public.quiz_attempts;
drop policy if exists attempts_update_own on public.quiz_attempts;
drop policy if exists attempts_delete_own on public.quiz_attempts;
create policy attempts_select_own on public.quiz_attempts
  for select to authenticated using ((select auth.uid()) = user_id);
create policy attempts_insert_own on public.quiz_attempts
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy attempts_update_own on public.quiz_attempts
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy attempts_delete_own on public.quiz_attempts
  for delete to authenticated using ((select auth.uid()) = user_id);

drop policy if exists profiles_insert_own on public.profiles;
drop policy if exists profiles_delete_own on public.profiles;
create policy profiles_insert_own on public.profiles
  for insert to authenticated with check ((select auth.uid()) = id);
create policy profiles_delete_own on public.profiles
  for delete to authenticated using ((select auth.uid()) = id);

drop policy if exists question_stats_select_own on public.question_stats;
drop policy if exists question_stats_insert_own on public.question_stats;
drop policy if exists question_stats_update_own on public.question_stats;
drop policy if exists question_stats_delete_own on public.question_stats;
create policy question_stats_select_own on public.question_stats
  for select to authenticated using ((select auth.uid()) = user_id);
create policy question_stats_insert_own on public.question_stats
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy question_stats_update_own on public.question_stats
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy question_stats_delete_own on public.question_stats
  for delete to authenticated using ((select auth.uid()) = user_id);

drop policy if exists streaks_select_own on public.streaks;
drop policy if exists streaks_insert_own on public.streaks;
drop policy if exists streaks_update_own on public.streaks;
drop policy if exists streaks_delete_own on public.streaks;
create policy streaks_select_own on public.streaks
  for select to authenticated using ((select auth.uid()) = user_id);
create policy streaks_insert_own on public.streaks
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy streaks_update_own on public.streaks
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy streaks_delete_own on public.streaks
  for delete to authenticated using ((select auth.uid()) = user_id);

drop policy if exists notification_prefs_select_own on public.notification_prefs;
drop policy if exists notification_prefs_insert_own on public.notification_prefs;
drop policy if exists notification_prefs_update_own on public.notification_prefs;
drop policy if exists notification_prefs_delete_own on public.notification_prefs;
create policy notification_prefs_select_own on public.notification_prefs
  for select to authenticated using ((select auth.uid()) = user_id);
create policy notification_prefs_insert_own on public.notification_prefs
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy notification_prefs_update_own on public.notification_prefs
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy notification_prefs_delete_own on public.notification_prefs
  for delete to authenticated using ((select auth.uid()) = user_id);

drop policy if exists account_merge_batches_select_own on public.account_merge_batches;
create policy account_merge_batches_select_own on public.account_merge_batches
  for select to authenticated using ((select auth.uid()) = user_id);

create or replace function public.keep_client_progress_unverified()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if auth.uid() is not null then
    new.user_id := auth.uid();
    new.verified := false;
  end if;
  return new;
end;
$$;

drop trigger if exists quiz_attempts_force_unverified on public.quiz_attempts;
create trigger quiz_attempts_force_unverified
  before insert or update on public.quiz_attempts
  for each row execute function public.keep_client_progress_unverified();
drop trigger if exists streaks_force_unverified on public.streaks;
create trigger streaks_force_unverified
  before insert or update on public.streaks
  for each row execute function public.keep_client_progress_unverified();

create or replace function public.merge_guest_progress(p_batch jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  current_user_id uuid := auth.uid();
  item jsonb;
  batch_key text;
  attempt_count integer := 0;
  question_stat_count integer := 0;
  streak_count integer := 0;
  profile_data jsonb;
  preference_data jsonb;
begin
  if current_user_id is null then raise exception 'Authentication required'; end if;
  if jsonb_typeof(p_batch) <> 'object' then raise exception 'Invalid merge batch'; end if;
  batch_key := p_batch ->> 'batch_id';
  if batch_key is null or char_length(batch_key) < 1 or char_length(batch_key) > 160 then
    raise exception 'Invalid merge batch ID';
  end if;

  if exists (
    select 1 from public.account_merge_batches
    where user_id = current_user_id and batch_id = batch_key
  ) then
    return jsonb_build_object('batch_id', batch_key, 'duplicate', true);
  end if;

  if jsonb_typeof(coalesce(p_batch -> 'attempts', '[]'::jsonb)) <> 'array'
    or jsonb_typeof(coalesce(p_batch -> 'question_stats', '[]'::jsonb)) <> 'array'
    or jsonb_typeof(coalesce(p_batch -> 'streaks', '[]'::jsonb)) <> 'array' then
    raise exception 'Merge batch collections must be arrays';
  end if;

  if jsonb_array_length(coalesce(p_batch -> 'attempts', '[]'::jsonb)) > 3
    or jsonb_array_length(coalesce(p_batch -> 'question_stats', '[]'::jsonb)) > 100
    or jsonb_array_length(coalesce(p_batch -> 'streaks', '[]'::jsonb)) > 60 then
    raise exception 'Merge batch exceeds its size limit';
  end if;

  profile_data := p_batch -> 'profile';
  if profile_data is not null then
    if jsonb_typeof(profile_data) <> 'object'
      or char_length(coalesce(profile_data ->> 'display_name', '')) not between 2 and 80
      or char_length(coalesce(profile_data ->> 'country_code', '')) not between 2 and 8
      or pg_column_size(coalesce(profile_data -> 'preferences', '{}'::jsonb)) > 20000
      or pg_column_size(coalesce(profile_data -> 'learning_state', '{}'::jsonb)) > 50000 then
      raise exception 'Invalid profile data';
    end if;
    insert into public.profiles (id, display_name, country_code, preferences, learning_state)
    values (
      current_user_id,
      profile_data ->> 'display_name',
      profile_data ->> 'country_code',
      coalesce(profile_data -> 'preferences', '{}'::jsonb),
      coalesce(profile_data -> 'learning_state', '{}'::jsonb)
    )
    on conflict (id) do update set
      display_name = excluded.display_name,
      country_code = excluded.country_code,
      preferences = excluded.preferences,
      learning_state = excluded.learning_state;
  end if;

  preference_data := p_batch -> 'notification_preferences';
  if preference_data is not null then
    insert into public.notification_prefs (
      user_id, daily_reminder_enabled, reminder_time, timezone,
      quiet_start, quiet_end, weekly_email_enabled
    ) values (
      current_user_id,
      coalesce((preference_data ->> 'daily_reminder_enabled')::boolean, false),
      coalesce((preference_data ->> 'reminder_time')::time, '18:00'::time),
      coalesce(nullif(preference_data ->> 'timezone', ''), 'Africa/Nairobi'),
      coalesce((preference_data ->> 'quiet_start')::time, '21:00'::time),
      coalesce((preference_data ->> 'quiet_end')::time, '08:00'::time),
      coalesce((preference_data ->> 'weekly_email_enabled')::boolean, false)
    )
    on conflict (user_id) do update set
      daily_reminder_enabled = excluded.daily_reminder_enabled,
      reminder_time = excluded.reminder_time,
      timezone = excluded.timezone,
      quiet_start = excluded.quiet_start,
      quiet_end = excluded.quiet_end,
      weekly_email_enabled = excluded.weekly_email_enabled,
      updated_at = now();
  end if;

  for item in select value from jsonb_array_elements(coalesce(p_batch -> 'attempts', '[]'::jsonb))
  loop
    if char_length(coalesce(item ->> 'client_id', '')) not between 1 and 160
      or char_length(coalesce(item ->> 'title', '')) not between 1 and 120
      or coalesce((item ->> 'total_questions')::integer, 0) not between 1 and 200
      or coalesce((item ->> 'score')::integer, -1) not between 0 and (item ->> 'total_questions')::integer
      or coalesce((item ->> 'xp')::integer, 0) not between 0 and 100000
      or pg_column_size(coalesce(item -> 'answers', '[]'::jsonb)) > 100000 then
      raise exception 'Invalid quiz attempt in merge batch';
    end if;
    insert into public.quiz_attempts (
      user_id, client_id, quiz_id, title, category, score, total_questions,
      duration_seconds, xp, premium_quiz, answers, completed_at, verified
    ) values (
      current_user_id,
      item ->> 'client_id',
      left(coalesce(item ->> 'quiz_id', ''), 120),
      item ->> 'title',
      left(coalesce(item ->> 'category', ''), 40),
      (item ->> 'score')::integer,
      (item ->> 'total_questions')::integer,
      nullif(item ->> 'duration_seconds', '')::integer,
      coalesce((item ->> 'xp')::integer, 0),
      coalesce((item ->> 'premium_quiz')::boolean, false),
      coalesce(item -> 'answers', '[]'::jsonb),
      coalesce((item ->> 'completed_at')::timestamptz, now()),
      false
    ) on conflict (user_id, client_id) where client_id is not null do nothing;
    attempt_count := attempt_count + 1;
  end loop;

  for item in select value from jsonb_array_elements(coalesce(p_batch -> 'question_stats', '[]'::jsonb))
  loop
    if char_length(coalesce(item ->> 'source_id', '')) not between 16 and 80
      or char_length(coalesce(item ->> 'question_id', '')) not between 1 and 160
      or coalesce((item ->> 'attempts')::integer, -1) < 0
      or coalesce((item ->> 'correct')::integer, -1) < 0
      or coalesce((item ->> 'incorrect')::integer, -1) < 0
      or (item ->> 'attempts')::integer <> (item ->> 'correct')::integer + (item ->> 'incorrect')::integer then
      raise exception 'Invalid question statistics in merge batch';
    end if;
    insert into public.question_stats (user_id, source_id, question_id, attempts, correct, incorrect)
    values (
      current_user_id, item ->> 'source_id', item ->> 'question_id',
      (item ->> 'attempts')::integer, (item ->> 'correct')::integer, (item ->> 'incorrect')::integer
    )
    on conflict (user_id, source_id, question_id) do update set
      attempts = excluded.attempts,
      correct = excluded.correct,
      incorrect = excluded.incorrect,
      updated_at = now()
    where excluded.attempts >= public.question_stats.attempts;
    question_stat_count := question_stat_count + 1;
  end loop;

  for item in select value from jsonb_array_elements(coalesce(p_batch -> 'streaks', '[]'::jsonb))
  loop
    if char_length(coalesce(item ->> 'source_id', '')) not between 16 and 80
      or (item ->> 'activity_date')::date < current_date - 365
      or (item ->> 'activity_date')::date > current_date + 1 then
      raise exception 'Invalid streak activity in merge batch';
    end if;
    insert into public.streaks (user_id, source_id, activity_date, activity_count, verified)
    values (current_user_id, item ->> 'source_id', (item ->> 'activity_date')::date, 1, false)
    on conflict (user_id, source_id, activity_date) do update set
      activity_count = greatest(public.streaks.activity_count, excluded.activity_count),
      updated_at = now();
    streak_count := streak_count + 1;
  end loop;

  insert into public.account_merge_batches(user_id, batch_id)
  values (current_user_id, batch_key);

  delete from public.account_merge_batches
  where user_id = current_user_id and merged_at < now() - interval '30 days';

  return jsonb_build_object(
    'batch_id', batch_key,
    'attempts', attempt_count,
    'question_stats', question_stat_count,
    'streaks', streak_count
  );
end;
$$;

revoke all on function public.merge_guest_progress(jsonb) from public;
grant execute on function public.merge_guest_progress(jsonb) to authenticated;

create or replace function public.delete_my_learning_data()
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  current_user_id uuid := auth.uid();
begin
  if current_user_id is null then raise exception 'Authentication required'; end if;
  delete from public.ai_messages where user_id = current_user_id;
  delete from public.ai_conversations where user_id = current_user_id;
  delete from public.ai_usage_daily where user_id = current_user_id;
  delete from public.certificates where user_id = current_user_id;
  delete from public.user_achievements where user_id = current_user_id;
  delete from public.quiz_attempts where user_id = current_user_id;
  delete from public.question_stats where user_id = current_user_id;
  delete from public.streaks where user_id = current_user_id;
  delete from public.notification_prefs where user_id = current_user_id;
  delete from public.account_merge_batches where user_id = current_user_id;
  delete from public.learning_progress where user_id = current_user_id;
  delete from public.profiles where id = current_user_id;
end;
$$;

revoke all on function public.delete_my_learning_data() from public;
grant execute on function public.delete_my_learning_data() to authenticated;

-- Rollback: export user data first. Then drop these two functions and their grants,
-- the two quiz/streak triggers and keep_client_progress_unverified(), all policies
-- created above, indexes, and the question_stats, streaks, notification_prefs, and
-- account_merge_batches tables. Finally remove learning_state and the added
-- quiz_attempts columns/constraint/indexes. Do not drop the pre-existing profiles
-- or quiz_attempts tables; they belong to the initial schema migration.
