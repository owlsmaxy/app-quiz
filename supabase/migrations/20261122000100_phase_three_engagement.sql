-- Phase 3 engagement data. All authoritative activity is written by the grading RPCs.

alter table public.notification_prefs
  add column if not exists daily_goal integer not null default 10,
  add column if not exists in_app_enabled boolean not null default true,
  add column if not exists push_enabled boolean not null default false,
  add column if not exists email_enabled boolean not null default false;

alter table public.question_stats
  add column if not exists verified boolean not null default false,
  add column if not exists correct_streak integer not null default 0,
  add column if not exists review_interval_days integer not null default 1,
  add column if not exists last_answered_at timestamptz,
  add column if not exists next_review_at timestamptz;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'notification_prefs_daily_goal_range'
      and conrelid = 'public.notification_prefs'::regclass
  ) then
    alter table public.notification_prefs
      add constraint notification_prefs_daily_goal_range check (daily_goal between 5 and 50);
  end if;
  if not exists (
    select 1 from pg_constraint
    where conname = 'question_stats_review_interval_range'
      and conrelid = 'public.question_stats'::regclass
  ) then
    alter table public.question_stats
      add constraint question_stats_review_interval_range check (review_interval_days in (1, 3, 7, 14));
  end if;
end;
$$;

create table if not exists public.engagement_quiz_keys (
  quiz_id text primary key,
  title text not null,
  category text not null,
  correct_answers smallint[] not null check (cardinality(correct_answers) = 5)
);

create table if not exists public.daily_challenges (
  user_id uuid not null references auth.users(id) on delete cascade,
  challenge_date date not null,
  quiz_attempt_id uuid not null references public.quiz_attempts(id) on delete cascade,
  score integer not null check (score between 0 and 5),
  completed_at timestamptz not null default now(),
  primary key (user_id, challenge_date)
);

create table if not exists public.streak_freeze_usage (
  user_id uuid not null references auth.users(id) on delete cascade,
  week_start date not null,
  freeze_date date not null,
  used_at timestamptz not null default now(),
  primary key (user_id, week_start),
  unique (user_id, freeze_date)
);

create table if not exists public.exam_plans (
  user_id uuid primary key references auth.users(id) on delete cascade,
  subject text not null check (char_length(subject) between 1 and 120),
  exam_date date not null,
  daily_target integer not null default 10 check (daily_target between 5 and 50),
  target_questions integer not null default 100 check (target_questions between 5 and 2000),
  topics jsonb not null default '[]'::jsonb check (jsonb_typeof(topics) = 'array'),
  updated_at timestamptz not null default now()
);

alter table public.exam_plans
  add column if not exists target_questions integer not null default 100;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'exam_plans_target_questions_range'
      and conrelid = 'public.exam_plans'::regclass
  ) then
    alter table public.exam_plans
      add constraint exam_plans_target_questions_range check (target_questions between 5 and 2000);
  end if;
end;
$$;

create index if not exists daily_challenges_user_date_idx
  on public.daily_challenges(user_id, challenge_date desc);
create index if not exists question_stats_review_due_idx
  on public.question_stats(user_id, next_review_at) where verified = true;
create index if not exists streak_freeze_user_week_idx
  on public.streak_freeze_usage(user_id, week_start desc);

alter table public.engagement_quiz_keys enable row level security;
alter table public.daily_challenges enable row level security;
alter table public.streak_freeze_usage enable row level security;
alter table public.exam_plans enable row level security;

drop policy if exists daily_challenges_select_own on public.daily_challenges;
create policy daily_challenges_select_own on public.daily_challenges
  for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists streak_freeze_usage_select_own on public.streak_freeze_usage;
create policy streak_freeze_usage_select_own on public.streak_freeze_usage
  for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists exam_plans_select_own on public.exam_plans;
drop policy if exists exam_plans_insert_own on public.exam_plans;
drop policy if exists exam_plans_update_own on public.exam_plans;
drop policy if exists exam_plans_delete_own on public.exam_plans;
create policy exam_plans_select_own on public.exam_plans
  for select to authenticated using ((select auth.uid()) = user_id);
