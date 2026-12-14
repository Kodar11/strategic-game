import AsyncStorage from '@react-native-async-storage/async-storage';
import { useMemo } from 'react';
import { AppState } from 'react-native';
import { create } from 'zustand';

import { useAuth } from '@/src/auth/store';
import { supabaseRpc } from '@/src/data/supabase';
import { reportError, setCommonProperties, track } from '@/src/observability/api';
import { FREE_PLAN, type Plan, type PlanState, type ServerPro, type StoreEntitlement, effectivePlan, isPro, planFromServer, planFromStore, planState, trialDay } from './plan.ts';
import { billingSdk } from './purchases';
import { syncTrialReminder } from './reminder.ts';
import { type Access, mayOpenUnprompted } from './rules.ts';
import type { OfferingView, PlanOption } from './sdk-types.ts';

/**
 * Billing state for the whole app (docs/MONETIZATION.md):
 * - the paywall switch for this player (get_billing_state: global switch or tester allowlist), remembered on the
 *   device so it holds offline; a device that has never reached the server treats it as off;
 * - the player's Pro entitlement, from the RevenueCat SDK (cached by the SDK, so it works offline) with the server's
 *   copy as a fallback;
 * - the plans on sale (RevenueCat's current offering), loaded when the paywall opens.
 *
 * The RevenueCat account follows the app's account: configured with the Supabase user id once start-up knows who is
 * signed in, logIn on sign-in, logOut on sign-out. Buying requires a signed-in account (the paywall asks first).
 */

const SAVE_KEY = 'tactiqo/billing/v1';
const REFRESH_EVERY_MS = 60_000;

interface Saved {
  enforced: boolean;
  tester: boolean;
  founderEndsAt: number | null;
  serverPro: ServerPro | null;
  /** The Game Review shown free today. */
  review: { day: string; key: string } | null;
  /** The last day the paywall opened by itself. */
  unpromptedDay: string | null;
  /** The plan this device last saw, for subscription_state_changed. */
  lastState: PlanState | null;
  /** The yearly price when the trial started, for the reminder. */
  trialPrice: string | null;
}

interface BillingStore extends Saved {
  loaded: boolean;
  storeEntitlement: StoreEntitlement | null;
  /** The plan the app acts on, recomputed whenever its inputs change or the app returns to the foreground. */
  plan: Plan;
  offering: OfferingView | null;
  offeringStatus: 'idle' | 'loading' | 'ready' | 'error';
  busy: 'purchase' | 'restore' | null;
}

const EMPTY: Saved = { enforced: false, tester: false, founderEndsAt: null, serverPro: null, review: null, unpromptedDay: null, lastState: null, trialPrice: null };

export const useBilling = create<BillingStore>(() => ({ ...EMPTY, loaded: false, storeEntitlement: null, plan: FREE_PLAN, offering: null, offeringStatus: 'idle', busy: null }));

export const billingAvailable = billingSdk.available;

