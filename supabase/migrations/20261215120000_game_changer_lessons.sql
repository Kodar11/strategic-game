-- Game-Changer lesson update (2026-12-15): three scenarios replaced and Lesson 23 "Change the Game" added.
--
-- Deploy order (older app builds reject content they don't know, so the app goes first):
--   1. Ship an app build that includes Lesson 23 and the new scenario engines, and let testers update.
--   2. Run this migration.
--   3. Run supabase/seed.sql (npm run content:seed-sql), which retires the replaced scenarios and imports the new content.
--
-- The replaced scenarios can't be deleted: learners' progress rows reference them (on delete restrict). They are
-- set to draft instead, so get_published_content() stops serving them and their history stays intact.

-- 1. A lesson slot may hold one published scenario plus any number of retired (draft) ones.
alter table public.content_scenarios drop constraint if exists content_scenarios_lesson_id_slot_key;
create unique index if not exists content_scenarios_published_slot
  on public.content_scenarios (lesson_id, slot) where status = 'published';

-- 2. Retire the replaced scenarios. Idempotent; returns how many rows changed. Also takes them out of the Daily
-- Challenge pool when that table exists (Daily Challenge v2, 20261105120000, may not be applied yet).
create or replace function content_admin.retire_replaced_scenarios() returns integer
language plpgsql set search_path = '' as $$
declare n integer;
begin
  update public.content_scenarios set status = 'draft', updated_at = now()
  where id in ('l1.b.shared-project', 'l7.c.rare-invader', 'l22.a.startup-launch') and status = 'published';
  get diagnostics n = row_count;
  if to_regclass('public.daily_scenario_pool') is not null then
    execute $q$
      update public.daily_scenario_pool
      set enabled = false, exclusion_reason = 'Replaced on 2026-12-15 (Game-Changer lesson update).'
      where scenario_id in ('l1.b.shared-project', 'l7.c.rare-invader', 'l22.a.startup-launch') and enabled
    $q$;
  end if;
  return n;
end;
$$;
revoke all on function content_admin.retire_replaced_scenarios() from public, anon, authenticated;

-- 3. Daily Challenge v2 changes, only where Daily Challenge v2 (20261105120000) is installed. Applying that
-- migration later re-adds the replaced scenarios and the older functions: run this migration again after it.
do $daily$
begin
  if to_regclass('public.daily_scenario_pool') is null then
    raise notice 'Daily Challenge v2 is not installed: skipping its part of the Game-Changer update.';
    return;
  end if;

  -- The replaced scenarios leave the pool, whether or not their content rows exist.
  update public.daily_scenario_pool
  set enabled = false, exclusion_reason = 'Replaced on 2026-12-15 (Game-Changer lesson update).'
  where scenario_id in ('l1.b.shared-project', 'l7.c.rare-invader', 'l22.a.startup-launch') and enabled;

  -- The new scenarios join the pool.
  insert into public.daily_scenario_pool (scenario_id, format, difficulty) values
    ('l1.b.flying-wedge', 'decision', 2),
    ('l7.c.resistant-strain', 'decision', 2),
    ('l22.a.rental-listings', 'reasoning', 2),
    ('l23.a.fish-counters', 'decision', 2),
    ('l23.b.superbug-teams', 'decision', 2),
    ('l23.c.leniency-letter', 'prediction', 2)
  on conflict (scenario_id) do nothing;

  -- A disabled pool row is never picked, so it no longer needs a published scenario behind it.
  execute $fn$
create or replace function content_admin.validate_scenario_pool() returns table (scenario_id text, problem text)
language plpgsql stable set search_path = '' as $$
declare
  r record;
  p text;
begin
  for r in select x.scenario_id from public.daily_scenario_pool x where x.enabled order by 1 loop
    if not exists (select 1 from public.content_scenarios s where s.id = r.scenario_id and s.status = 'published') then
      scenario_id := r.scenario_id; problem := 'not a published scenario'; return next; continue;
    end if;
    for p in select * from content_admin.daily_problems_v2(content_admin.daily_doc_from_scenario(r.scenario_id, '2000-01-01')) loop
      scenario_id := r.scenario_id; problem := p; return next;
    end loop;
  end loop;
  for r in select s.id from public.content_scenarios s where s.status = 'published'
      and not exists (select 1 from public.daily_scenario_pool x where x.scenario_id = s.id and x.enabled) loop
    scenario_id := r.id; problem := 'published scenario missing from daily_scenario_pool'; return next;
  end loop;
end;
$$
  $fn$;
  revoke all on function content_admin.validate_scenario_pool() from public, anon, authenticated;

  -- Spread the Daily Challenge over however many lessons are published (it assumed 22).
  execute $fn$
create or replace function content_admin.daily_candidates(d date)
returns table (scenario_id text, scenario_version integer, lesson_id text, format text, difficulty smallint, uses integer,
  last_used date, lesson_last_used date, cooling_down boolean, rank integer)
language sql stable set search_path = '' as $$
  with settings as (select daily_cooldown_days as cooldown from public.competition_settings),
  used as (
    select u.scenario_id, count(*)::integer as uses, max(u.challenge_date) as last_used
    from public.daily_scenario_usage u where u.superseded_at is null and u.challenge_date < d group by u.scenario_id
  ),
  lesson_used as (
    select u.lesson_id, max(u.challenge_date) as last_used
    from public.daily_scenario_usage u where u.superseded_at is null and u.challenge_date < d group by u.lesson_id
  ),
  -- Lessons on offer: a lesson featured this many days ago or more counts the same as one never featured.
  lessons as (select count(*)::integer as n from public.content_lessons where status = 'published'),
  yesterday as (
    select c.difficulty, c.format from public.daily_challenges c where c.challenge_date = d - 1 and c.status = 'published' limit 1
  ),
  pool as (
    select p.scenario_id, s.version as scenario_version, s.lesson_id, p.format, p.difficulty,
      coalesce(u.uses, 0) as uses, u.last_used, lu.last_used as lesson_last_used,
      coalesce(u.last_used > d - (select cooldown from settings), false) as cooling_down
    from public.daily_scenario_pool p
    join public.content_scenarios s on s.id = p.scenario_id and s.status = 'published'
    join public.content_lessons l on l.id = s.lesson_id and l.status = 'published'
    left join used u on u.scenario_id = p.scenario_id
    left join lesson_used lu on lu.lesson_id = s.lesson_id
    where p.enabled
      and (select count(*) from public.content_scenario_options o where o.scenario_id = s.id) between 2 and 6
  ),
  usable as (
    select * from pool where not cooling_down or not exists (select 1 from pool where not cooling_down)
  )
  select x.scenario_id, x.scenario_version, x.lesson_id, x.format, x.difficulty, x.uses, x.last_used, x.lesson_last_used, x.cooling_down,
    (row_number() over (order by
      (x.difficulty = 3 and coalesce((select difficulty from yesterday), 0) = 3),
      x.uses,
      coalesce(least(d - x.lesson_last_used, (select n from lessons)), (select n from lessons)) desc,
      (x.format = (select format from yesterday)) is true,
      x.last_used nulls first,
      md5(d::text || x.scenario_id)))::integer
  from usable x
  order by 10;
$$
  $fn$;
  revoke all on function content_admin.daily_candidates(date) from public, anon, authenticated;
end;
$daily$;

-- 4. Lesson 23 belongs to "Incentives & decisions".
create or replace function content_admin.seed_lesson_categories() returns integer
language plpgsql set search_path = '' as $$
declare n integer;
begin
  insert into public.content_lesson_categories (lesson_id, category_id)
  select v.lesson_id, v.category_id
  from (values
    ('iterated-dominance', 'strategic-foundations'),
    ('best-response', 'strategic-foundations'),
    ('sequential-moves', 'strategic-foundations'),
    ('strategy-detective', 'strategic-foundations'),
    ('strategic-practice', 'strategic-foundations'),
    ('cooperation-trap', 'cooperation-competition'),
    ('coordination-problem', 'cooperation-competition'),
    ('predictability-trap', 'cooperation-competition'),
    ('market-competition', 'cooperation-competition'),
    ('evolution', 'cooperation-competition'),
    ('repeated-cooperation', 'cooperation-competition'),
    ('credibility', 'incentives-decisions'),
    ('incentive-shift', 'incentives-decisions'),
    ('voting', 'incentives-decisions'),
    ('change-the-game', 'incentives-decisions'),
    ('bargaining', 'negotiation-bargaining'),
    ('war-of-attrition', 'negotiation-bargaining'),
    ('coalitions', 'negotiation-bargaining'),
    ('brinkmanship', 'negotiation-bargaining'),
    ('bayesian-uncertainty', 'information-uncertainty'),
    ('signaling', 'information-uncertainty'),
    ('auctions', 'information-uncertainty'),
    ('market-quality', 'information-uncertainty')
  ) as v (lesson_id, category_id)
  join public.content_lessons l on l.id = v.lesson_id
  join public.content_categories c on c.id = v.category_id
  on conflict (lesson_id) do nothing;
  get diagnostics n = row_count;
  return n;
end;
$$;
revoke all on function content_admin.seed_lesson_categories() from public, anon, authenticated;