create policy exam_plans_insert_own on public.exam_plans
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy exam_plans_update_own on public.exam_plans
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy exam_plans_delete_own on public.exam_plans
  for delete to authenticated using ((select auth.uid()) = user_id);

revoke all on public.engagement_quiz_keys from anon, authenticated;
revoke insert, update, delete on public.daily_challenges, public.streak_freeze_usage from anon, authenticated;
revoke insert, update, delete on public.quiz_attempts, public.question_stats, public.streaks from anon, authenticated;
grant select on public.daily_challenges, public.streak_freeze_usage to authenticated;
grant select, insert, update, delete on public.exam_plans to authenticated;

insert into public.engagement_quiz_keys (quiz_id, title, category, correct_answers) values
  ('math-foundations', 'Math Foundations', 'math', array[1,2,2,3,1]::smallint[]),
  ('math-algebra', 'Algebra Essentials', 'math', array[2,1,2,2,2]::smallint[]),
  ('code-basics', 'Coding Fundamentals', 'code', array[0,0,0,1,0]::smallint[]),
  ('code-web', 'How the Web Works', 'code', array[0,0,0,0,0]::smallint[]),
  ('science-space', 'Our Solar System', 'science', array[1,2,0,1,2]::smallint[]),
  ('science-biology', 'Living Systems', 'science', array[0,1,0,2,1]::smallint[]),
  ('history-ancient', 'Ancient Civilizations', 'history', array[0,0,1,0,1]::smallint[]),
  ('history-modern', 'A Turning Point: 20th Century', 'history', array[2,2,1,2,0]::smallint[])
on conflict (quiz_id) do update set
  title = excluded.title,
  category = excluded.category,
  correct_answers = excluded.correct_answers;

insert into public.achievements (slug, name, description) values
  ('first-quiz', 'First Steps', 'Complete your first validated quiz.'),
  ('streak-3', 'Three in a Row', 'Build a 3-day learning streak.'),
  ('streak-7', 'A Week of Learning', 'Build a 7-day learning streak.'),
  ('streak-30', 'A Month of Momentum', 'Build a 30-day learning streak.'),
  ('correct-100', 'One Hundred Bright Answers', 'Answer 100 questions correctly.'),
  ('topic-mastery', 'Topic Mastery', 'Reach 90% accuracy over at least 20 topic answers.'),
  ('daily-challenge-5', 'Challenge Regular', 'Complete five daily challenges.')
on conflict (slug) do update set
  name = excluded.name,
  description = excluded.description;

create or replace function public.keep_client_progress_unverified()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if auth.uid() is not null
    and current_setting('atlas.verified_engagement_write', true) is distinct from 'on' then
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
drop trigger if exists question_stats_force_unverified on public.question_stats;
create trigger question_stats_force_unverified
  before insert or update on public.question_stats
  for each row execute function public.keep_client_progress_unverified();

create or replace function public.record_engagement_activity(p_user_id uuid, p_activity_date date)
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  freeze_week date := date_trunc('week', p_activity_date::timestamp)::date;
  freeze_date date := p_activity_date - 1;
  inserted_rows integer;
begin
  insert into public.streaks (user_id, source_id, activity_date, activity_count, verified)
  values (p_user_id, 'verified-engagement', p_activity_date, 1, true)
  on conflict (user_id, source_id, activity_date) do update set
    activity_count = greatest(public.streaks.activity_count, excluded.activity_count),
    verified = true,
    updated_at = now();

  if not exists (
      select 1 from public.streaks
      where user_id = p_user_id and verified = true and activity_date = freeze_date
    )
    and exists (
      select 1 from public.streaks
      where user_id = p_user_id and verified = true and activity_date = p_activity_date - 2
    ) then
    insert into public.streak_freeze_usage (user_id, week_start, freeze_date)
    values (p_user_id, freeze_week, freeze_date)
    on conflict do nothing;
    get diagnostics inserted_rows = row_count;
    if inserted_rows > 0 then
      insert into public.streaks (user_id, source_id, activity_date, activity_count, verified)
      values (p_user_id, 'streak-freeze', freeze_date, 1, true)
      on conflict (user_id, source_id, activity_date) do nothing;
      return true;
    end if;
  end if;
  return false;
