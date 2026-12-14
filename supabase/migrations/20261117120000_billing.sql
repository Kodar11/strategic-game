-- Billing: the paywall switch, its tester allowlist, the Founder window, and who has Pro (docs/MONETIZATION.md).
--
-- The app asks one public function, get_billing_state(), at start-up and when the account changes:
--   paywall      true when Pro locks and the paywall are on for this caller: the global switch, or the caller is on the
--                tester allowlist. Off by default; the app treats "never fetched" as off.
--   founderEndsAt the Founder pass is on sale until then (null: not on sale).
--   pro          the caller's Pro entitlement as RevenueCat last reported it (null: none recorded).
--
-- RevenueCat is the source of truth for purchases. Its webhook (supabase/functions/revenuecat-webhook) writes
-- pro_entitlements through apply_billing_event(), which only service_role may call. The app's own copy of Pro comes
-- from the RevenueCat SDK; this table is the server's copy, for checks the server makes and for support.
--
-- Operations (SQL editor, service role):
--   update public.billing_settings set paywall_enabled = true where id = 1;            -- switch on for everyone
--   insert into public.paywall_testers (user_id, note) values ('<uuid>', 'my phone');   -- switch on for one account
--   update public.billing_settings set founder_ends_at = now() + interval '60 days' where id = 1;

create table public.billing_settings (
  id int primary key default 1 check (id = 1),
  paywall_enabled boolean not null default false,
  founder_ends_at timestamptz,
  updated_at timestamptz not null default now()
);
insert into public.billing_settings (id) values (1) on conflict (id) do nothing;

create table public.paywall_testers (
  user_id uuid primary key references auth.users (id) on delete cascade,
  note text check (note is null or char_length(note) <= 120),
  added_at timestamptz not null default now()
);

-- One row per account that RevenueCat has told us about. `lifetime` = the Founder pass (no expiry). Active means
-- lifetime, or not yet expired; a refund arrives as an expiry in the past.
create table public.pro_entitlements (
  user_id uuid primary key references auth.users (id) on delete cascade,
  product_id text not null check (char_length(product_id) between 1 and 100),
  period_type text not null check (period_type in ('normal', 'trial', 'intro', 'prepaid', 'lifetime')),
  store text not null default 'play_store' check (char_length(store) <= 40),
  lifetime boolean not null default false,
  expires_at timestamptz,
  will_renew boolean not null default true,
  billing_issue boolean not null default false,
  sandbox boolean not null default false,
  last_event_at timestamptz not null,
  updated_at timestamptz not null default now()
);

-- Webhook deliveries already applied (RevenueCat retries; each event id is applied once). Ids and types only.
create table public.billing_events (
  id text primary key check (char_length(id) between 1 and 100),
  user_id uuid references auth.users (id) on delete cascade,
  type text not null check (char_length(type) <= 60),
  outcome text not null check (outcome in ('applied', 'stale', 'ignored')),
  received_at timestamptz not null default now()
);
create index billing_events_received on public.billing_events (received_at);

-- Read and written only through the functions below. Supabase grants new tables to every role by default; take it back.
alter table public.billing_settings enable row level security;
alter table public.paywall_testers enable row level security;
alter table public.pro_entitlements enable row level security;
alter table public.billing_events enable row level security;
revoke all on public.billing_settings, public.paywall_testers, public.pro_entitlements, public.billing_events from public, anon, authenticated;

