import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';

import type { PGlite } from '@electric-sql/pglite';

import { type Reduced, authorized, handleWebhook, reduceEvent, userIdOf } from '../functions/revenuecat-webhook/handler.ts';
import { addUser, createDatabase, failure, pgRpc } from './pg.ts';

/** Billing (20261117120000_billing.sql) and the RevenueCat webhook (supabase/functions/revenuecat-webhook). */

let db: PGlite;
const ALICE = '00000000-0000-4000-8000-0000000b1a11';
const BOB = '00000000-0000-4000-8000-0000000b1b22';
const SECRET = 'w'.repeat(40);
const DAY = 86_400_000;

before(async () => {
  db = await createDatabase({ seed: false });
  for (const u of [ALICE, BOB]) await addUser(db, u);
});
after(async () => {
  await db.close();
});

const state = (user: string | null) => pgRpc(db, user).call('get_billing_state') as Promise<any>;
const apply = async (event: Reduced) => (await db.query<{ r: string }>('select public.apply_billing_event($1::jsonb) as r', [JSON.stringify(event)])).rows[0].r;

let n = 0;
const rcEvent = (type: string, extra: Record<string, unknown> = {}) => ({
  id: `evt-${++n}`,
  type,
  app_user_id: ALICE,
  entitlement_ids: ['pro'],
  product_id: 'pro:yearly',
  period_type: 'NORMAL',
  event_timestamp_ms: Date.now() + n * 1000,
  expiration_at_ms: Date.now() + 365 * DAY,
  environment: 'SANDBOX',
  store: 'PLAY_STORE',
  ...extra,
});
const send = async (e: Record<string, unknown>) => {
  const out: string[] = [];
  for (const r of reduceEvent(e)) out.push(await apply(r));
  return out;
};

describe('the paywall switch', () => {
  it('is off by default, for guests and accounts alike', async () => {
    assert.deepEqual(await state(null), { paywall: false, tester: false, founderEndsAt: null, pro: null });
    assert.equal((await state(ALICE)).paywall, false);
  });

  it('turns on for an allowlisted tester only', async () => {
    await db.query('insert into public.paywall_testers (user_id, note) values ($1, $2)', [ALICE, 'test phone']);
    assert.equal((await state(ALICE)).paywall, true);
    assert.equal((await state(ALICE)).tester, true);
    assert.equal((await state(BOB)).paywall, false);
    assert.equal((await state(null)).paywall, false);
  });

  it('turns on for everyone with the global switch, and shows the Founder window only while it is open', async () => {
    await db.query(`update public.billing_settings set paywall_enabled = true, founder_ends_at = now() + interval '60 days' where id = 1`);
    assert.equal((await state(null)).paywall, true);
    assert.ok((await state(BOB)).founderEndsAt);
    await db.query(`update public.billing_settings set paywall_enabled = false, founder_ends_at = now() - interval '1 day' where id = 1`);
    assert.equal((await state(BOB)).paywall, false);
    assert.equal((await state(BOB)).founderEndsAt, null);
  });

  it('keeps the tables and the event function away from players', async () => {
    for (const sql of ['select * from public.billing_settings', 'select * from public.paywall_testers', 'select * from public.pro_entitlements', 'select * from public.billing_events']) {
      assert.match((await failure(db, ALICE, sql)) ?? '', /permission denied/, sql);
    }
    assert.match((await failure(db, ALICE, `select public.apply_billing_event('{}'::jsonb)`)) ?? '', /permission denied/);
    assert.match((await failure(db, null, `select public.apply_billing_event('{}'::jsonb)`)) ?? '', /permission denied/);
    assert.match((await failure(db, ALICE, `update public.billing_settings set paywall_enabled = true`)) ?? '', /permission denied/);
  });
});