end;
$$;

create or replace function public.refresh_engagement_badges(p_user_id uuid)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  quiz_count integer;
  correct_count integer;
  max_streak integer;
  challenge_count integer;
  has_mastery boolean;
begin
  select count(*), coalesce(sum(score), 0)
    into quiz_count, correct_count
    from public.quiz_attempts
    where user_id = p_user_id and verified = true;

  with active_days as (
    select distinct activity_date
    from public.streaks
    where user_id = p_user_id and verified = true
  ), grouped_days as (
    select activity_date - row_number() over (order by activity_date)::integer as streak_group
    from active_days
  )
  select coalesce(max(day_count), 0) into max_streak
  from (select count(*) as day_count from grouped_days group by streak_group) streak_lengths;

  select count(*) into challenge_count
  from public.daily_challenges where user_id = p_user_id;

  select exists (
    select 1 from public.question_stats
    where user_id = p_user_id and verified = true
    group by split_part(question_id, ':', 1)
    having sum(attempts) >= 20 and sum(correct)::numeric / nullif(sum(attempts), 0) >= 0.9
  ) into has_mastery;

  insert into public.user_achievements (user_id, achievement_id)
  select p_user_id, id from public.achievements
  where (slug = 'first-quiz' and quiz_count >= 1)
    or (slug = 'streak-3' and max_streak >= 3)
    or (slug = 'streak-7' and max_streak >= 7)
    or (slug = 'streak-30' and max_streak >= 30)
    or (slug = 'correct-100' and correct_count >= 100)
    or (slug = 'topic-mastery' and has_mastery)
    or (slug = 'daily-challenge-5' and challenge_count >= 5)
  on conflict (user_id, achievement_id) do nothing;
end;
$$;

create or replace function public.complete_validated_quiz(
  p_quiz_id text,
  p_answers jsonb,
  p_client_id text,
  p_duration_seconds integer default null
)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  current_user_id uuid := auth.uid();
  quiz_key public.engagement_quiz_keys%rowtype;
  answer jsonb;
  stored_answers jsonb := '[]'::jsonb;
  existing_attempt public.quiz_attempts%rowtype;
  item_index integer := 0;
  correct_count integer := 0;
  is_correct boolean;
  selected_index integer;
  attempt_id uuid;
  activity_date date := (now() at time zone 'Africa/Nairobi')::date;
  freeze_applied boolean;