-- Whether this account has Pro right now, by the server's copy.
create or replace function public.pro_is_active(p_user uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select coalesce((select e.lifetime or (e.expires_at is not null and e.expires_at > now())
                   from public.pro_entitlements e where e.user_id = p_user), false)
$$;
revoke all on function public.pro_is_active(uuid) from public, anon, authenticated;

-- The caller's billing state (guests too: a guest sees the global switch and the Founder window only).
create or replace function public.get_billing_state() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  s public.billing_settings;
  is_tester boolean := false;
  e public.pro_entitlements;
begin
  select * into s from public.billing_settings where id = 1;
  if uid is not null then
    is_tester := exists (select 1 from public.paywall_testers t where t.user_id = uid);
    select * into e from public.pro_entitlements p where p.user_id = uid;
  end if;
  return jsonb_build_object(
    'paywall', coalesce(s.paywall_enabled, false) or is_tester,
    'tester', is_tester,
    'founderEndsAt', case when s.founder_ends_at > now() then s.founder_ends_at end,
    'pro', case when e.user_id is null then null else jsonb_build_object(
      'active', e.lifetime or (e.expires_at is not null and e.expires_at > now()),
      'productId', e.product_id,
      'periodType', e.period_type,
      'lifetime', e.lifetime,
      'expiresAt', e.expires_at,
      'willRenew', e.will_renew,
      'billingIssue', e.billing_issue) end);
end;
$$;
revoke all on function public.get_billing_state() from public;
grant execute on function public.get_billing_state() to anon, authenticated;

-- Apply one RevenueCat event, already reduced by the webhook (supabase/functions/revenuecat-webhook/handler.ts) to:
--   { "id", "type", "userId", "at" (ms), "action": "grant" | "update" | "revoke" | "ignore",
--     "productId", "periodType", "lifetime", "expiresAt" (ms | null), "willRenew", "billingIssue", "sandbox", "store" }
-- Idempotent per event id; an event older than the last one applied for that account changes nothing ("stale").
-- An account that doesn't exist (deleted, or a RevenueCat anonymous id) is ignored.
create or replace function public.apply_billing_event(event jsonb) returns text
language plpgsql security definer set search_path = '' as $$
declare
  eid text := event ->> 'id';
  etype text := coalesce(event ->> 'type', 'UNKNOWN');
  action text := event ->> 'action';
  uid uuid;
  at timestamptz;
  current_row public.pro_entitlements;
  outcome text;
begin
  if eid is null or char_length(eid) not between 1 and 100 then
    raise exception 'billing:invalid_event' using errcode = '22023';
  end if;
  if exists (select 1 from public.billing_events b where b.id = eid) then
    return 'duplicate';
  end if;
  begin
    uid := (event ->> 'userId')::uuid;
  exception when others then
    uid := null;
  end;
  if uid is null or not exists (select 1 from auth.users u where u.id = uid) or action not in ('grant', 'update', 'revoke') then
    insert into public.billing_events (id, user_id, type, outcome) values (eid, null, left(etype, 60), 'ignored');
    return 'ignored';
  end if;
  at := to_timestamp(((event ->> 'at')::bigint) / 1000.0);

  select * into current_row from public.pro_entitlements p where p.user_id = uid for update;
  if current_row.user_id is not null and current_row.last_event_at > at then
    outcome := 'stale';
  elsif action = 'update' and current_row.user_id is null then
    -- A cancellation or billing notice for an entitlement we never saw granted: nothing to update.
    outcome := 'ignored';
  elsif action = 'revoke' then
    if current_row.user_id is null then
      outcome := 'ignored';
    else
      update public.pro_entitlements set
        expires_at = least(coalesce(expires_at, at), at, now()), lifetime = false, will_renew = false,
        last_event_at = at, updated_at = now()
      where user_id = uid;
      outcome := 'applied';
    end if;
  else
    insert into public.pro_entitlements as p (user_id, product_id, period_type, store, lifetime, expires_at, will_renew, billing_issue, sandbox, last_event_at)
    values (
      uid,
      coalesce(left(event ->> 'productId', 100), current_row.product_id, 'unknown'),
      coalesce(event ->> 'periodType', current_row.period_type, 'normal'),
      coalesce(left(event ->> 'store', 40), current_row.store, 'play_store'),
      coalesce((event ->> 'lifetime')::boolean, current_row.lifetime, false),
      case when event ? 'expiresAt' then to_timestamp(((event ->> 'expiresAt')::bigint) / 1000.0) end,
      coalesce((event ->> 'willRenew')::boolean, true),
      coalesce((event ->> 'billingIssue')::boolean, false),
      coalesce((event ->> 'sandbox')::boolean, false),
      at)
    on conflict (user_id) do update set
      product_id = case when action = 'grant' then excluded.product_id else p.product_id end,
      period_type = case when action = 'grant' then excluded.period_type else p.period_type end,
      store = excluded.store,
      lifetime = case when action = 'grant' then excluded.lifetime else p.lifetime end,
      expires_at = case when action = 'grant' or event ? 'expiresAt' then excluded.expires_at else p.expires_at end,
      will_renew = excluded.will_renew,
      billing_issue = excluded.billing_issue,
      sandbox = excluded.sandbox,
      last_event_at = excluded.last_event_at,
      updated_at = now();
    outcome := 'applied';
  end if;

  insert into public.billing_events (id, user_id, type, outcome) values (eid, uid, left(etype, 60), outcome);
  return outcome;
end;
$$;
revoke all on function public.apply_billing_event(jsonb) from public, anon, authenticated;
grant execute on function public.apply_billing_event(jsonb) to service_role;

-- Keep the delivery log short: ids older than 90 days can't be retried any more.
create or replace function public.billing_events_cleanup(days int default 90) returns int
language sql security definer set search_path = '' as $$
  with gone as (delete from public.billing_events where received_at < now() - make_interval(days => greatest(days, 30)) returning 1)
  select count(*)::int from gone
$$;
revoke all on function public.billing_events_cleanup(int) from public, anon, authenticated;
grant execute on function public.billing_events_cleanup(int) to service_role;