describe('RevenueCat events', () => {
  it('a trial grants Pro until it ends; a cancellation keeps it until then', async () => {
    assert.deepEqual(await send(rcEvent('INITIAL_PURCHASE', { period_type: 'TRIAL', expiration_at_ms: Date.now() + 7 * DAY })), ['applied']);
    let pro = (await state(ALICE)).pro;
    assert.equal(pro.active, true);
    assert.equal(pro.periodType, 'trial');
    assert.equal(pro.willRenew, true);

    await send(rcEvent('CANCELLATION', { period_type: 'TRIAL', cancel_reason: 'UNSUBSCRIBE', expiration_at_ms: Date.now() + 7 * DAY }));
    pro = (await state(ALICE)).pro;
    assert.equal(pro.active, true);
    assert.equal(pro.willRenew, false);
  });

  it('a renewal after the trial is the paid year', async () => {
    await send(rcEvent('RENEWAL'));
    const pro = (await state(ALICE)).pro;
    assert.equal(pro.periodType, 'normal');
    assert.equal(pro.willRenew, true);
    assert.equal(pro.active, true);
  });

  it('a refund ends Pro at once', async () => {
    await send(rcEvent('CANCELLATION', { cancel_reason: 'CUSTOMER_SUPPORT', expiration_at_ms: Date.now() - 1000 }));
    assert.equal((await state(ALICE)).pro.active, false);
  });

  it('applies each event once and ignores events older than the last one', async () => {
    const e = rcEvent('RENEWAL');
    assert.deepEqual(await send(e), ['applied']);
    assert.deepEqual(await send(e), ['duplicate']);
    const old = rcEvent('EXPIRATION', { event_timestamp_ms: Date.now() - 30 * DAY });
    assert.deepEqual(await send(old), ['stale']);
    assert.equal((await state(ALICE)).pro.active, true);
  });

  it('an expiration ends Pro', async () => {
    await send(rcEvent('EXPIRATION'));
    assert.equal((await state(ALICE)).pro.active, false);
  });

  it('the Founder pass is lifetime Pro', async () => {
    await send(rcEvent('NON_RENEWING_PURCHASE', { app_user_id: BOB, product_id: 'founder_lifetime', expiration_at_ms: null }));
    const pro = (await state(BOB)).pro;
    assert.equal(pro.active, true);
    assert.equal(pro.lifetime, true);
    assert.equal(pro.periodType, 'lifetime');
    assert.equal(pro.expiresAt, null);
  });

  it('ignores unknown accounts, anonymous ids, other entitlements and test events', async () => {
    assert.deepEqual(await send(rcEvent('INITIAL_PURCHASE', { app_user_id: '00000000-0000-4000-8000-00000000dead' })), ['ignored']);
    assert.deepEqual(await send(rcEvent('INITIAL_PURCHASE', { app_user_id: '$RCAnonymousID:abc' })), ['ignored']);
    assert.deepEqual(await send(rcEvent('INITIAL_PURCHASE', { entitlement_ids: ['other'] })), ['ignored']);
    assert.deepEqual(await send(rcEvent('TEST')), ['ignored']);
  });

  it('a transfer takes Pro from the account it moved away from', async () => {
    await send(rcEvent('RENEWAL'));
    assert.equal((await state(ALICE)).pro.active, true);
    assert.deepEqual(await send({ id: `evt-${++n}`, type: 'TRANSFER', transferred_from: [ALICE], transferred_to: [BOB], event_timestamp_ms: Date.now() + n * 1000 }), ['applied']);
    assert.equal((await state(ALICE)).pro.active, false);
  });

  it('account deletion removes the entitlement and delivery rows', async () => {
    await db.query('delete from auth.users where id = $1', [BOB]);
    const r = await db.query<{ n: number }>('select (select count(*) from public.pro_entitlements where user_id = $1) + (select count(*) from public.billing_events where user_id = $1) as n', [BOB]);
    assert.equal(Number(r.rows[0].n), 0);
  });
});

describe('the webhook handler', () => {
  it('finds the Supabase id among the event ids', () => {
    assert.equal(userIdOf({ app_user_id: '$RCAnonymousID:x', aliases: ['$RCAnonymousID:x', ALICE.toUpperCase()] }), ALICE);
    assert.equal(userIdOf({ app_user_id: '$RCAnonymousID:x' }), null);
  });

  it('accepts only the configured secret', () => {
    assert.equal(authorized(SECRET, SECRET), true);
    assert.equal(authorized(`Bearer ${SECRET}`, SECRET), true);
    assert.equal(authorized('wrong', SECRET), false);
    assert.equal(authorized(null, SECRET), false);
    assert.equal(authorized(SECRET, 'short'), false);
  });

  it('refuses bad requests and applies a good one', async () => {
    const applied: Reduced[] = [];
    const deps = { secret: SECRET, apply: async (r: Reduced) => (applied.push(r), 'applied') };
    const req = (method: string, auth: string | null, body: unknown) => ({ method, header: (h: string) => (h === 'authorization' ? auth : null), json: async () => body });
    assert.equal((await handleWebhook(req('GET', SECRET, {}), deps)).status, 405);
    assert.equal((await handleWebhook(req('POST', 'nope', {}), deps)).status, 401);
    assert.equal((await handleWebhook(req('POST', SECRET, {}), { ...deps, secret: undefined })).status, 503);
    assert.equal((await handleWebhook(req('POST', SECRET, { nothing: 1 }), deps)).status, 400);
    const ok = await handleWebhook(req('POST', SECRET, { api_version: '1.0', event: rcEvent('INITIAL_PURCHASE') }), deps);
    assert.equal(ok.status, 200);
    assert.deepEqual(ok.body.outcomes, ['applied']);
    assert.equal(applied[0].action, 'grant');
    assert.equal(applied[0].sandbox, true);
  });
});