begin
  if current_user_id is null then raise exception 'Authentication required'; end if;
  if p_client_id is null or char_length(p_client_id) not between 1 and 160 then
    raise exception 'Invalid quiz attempt identifier';
  end if;
  select * into quiz_key from public.engagement_quiz_keys where quiz_id = p_quiz_id;
  if not found then raise exception 'This quiz cannot be verified yet'; end if;
  if jsonb_typeof(p_answers) <> 'array' or jsonb_array_length(p_answers) <> cardinality(quiz_key.correct_answers) then
    raise exception 'The quiz answer list is incomplete';
  end if;

  perform pg_advisory_xact_lock(hashtextextended(current_user_id::text || ':' || p_client_id, 0));
  perform set_config('atlas.verified_engagement_write', 'on', true);
  for answer in select value from jsonb_array_elements(p_answers)
  loop
    item_index := item_index + 1;
    if answer = 'null'::jsonb then
      raise exception 'Every quiz question must be answered';
    end if;
    if jsonb_typeof(answer) <> 'number' or answer::text !~ '^(0|1|2|3)$' then
      raise exception 'Quiz answer contains an invalid option';
    end if;
    selected_index := (answer #>> '{}')::integer;
    is_correct := selected_index = quiz_key.correct_answers[item_index];
    if is_correct then correct_count := correct_count + 1; end if;
    stored_answers := stored_answers || jsonb_build_array(jsonb_build_object(
      'question_id', p_quiz_id || ':' || (item_index - 1)::text,
      'selected_index', selected_index,
      'correct', is_correct
    ));
  end loop;

  select * into existing_attempt from public.quiz_attempts
  where user_id = current_user_id and client_id = p_client_id for update;
  if found then
    if existing_attempt.quiz_id <> p_quiz_id then raise exception 'Quiz attempt identifier was already used'; end if;
    if existing_attempt.verified then
      return jsonb_build_object(
        'attempt_id', existing_attempt.id, 'score', existing_attempt.score,
        'total', existing_attempt.total_questions, 'duplicate', true, 'freeze_applied', false
      );
    end if;
    attempt_id := existing_attempt.id;
    update public.quiz_attempts set
      title = quiz_key.title,
      category = quiz_key.category,
      score = correct_count,
      total_questions = cardinality(quiz_key.correct_answers),
      duration_seconds = case when p_duration_seconds between 0 and 86400 then p_duration_seconds else null end,
      xp = correct_count * 10,
      premium_quiz = false,
      answers = jsonb_build_object('questions', stored_answers),
      completed_at = now(),
      verified = true
    where id = attempt_id;
  else
    insert into public.quiz_attempts (
      user_id, client_id, quiz_id, title, category, score, total_questions,
      duration_seconds, xp, premium_quiz, answers, completed_at, verified
    ) values (
      current_user_id, p_client_id, quiz_key.quiz_id, quiz_key.title, quiz_key.category,
      correct_count, cardinality(quiz_key.correct_answers),
      case when p_duration_seconds between 0 and 86400 then p_duration_seconds else null end,
      correct_count * 10, false, jsonb_build_object('questions', stored_answers), now(), true
    )
    on conflict (user_id, client_id) where client_id is not null do nothing
    returning id into attempt_id;
    if attempt_id is null then
      select * into existing_attempt from public.quiz_attempts
      where user_id = current_user_id and client_id = p_client_id for update;
      if existing_attempt.quiz_id <> p_quiz_id then raise exception 'Quiz attempt identifier was already used'; end if;
      if existing_attempt.verified then
        return jsonb_build_object(
          'attempt_id', existing_attempt.id, 'score', existing_attempt.score,
          'total', existing_attempt.total_questions, 'duplicate', true, 'freeze_applied', false
        );
      end if;
      attempt_id := existing_attempt.id;
      update public.quiz_attempts set
        title = quiz_key.title,
        category = quiz_key.category,
        score = correct_count,
        total_questions = cardinality(quiz_key.correct_answers),
        duration_seconds = case when p_duration_seconds between 0 and 86400 then p_duration_seconds else null end,
        xp = correct_count * 10,
        premium_quiz = false,
        answers = jsonb_build_object('questions', stored_answers),
        completed_at = now(),
        verified = true
      where id = attempt_id;
    end if;
  end if;

  for item_index in 1..cardinality(quiz_key.correct_answers)
  loop
    answer := p_answers -> (item_index - 1);
    if answer <> 'null'::jsonb then
      selected_index := (answer #>> '{}')::integer;
      is_correct := selected_index = quiz_key.correct_answers[item_index];
      insert into public.question_stats (
        user_id, source_id, question_id, attempts, correct, incorrect,
        verified, correct_streak, review_interval_days, last_answered_at, next_review_at
      ) values (
        current_user_id, 'verified-engagement', quiz_key.quiz_id || ':' || (item_index - 1)::text,
        1, case when is_correct then 1 else 0 end, case when is_correct then 0 else 1 end,
        true, case when is_correct then 1 else 0 end, 1, now(), now() + interval '1 day'
      )
      on conflict (user_id, source_id, question_id) do update set
        attempts = public.question_stats.attempts + 1,
        correct = public.question_stats.correct + case when is_correct then 1 else 0 end,
        incorrect = public.question_stats.incorrect + case when is_correct then 0 else 1 end,
        correct_streak = case when is_correct then public.question_stats.correct_streak + 1 else 0 end,
        review_interval_days = case
          when not is_correct then 1
          when public.question_stats.correct_streak + 1 <= 1 then 1
          when public.question_stats.correct_streak + 1 = 2 then 3
          when public.question_stats.correct_streak + 1 = 3 then 7
          else 14
        end,
        last_answered_at = now(),
        next_review_at = now() + make_interval(days => case
          when not is_correct then 1
          when public.question_stats.correct_streak + 1 <= 1 then 1
          when public.question_stats.correct_streak + 1 = 2 then 3
          when public.question_stats.correct_streak + 1 = 3 then 7
          else 14
        end),
        verified = true,
        updated_at = now();
    end if;
  end loop;

  freeze_applied := public.record_engagement_activity(current_user_id, activity_date);
  perform public.refresh_engagement_badges(current_user_id);
  return jsonb_build_object(
    'attempt_id', attempt_id, 'score', correct_count, 'total', cardinality(quiz_key.correct_answers),
    'duplicate', false, 'freeze_applied', freeze_applied
  );
end;
$$;

create or replace function public.get_daily_challenge()
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  today date := (now() at time zone 'Africa/Nairobi')::date;
  question_ids text[];
  start_index integer;
begin
  select array_agg(quiz_id || ':' || (question_index - 1) order by quiz_id || ':' || (question_index - 1))
    into question_ids
  from public.engagement_quiz_keys
  cross join generate_subscripts(correct_answers, 1) as question_indexes(question_index);
  start_index := mod((today - date '1970-01-01'), cardinality(question_ids)) + 1;
  return jsonb_build_object(
    'challenge_date', today,
    'question_ids', (
      select jsonb_agg(question_ids[mod(start_index + challenge_offset - 1, cardinality(question_ids)) + 1] order by challenge_offset)
      from generate_series(0, 4) as offsets(challenge_offset)
    )
  );
end;
$$;

drop function if exists public.complete_daily_challenge(jsonb);
create or replace function public.complete_daily_challenge(p_answers jsonb, p_challenge_date date)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  current_user_id uuid := auth.uid();
  today date := (now() at time zone 'Africa/Nairobi')::date;
  challenge jsonb;
  question_ids jsonb;
  question_id text;
  v_quiz_id text;
  v_question_index integer;
  correct_index integer;
  selected_index integer;
  is_correct boolean;
  correct_count integer := 0;
  answer_index integer;
  stored_answers jsonb := '[]'::jsonb;
  attempt_id uuid;
  existing public.daily_challenges%rowtype;
  existing_attempt public.quiz_attempts%rowtype;
  submitted_answers_match boolean := false;
  freeze_applied boolean;
begin
  if current_user_id is null then raise exception 'Authentication required'; end if;
  if p_challenge_date is distinct from today then raise exception 'Challenge date has passed'; end if;
  perform pg_advisory_xact_lock(hashtextextended(current_user_id::text || ':' || today::text, 0));
  select * into existing from public.daily_challenges
  where user_id = current_user_id and challenge_date = today;
  if found then
    select * into existing_attempt from public.quiz_attempts where id = existing.quiz_attempt_id;
    select coalesce(jsonb_agg(answer_row.value -> 'selected_index' order by answer_row.ordinality) = p_answers, false)
      into submitted_answers_match
    from jsonb_array_elements(existing_attempt.answers -> 'questions') with ordinality as answer_row(value, ordinality);
    return jsonb_build_object(
      'attempt_id', existing.quiz_attempt_id, 'score', existing.score, 'total', 5,
      'duplicate', true, 'same_answers', submitted_answers_match, 'freeze_applied', false
    );
  end if;

  challenge := public.get_daily_challenge();
  question_ids := challenge -> 'question_ids';
  if jsonb_typeof(p_answers) <> 'array' or jsonb_array_length(p_answers) <> 5 then
    raise exception 'The daily challenge needs five answers';
  end if;
  perform set_config('atlas.verified_engagement_write', 'on', true);
  for answer_index in 0..4
  loop
    question_id := question_ids ->> answer_index;
    v_quiz_id := split_part(question_id, ':', 1);
    v_question_index := split_part(question_id, ':', 2)::integer;
    if p_answers -> answer_index = 'null'::jsonb then
      raise exception 'Every daily challenge question must be answered';
    end if;
    if jsonb_typeof(p_answers -> answer_index) <> 'number'
      or (p_answers -> answer_index)::text !~ '^(0|1|2|3)$' then
      raise exception 'Challenge answer contains an invalid option';
    end if;
    selected_index := ((p_answers -> answer_index) #>> '{}')::integer;
    select keys.correct_answers[v_question_index + 1] into correct_index
    from public.engagement_quiz_keys keys where keys.quiz_id = v_quiz_id;
    is_correct := selected_index = correct_index;
    if is_correct then correct_count := correct_count + 1; end if;
    stored_answers := stored_answers || jsonb_build_array(jsonb_build_object(
      'question_id', question_id, 'selected_index', selected_index, 'correct', is_correct
    ));
  end loop;

  insert into public.quiz_attempts (
    user_id, client_id, quiz_id, title, category, score, total_questions,
    duration_seconds, xp, premium_quiz, answers, completed_at, verified
  ) values (
    current_user_id, 'daily-challenge:' || today::text, 'daily-challenge', 'Daily Challenge', 'challenge',
    correct_count, 5, null, correct_count * 10, false,
    jsonb_build_object('questions', stored_answers), now(), true
  )
  on conflict (user_id, client_id) where client_id is not null do nothing
  returning id into attempt_id;

  if attempt_id is null then
    select * into existing_attempt
    from public.quiz_attempts where user_id = current_user_id and client_id = 'daily-challenge:' || today::text;
    attempt_id := existing_attempt.id;
    correct_count := existing_attempt.score;
    select coalesce(jsonb_agg(answer_row.value -> 'selected_index' order by answer_row.ordinality) = p_answers, false)
      into submitted_answers_match
    from jsonb_array_elements(existing_attempt.answers -> 'questions') with ordinality as answer_row(value, ordinality);
    return jsonb_build_object(
      'attempt_id', attempt_id, 'score', correct_count, 'total', 5,
      'duplicate', true, 'same_answers', submitted_answers_match, 'freeze_applied', false
    );
  end if;

  insert into public.daily_challenges(user_id, challenge_date, quiz_attempt_id, score)
  values (current_user_id, today, attempt_id, correct_count)
  on conflict (user_id, challenge_date) do nothing;
  if not found then
    select * into existing from public.daily_challenges
    where user_id = current_user_id and challenge_date = today;
    select * into existing_attempt from public.quiz_attempts where id = existing.quiz_attempt_id;
    select coalesce(jsonb_agg(answer_row.value -> 'selected_index' order by answer_row.ordinality) = p_answers, false)
      into submitted_answers_match
    from jsonb_array_elements(existing_attempt.answers -> 'questions') with ordinality as answer_row(value, ordinality);
    return jsonb_build_object(
      'attempt_id', existing.quiz_attempt_id, 'score', existing.score, 'total', 5,
      'duplicate', true, 'same_answers', submitted_answers_match, 'freeze_applied', false
    );
  end if;

  for answer_index in 0..4
  loop
    question_id := question_ids ->> answer_index;
    v_quiz_id := split_part(question_id, ':', 1);
    v_question_index := split_part(question_id, ':', 2)::integer;
    selected_index := ((p_answers -> answer_index) #>> '{}')::integer;
    select keys.correct_answers[v_question_index + 1] into correct_index
    from public.engagement_quiz_keys keys where keys.quiz_id = v_quiz_id;
    is_correct := selected_index = correct_index;
    insert into public.question_stats (
      user_id, source_id, question_id, attempts, correct, incorrect,
      verified, correct_streak, review_interval_days, last_answered_at, next_review_at
    ) values (
      current_user_id, 'verified-engagement', question_id,
      1, case when is_correct then 1 else 0 end, case when is_correct then 0 else 1 end,
      true, case when is_correct then 1 else 0 end, 1, now(), now() + interval '1 day'
    )
    on conflict (user_id, source_id, question_id) do update set
      attempts = public.question_stats.attempts + 1,
      correct = public.question_stats.correct + case when is_correct then 1 else 0 end,
      incorrect = public.question_stats.incorrect + case when is_correct then 0 else 1 end,
      correct_streak = case when is_correct then public.question_stats.correct_streak + 1 else 0 end,
      review_interval_days = case
        when not is_correct then 1
        when public.question_stats.correct_streak + 1 = 1 then 1
        when public.question_stats.correct_streak + 1 = 2 then 3
        when public.question_stats.correct_streak + 1 = 3 then 7
        else 14
      end,
      last_answered_at = now(),
      next_review_at = now() + make_interval(days => case
        when not is_correct then 1
        when public.question_stats.correct_streak + 1 = 1 then 1
        when public.question_stats.correct_streak + 1 = 2 then 3
        when public.question_stats.correct_streak + 1 = 3 then 7
        else 14
      end),
      verified = true,
      updated_at = now();
  end loop;

  freeze_applied := public.record_engagement_activity(current_user_id, today);
  perform public.refresh_engagement_badges(current_user_id);
  return jsonb_build_object('attempt_id', attempt_id, 'score', correct_count, 'total', 5, 'duplicate', false, 'freeze_applied', freeze_applied);
end;
$$;

create or replace function public.get_engagement_summary()
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  current_user_id uuid := auth.uid();
  today date := (now() at time zone 'Africa/Nairobi')::date;
  goal integer := 10;
  questions_today integer := 0;
  streak_start date;
  v_week_start date := date_trunc('week', (now() at time zone 'Africa/Nairobi')::date::timestamp)::date;
  current_streak integer := 0;
  longest_streak integer := 0;
  review_count integer := 0;
  challenge_complete boolean := false;
  freeze_used boolean := false;
  summary jsonb;
begin
  if current_user_id is null then raise exception 'Authentication required'; end if;
  select daily_goal into goal from public.notification_prefs where user_id = current_user_id;
  goal := coalesce(goal, 10);
  select coalesce(sum(case
    when jsonb_typeof(attempt.answers -> 'questions') = 'array' then (
      select count(*) from jsonb_array_elements(attempt.answers -> 'questions') as answer_rows(value)
      where value ->> 'selected_index' is not null
    )
    else attempt.total_questions
  end), 0) into questions_today
  from public.quiz_attempts attempt
  where attempt.user_id = current_user_id and attempt.verified = true
    and (attempt.completed_at at time zone 'Africa/Nairobi')::date = today;

  select case
    when exists (select 1 from public.streaks where user_id = current_user_id and verified = true and activity_date = today) then today
    when exists (select 1 from public.streaks where user_id = current_user_id and verified = true and activity_date = today - 1) then today - 1
    else null
  end into streak_start;

  if streak_start is not null then
    with recursive streak_days(activity_date) as (
      select streak_start
      union all
      select previous_day.activity_date - 1
      from streak_days previous_day
      where exists (
        select 1 from public.streaks active
        where active.user_id = current_user_id and active.verified = true
          and active.activity_date = previous_day.activity_date - 1
      )
    )
    select count(*) into current_streak from streak_days;
  end if;

  with active_days as (
    select distinct activity_date from public.streaks
    where user_id = current_user_id and verified = true
  ), grouped_days as (
    select activity_date - row_number() over (order by activity_date)::integer as streak_group
    from active_days
  )
  select coalesce(max(day_count), 0) into longest_streak
  from (select count(*) as day_count from grouped_days group by streak_group) streak_lengths;

  select count(*) into review_count
  from public.question_stats
  where user_id = current_user_id and verified = true and next_review_at <= now();
  select exists (
    select 1 from public.daily_challenges where user_id = current_user_id and challenge_date = today
  ) into challenge_complete;
  select exists (
    select 1 from public.streak_freeze_usage where user_id = current_user_id and streak_freeze_usage.week_start = v_week_start
  ) into freeze_used;

  perform public.refresh_engagement_badges(current_user_id);
  select jsonb_build_object(
    'current', current_streak,
    'longest', longest_streak,
    'at_risk', current_streak > 0 and not exists (
      select 1 from public.streaks where user_id = current_user_id and verified = true and activity_date = today
    ),
    'goal', goal,
    'answered_today', questions_today,
    'review_due', review_count,
    'challenge_complete', challenge_complete,
    'freeze_used_this_week', freeze_used,
    'badges', coalesce((
      select jsonb_agg(jsonb_build_object('slug', a.slug, 'name', a.name, 'description', a.description, 'earned_at', ua.earned_at) order by ua.earned_at desc)
      from public.user_achievements ua join public.achievements a on a.id = ua.achievement_id
      where ua.user_id = current_user_id and a.slug in (
        'first-quiz', 'streak-3', 'streak-7', 'streak-30', 'correct-100', 'topic-mastery', 'daily-challenge-5'
      )
    ), '[]'::jsonb),
    'exam_plan', (select to_jsonb(p) from public.exam_plans p where p.user_id = current_user_id),
    'week_start', v_week_start
  ) into summary;
  return summary;
end;
$$;

revoke all on function public.record_engagement_activity(uuid, date) from public;
revoke all on function public.refresh_engagement_badges(uuid) from public;
revoke all on function public.complete_validated_quiz(text, jsonb, text, integer) from public;
revoke all on function public.get_daily_challenge() from public;
revoke all on function public.complete_daily_challenge(jsonb, date) from public;
revoke all on function public.get_engagement_summary() from public;
grant execute on function public.complete_validated_quiz(text, jsonb, text, integer) to authenticated;
grant execute on function public.get_daily_challenge() to authenticated;
grant execute on function public.complete_daily_challenge(jsonb, date) to authenticated;
grant execute on function public.get_engagement_summary() to authenticated;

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
  delete from public.daily_challenges where user_id = current_user_id;
  delete from public.streak_freeze_usage where user_id = current_user_id;
  delete from public.exam_plans where user_id = current_user_id;
  delete from public.notification_prefs where user_id = current_user_id;
  delete from public.account_merge_batches where user_id = current_user_id;
  delete from public.learning_progress where user_id = current_user_id;
  delete from public.profiles where id = current_user_id;
end;
$$;

revoke all on function public.delete_my_learning_data() from public;
grant execute on function public.delete_my_learning_data() to authenticated;

-- Rollback (manual; export account data first): drop RPCs
-- delete_my_learning_data(), get_engagement_summary(), complete_daily_challenge(jsonb,date),
-- get_daily_challenge(), complete_validated_quiz(text,jsonb,text,integer),
-- refresh_engagement_badges(uuid), and record_engagement_activity(uuid,date);
-- remove triggers quiz_attempts_force_unverified, streaks_force_unverified, and
-- question_stats_force_unverified, plus the daily_challenges, streak_freeze_usage,
-- and exam_plans policies. Drop indexes daily_challenges_user_date_idx,
-- question_stats_review_due_idx, and streak_freeze_user_week_idx, then the
-- Phase 3 tables engagement_quiz_keys, daily_challenges, streak_freeze_usage,
-- and exam_plans. Finally remove the Phase 3 columns from notification_prefs
-- (daily_goal, in_app_enabled, push_enabled, email_enabled), question_stats
-- (verified, correct_streak, review_interval_days, last_answered_at, next_review_at),
-- and their Phase 3 check constraints. Dropping exam_plans also removes
-- target_questions; if retaining that table, remove that column and its check instead.
-- Do not remove the pre-existing achievements, user_achievements, or account tables.