export function localDay(d = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function save(): void {
  const s = useBilling.getState();
  const saved: Saved = { enforced: s.enforced, tester: s.tester, founderEndsAt: s.founderEndsAt, serverPro: s.serverPro, review: s.review, unpromptedDay: s.unpromptedDay, lastState: s.lastState, trialPrice: s.trialPrice };
  AsyncStorage.setItem(SAVE_KEY, JSON.stringify(saved)).catch(() => undefined);
}

function sanitize(raw: unknown): Saved {
  const o = raw && typeof raw === 'object' ? (raw as Partial<Saved>) : {};
  return {
    enforced: o.enforced === true,
    tester: o.tester === true,
    founderEndsAt: typeof o.founderEndsAt === 'number' ? o.founderEndsAt : null,
    serverPro: o.serverPro && typeof o.serverPro === 'object' ? o.serverPro : null,
    review: o.review && typeof o.review.day === 'string' && typeof o.review.key === 'string' ? o.review : null,
    unpromptedDay: typeof o.unpromptedDay === 'string' ? o.unpromptedDay : null,
    lastState: typeof o.lastState === 'string' ? o.lastState : null,
    trialPrice: typeof o.trialPrice === 'string' ? o.trialPrice : null,
  };
}

// ── Reading ─────────────────────────────────────────────────────────────────────────────────────────────────────

export function currentPlan(now = Date.now()): Plan {
  const s = useBilling.getState();
  return effectivePlan(planFromStore(s.storeEntitlement, now), planFromServer(s.serverPro, now), now);
}

export function usePlan(): Plan {
  return useBilling((s) => s.plan);
}

export function currentAccess(): Access {
  return { enforced: useBilling.getState().enforced, pro: isPro(currentPlan()) };
}

export function useAccess(): Access {
  const enforced = useBilling((s) => s.enforced);
  const plan = usePlan();
  const pro = isPro(plan);
  return useMemo(() => ({ enforced, pro }), [enforced, pro]);
}

/** The Founder pass is on sale (server window open, and the store offers it). */
export function founderOpen(founderEndsAt: number | null, offering: OfferingView | null, now = Date.now()): boolean {
  return founderEndsAt !== null && founderEndsAt > now && !!offering?.founder;
}

const samePlan = (a: Plan, b: Plan) => a.kind === b.kind && a.productId === b.productId && a.expiresAt === b.expiresAt && a.willRenew === b.willRenew && a.billingIssue === b.billingIssue && a.source === b.source && a.startedAt === b.startedAt;

// ── Plan changes: analytics, reminder ───────────────────────────────────────────────────────────────────────────

function onPlanMaybeChanged(askForReminder = false): void {
  const now = Date.now();
  const plan = currentPlan(now);
  if (!samePlan(useBilling.getState().plan, plan)) useBilling.setState({ plan });
  const s = useBilling.getState();
  if (!s.loaded) return;
  const state = planState(plan);
  setCommonProperties({ plan: state, trial_day: trialDay(plan, now), paywall_on: s.enforced });
  if (s.lastState !== state) {
    if (s.lastState !== null || state !== 'free') track('subscription_state_changed', { from: s.lastState ?? 'free', to: state, trial_day: trialDay(plan, now) });
    useBilling.setState({ lastState: state });
    save();
  }
  void syncTrialReminder(plan, s.trialPrice, askForReminder);
}

function setEntitlement(e: StoreEntitlement | null, askForReminder = false): void {
  useBilling.setState({ storeEntitlement: e });
  onPlanMaybeChanged(askForReminder);
}

// ── Server state ────────────────────────────────────────────────────────────────────────────────────────────────

let lastRefresh = 0;

/** Ask the server for the switch, the Founder window and its copy of Pro. Keeps the last answer when offline. */
export async function refreshBillingState(force = false): Promise<void> {
  const now = Date.now();
  if (!force && now - lastRefresh < REFRESH_EVERY_MS) return;
  lastRefresh = now;
  try {
    const r = (await supabaseRpc.call('get_billing_state')) as { paywall?: unknown; tester?: unknown; founderEndsAt?: unknown; pro?: unknown } | null;
    const founder = typeof r?.founderEndsAt === 'string' ? Date.parse(r.founderEndsAt) : NaN;
    useBilling.setState({
      enforced: r?.paywall === true,
      tester: r?.tester === true,
      founderEndsAt: Number.isNaN(founder) ? null : founder,
      serverPro: r?.pro && typeof r.pro === 'object' ? (r.pro as ServerPro) : null,
    });
    save();
    onPlanMaybeChanged();
  } catch {
    // Offline, or a server without the billing migration yet: the remembered answer stands (off if never fetched).
  }
}

// ── Start-up and identity ───────────────────────────────────────────────────────────────────────────────────────

let started = false;
let sdkUser: string | null | undefined;

async function followAccount(userId: string | null): Promise<void> {
  if (!billingSdk.available) return;
  try {
    if (sdkUser === undefined) {
      await billingSdk.configure(userId);
      sdkUser = userId;
      // Renewals, refunds and purchases finished outside the paywall arrive here.
      billingSdk.onChange((e) => setEntitlement(e));
      setEntitlement(await billingSdk.entitlement());
      return;
    }
    if (sdkUser === userId) return;
    sdkUser = userId;
    if (userId) setEntitlement(await billingSdk.logIn(userId));
    else {
      await billingSdk.logOut();
      setEntitlement(null);
    }
  } catch (e) {
    reportError('billing_failed', e, { billing_op: sdkUser === undefined ? 'configure' : 'login' }, 'warning');
  }
}

/** Once, from the root layout. Never throws and never delays start-up. */
export function startBilling(): void {
  if (started) return;
  started = true;
  void (async () => {
    try {
      const raw = await AsyncStorage.getItem(SAVE_KEY);
      useBilling.setState({ ...sanitize(raw ? JSON.parse(raw) : null), loaded: true });
    } catch {
      useBilling.setState({ loaded: true });
    }
    onPlanMaybeChanged();

    const decide = (status: string, userId: string | null) => {
      if (status === 'initializing' || status === 'signingIn' || status === 'signingOut' || status === 'deleting') return;
      void followAccount(userId).then(() => refreshBillingState(true));
    };
    const a = useAuth.getState();
    decide(a.status, a.user?.id ?? null);
    useAuth.subscribe((s, prev) => {
      if (s.status !== prev.status || s.user?.id !== prev.user?.id) decide(s.status, s.user?.id ?? null);
    });

    AppState.addEventListener('change', (st) => {
      if (st !== 'active') return;
      // A trial or period may have ended while the app was in the background.
      onPlanMaybeChanged();
      void refreshBillingState();
      if (sdkUser !== undefined) void billingSdk.entitlement().then((e) => setEntitlement(e)).catch(() => undefined);
    });
  })();
}

// ── Offering, purchase, restore ─────────────────────────────────────────────────────────────────────────────────

export async function loadOffering(): Promise<void> {
  const s = useBilling.getState();
  if (s.offeringStatus === 'loading') return;
  if (!billingSdk.available || sdkUser === undefined) {
    useBilling.setState({ offeringStatus: 'error' });
    return;
  }
  useBilling.setState({ offeringStatus: 'loading' });
  try {
    const offering = await billingSdk.offering();
    useBilling.setState({ offering, offeringStatus: offering ? 'ready' : 'error' });
    if (!offering) reportError('billing_failed', new Error('No current offering'), { billing_op: 'offerings' }, 'warning');
  } catch (e) {
    useBilling.setState({ offeringStatus: 'error' });
    reportError('billing_failed', e, { billing_op: 'offerings' }, 'warning');
  }
}

export type BuyResult = { kind: 'success'; trial: boolean } | { kind: 'cancelled' } | { kind: 'pending' } | { kind: 'failed'; message: string };

export async function buy(option: PlanOption, placement: string, replacing: string | null = null): Promise<BuyResult> {
  if (useBilling.getState().busy) return { kind: 'cancelled' };
  const trial = option.trialDays > 0;
  const common = { product_id: option.productId, period: option.period, trial, placement };
  track('checkout_started', common);
  useBilling.setState({ busy: 'purchase' });
  try {
    const out = await billingSdk.purchase(option, replacing);
    switch (out.kind) {
      case 'success': {
        track('checkout_result', { ...common, result: 'success' });
        if (trial) useBilling.setState({ trialPrice: option.price });
        setEntitlement(out.entitlement, trial);
        save();
        // The webhook updates the server's copy within seconds; ask again shortly after.
        setTimeout(() => void refreshBillingState(true), 8000);
        return { kind: 'success', trial };
      }
      case 'cancelled':
        track('checkout_result', { ...common, result: 'cancelled' });
        return out;
      case 'pending':
        track('checkout_result', { ...common, result: 'pending' });
        return out;
      case 'failed':
        track('checkout_result', { ...common, result: 'failed', reason: out.reason });
        reportError('billing_failed', new Error(out.message), { billing_op: 'purchase', error_code: out.reason }, 'warning');
        return { kind: 'failed', message: out.message };
    }
  } finally {
    useBilling.setState({ busy: null });
  }
}

/** Restore purchases for the Google account on this phone. Resolves whether an active Pro was found. */
export async function restore(): Promise<boolean> {
  if (useBilling.getState().busy) return false;
  useBilling.setState({ busy: 'restore' });
  try {
    const e = await billingSdk.restore();
    setEntitlement(e);
    const found = isPro(planFromStore(e, Date.now()));
    track('purchase_restored', { found });
    void refreshBillingState(true);
    return found;
  } catch (e) {
    reportError('billing_failed', e, { billing_op: 'restore' }, 'warning');
    track('purchase_restored', { found: false });
    return false;
  } finally {
    useBilling.setState({ busy: null });
  }
}

export const manageSubscription = () => billingSdk.manage();

/**
 * The account's billing data leaves the device (sign-out, deletion, another owner): back to "switch off, no Pro"
 * until the next account's state is fetched. The RevenueCat SDK keeps its own cache per RevenueCat user.
 */
export async function resetBillingAccountData(): Promise<void> {
  useBilling.setState({ ...EMPTY, storeEntitlement: null, offering: null, offeringStatus: 'idle' });
  onPlanMaybeChanged();
  await AsyncStorage.removeItem(SAVE_KEY).catch(() => undefined);
}

// ── Free quotas ─────────────────────────────────────────────────────────────────────────────────────────────────

export function markReviewUsed(key: string): void {
  const today = localDay();
  const r = useBilling.getState().review;
  if (r && r.day === today) return;
  useBilling.setState({ review: { day: today, key } });
  save();
}

/** Whether the paywall may open by itself now; records it if so. */
export function claimUnpromptedPaywall(): boolean {
  const today = localDay();
  if (!mayOpenUnprompted(useBilling.getState().unpromptedDay, today)) return false;
  useBilling.setState({ unpromptedDay: today });
  save();
  return true;
}
