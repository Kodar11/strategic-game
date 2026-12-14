import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { FREE_PLAN, type StoreEntitlement, daysLeft, effectivePlan, periodOf, planFromServer, planFromStore, planState, trialDay } from '../plan.ts';
import { FREE_LESSONS, gameLocked, lessonLocked, mayOpenUnprompted, reviewLocked, stageLocked, featureLocked } from '../rules.ts';

const DAY = 86_400_000;
const NOW = Date.UTC(2026, 10, 17, 12);
const OFF = { enforced: false, pro: false };
const FREE = { enforced: true, pro: false };
const PRO = { enforced: true, pro: true };

const ent = (over: Partial<StoreEntitlement> = {}): StoreEntitlement => ({
  isActive: true,
  periodType: 'NORMAL',
  productIdentifier: 'pro:yearly',
  expirationDateMillis: NOW + 300 * DAY,
  latestPurchaseDateMillis: NOW - 65 * DAY,
  willRenew: true,
  billingIssueDetectedAtMillis: null,
  ...over,
});

describe('plan', () => {
  it('reads a trial, a cancelled trial, a renewing year and the Founder pass', () => {
    const trial = planFromStore(ent({ periodType: 'TRIAL', expirationDateMillis: NOW + 5 * DAY, latestPurchaseDateMillis: NOW - 2 * DAY }), NOW);
    assert.equal(trial.kind, 'trial');
    assert.equal(planState(trial), 'trial');
    assert.equal(trialDay(trial, NOW), 3);
    assert.equal(daysLeft(trial, NOW), 5);
    assert.equal(planState(planFromStore(ent({ periodType: 'TRIAL', willRenew: false }), NOW)), 'trial_cancelled');
    assert.equal(planState(planFromStore(ent(), NOW)), 'pro');
    assert.equal(planState(planFromStore(ent({ willRenew: false }), NOW)), 'pro_cancelled');
    assert.equal(planState(planFromStore(ent({ billingIssueDetectedAtMillis: NOW }), NOW)), 'billing_issue');
    const founder = planFromStore(ent({ productIdentifier: 'founder_lifetime', expirationDateMillis: null }), NOW);
    assert.equal(founder.kind, 'founder');
    assert.equal(founder.willRenew, false);
    assert.equal(founder.period, 'lifetime');
  });

  it('treats an inactive or expired entitlement as free', () => {
    assert.equal(planFromStore(null, NOW).kind, 'free');
    assert.equal(planFromStore(ent({ isActive: false }), NOW).kind, 'free');
    assert.equal(planFromStore(ent({ expirationDateMillis: NOW - 1 }), NOW).kind, 'free');
  });

  it('reads the server copy, and prefers the store when it says Pro', () => {
    const server = planFromServer({ active: true, productId: 'pro:monthly', periodType: 'normal', lifetime: false, expiresAt: new Date(NOW + 10 * DAY).toISOString(), willRenew: true, billingIssue: false }, NOW);
    assert.equal(server.kind, 'pro');
    assert.equal(server.period, 'monthly');
    assert.equal(effectivePlan(FREE_PLAN, server, NOW).source, 'server');
    assert.equal(effectivePlan(planFromStore(ent(), NOW), server, NOW).source, 'store');
    assert.equal(effectivePlan(null, null, NOW).kind, 'free');
    // A remembered plan that has since expired is not Pro.
    assert.equal(effectivePlan({ ...server, expiresAt: NOW - 1 }, null, NOW).kind, 'free');
    assert.equal(planFromServer({ active: true, productId: 'founder_lifetime', periodType: 'lifetime', lifetime: true, expiresAt: null, willRenew: false, billingIssue: false }, NOW).kind, 'founder');
  });

  it('names periods from product ids', () => {
    assert.equal(periodOf('pro:monthly'), 'monthly');
    assert.equal(periodOf('pro:yearly'), 'annual');
    assert.equal(periodOf('founder_lifetime'), 'lifetime');
    assert.equal(periodOf(null), null);
  });
});

describe('what is free', () => {
  it('locks nothing while the switch is off, and nothing for Pro', () => {
    for (const a of [OFF, PRO]) {
      assert.equal(lessonLocked(a, 20, false), false);
      assert.equal(gameLocked(a, 'arena', 'coalition'), false);
      assert.equal(stageLocked(a, null), false);
      assert.equal(featureLocked(a), false);
    }
  });

  it('keeps the first lessons and every finished lesson open', () => {
    assert.equal(lessonLocked(FREE, FREE_LESSONS, false), false);
    assert.equal(lessonLocked(FREE, FREE_LESSONS + 1, false), true);
    assert.equal(lessonLocked(FREE, FREE_LESSONS + 1, true), false);
  });

  it('keeps the starter games open and locks the rest', () => {
    assert.equal(gameLocked(FREE, 'classic', 'rps'), false);
    assert.equal(gameLocked(FREE, 'arena', 'liars-dice'), false);
    assert.equal(gameLocked(FREE, 'classic', 'ultimatum'), false);
    assert.equal(gameLocked(FREE, 'arena', 'coalition'), true);
  });

  it('opens the first two main Tournament stages only', () => {
    assert.equal(stageLocked(FREE, 0), false);
    assert.equal(stageLocked(FREE, 1), false);
    assert.equal(stageLocked(FREE, 2), true);
    assert.equal(stageLocked(FREE, null), true);
  });

  it('allows one Game Review a day, and keeps that one visible', () => {
    assert.equal(reviewLocked(FREE, null, '2026-11-17', 'm1'), false);
    const used = { day: '2026-11-17', key: 'm1' };
    assert.equal(reviewLocked(FREE, used, '2026-11-17', 'm1'), false);
    assert.equal(reviewLocked(FREE, used, '2026-11-17', 'm2'), true);
    assert.equal(reviewLocked(FREE, used, '2026-11-18', 'm2'), false);
    assert.equal(reviewLocked(PRO, used, '2026-11-17', 'm2'), false);
  });

  it('opens the paywall by itself at most once a day', () => {
    assert.equal(mayOpenUnprompted(null, '2026-11-17'), true);
    assert.equal(mayOpenUnprompted('2026-11-17', '2026-11-17'), false);
    assert.equal(mayOpenUnprompted('2026-11-16', '2026-11-17'), true);
  });
});
