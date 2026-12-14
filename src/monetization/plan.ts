/**
 * A player's plan, from what the store (RevenueCat SDK) or the server (get_billing_state) last said. Pure, so every
 * rule here is unit-tested in Node (src/monetization/__tests__).
 *
 * The store's answer wins: it is fresher and works offline (the SDK caches it). The server's copy is the fallback,
 * e.g. on a device where the SDK isn't available yet.
 */

export type PlanKind = 'free' | 'trial' | 'pro' | 'founder';
export type Period = 'monthly' | 'annual' | 'lifetime';
/** What billing analytics records (events.ts PLAN_STATE). */
export type PlanState = 'free' | 'trial' | 'trial_cancelled' | 'pro' | 'pro_cancelled' | 'billing_issue' | 'founder';

export interface Plan {
  kind: PlanKind;
  productId: string | null;
  period: Period | null;
  /** When the current period ends (the trial's end, the next renewal). null: lifetime, or free. */
  expiresAt: number | null;
  /** When this period began (the trial's first day). */
  startedAt: number | null;
  willRenew: boolean;
  billingIssue: boolean;
  source: 'store' | 'server' | 'none';
}

export const FREE_PLAN: Plan = { kind: 'free', productId: null, period: null, expiresAt: null, startedAt: null, willRenew: false, billingIssue: false, source: 'none' };

/** The parts of RevenueCat's PurchasesEntitlementInfo used here. */
export interface StoreEntitlement {
  isActive: boolean;
  periodType: string;
  productIdentifier: string;
  expirationDateMillis: number | null;
  latestPurchaseDateMillis: number;
  willRenew: boolean;
  billingIssueDetectedAtMillis: number | null;
}

/** The `pro` object of get_billing_state. */
export interface ServerPro {
  active: boolean;
  productId: string;
  periodType: string;
  lifetime: boolean;
  expiresAt: string | null;
  willRenew: boolean;
  billingIssue: boolean;
}

export function periodOf(productId: string | null, lifetime = false): Period | null {
  if (lifetime) return 'lifetime';
  if (!productId) return null;
  const p = productId.toLowerCase();
  if (p.includes('founder') || p.includes('lifetime')) return 'lifetime';
  if (p.includes('month')) return 'monthly';
  if (p.includes('year') || p.includes('annual')) return 'annual';
  return null;
}

export function planFromStore(e: StoreEntitlement | null | undefined, now: number): Plan {
  if (!e || !e.isActive) return FREE_PLAN;
  if (e.expirationDateMillis !== null && e.expirationDateMillis <= now) return FREE_PLAN;
  const lifetime = e.expirationDateMillis === null;
  return {
    kind: lifetime ? 'founder' : e.periodType === 'TRIAL' ? 'trial' : 'pro',
    productId: e.productIdentifier,
    period: periodOf(e.productIdentifier, lifetime),
    expiresAt: e.expirationDateMillis,
    startedAt: e.latestPurchaseDateMillis,
    willRenew: !lifetime && e.willRenew,
    billingIssue: e.billingIssueDetectedAtMillis !== null,
    source: 'store',
  };
}

export function planFromServer(p: ServerPro | null | undefined, now: number): Plan {
  if (!p || !p.active) return FREE_PLAN;
  const expiresAt = p.expiresAt ? Date.parse(p.expiresAt) : null;
  if (!p.lifetime && (expiresAt === null || Number.isNaN(expiresAt) || expiresAt <= now)) return FREE_PLAN;
  return {
    kind: p.lifetime ? 'founder' : p.periodType === 'trial' ? 'trial' : 'pro',
    productId: p.productId,
    period: periodOf(p.productId, p.lifetime),
    expiresAt: p.lifetime ? null : expiresAt,
    startedAt: null,
    willRenew: !p.lifetime && p.willRenew,
    billingIssue: p.billingIssue,
    source: 'server',
  };
}

/** The plan the app acts on: the store's when it says Pro, else the server's, else free. Re-checks expiry. */
export function effectivePlan(store: Plan | null, server: Plan | null, now: number): Plan {
  for (const p of [store, server]) {
    if (!p || p.kind === 'free') continue;
    if (p.expiresAt !== null && p.expiresAt <= now) continue;
    return p;
  }
  return FREE_PLAN;
}

export const isPro = (p: Plan) => p.kind !== 'free';

export function planState(p: Plan): PlanState {
  switch (p.kind) {
    case 'free':
      return 'free';
    case 'founder':
      return 'founder';
    case 'trial':
      return p.willRenew ? 'trial' : 'trial_cancelled';
    case 'pro':
      if (p.billingIssue) return 'billing_issue';
      return p.willRenew ? 'pro' : 'pro_cancelled';
  }
}

const DAY = 86_400_000;

/** Day of the trial, 1–7 (0 when not in a trial or its start isn't known). */
export function trialDay(p: Plan, now: number): number {
  if (p.kind !== 'trial' || p.startedAt === null) return 0;
  return Math.max(1, Math.floor((now - p.startedAt) / DAY) + 1);
}

/** An ISO 8601 period ("P7D", "P1W", "P1M") in days, approximately for months and years; 0 when unreadable. */
export function isoPeriodDays(iso: string | null | undefined): number {
  const m = iso ? /^P(?:(\d+)Y)?(?:(\d+)M)?(?:(\d+)W)?(?:(\d+)D)?$/.exec(iso) : null;
  if (!m) return 0;
  const [y, mo, w, d] = m.slice(1).map((x) => (x ? Number(x) : 0));
  return y * 365 + mo * 30 + w * 7 + d;
}

/** Days left in the current period, rounded up (0 when there is no end). */
export function daysLeft(p: Plan, now: number): number {
  if (p.expiresAt === null) return 0;
  return Math.max(0, Math.ceil((p.expiresAt - now) / DAY));
}
