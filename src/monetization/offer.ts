import type { OfferingView, PlanOption } from './sdk-types.ts';

/**
 * Presentation helpers for the Pro screen. Pure.
 */

/** How much the yearly plan saves over twelve months of the monthly one, in whole percent (null if not comparable). */
export function savingsPercent(annual: PlanOption | null, monthly: PlanOption | null): number | null {
  if (!annual || !monthly || annual.currency !== monthly.currency || monthly.priceAmount <= 0) return null;
  const p = Math.round((1 - annual.priceAmount / (monthly.priceAmount * 12)) * 100);
  return p >= 5 && p < 100 ? p : null;
}

/** The plan selected when the screen opens: always the yearly plan when it exists. */
export function defaultSelection(o: OfferingView | null): PlanOption | null {
  return o?.annual ?? o?.monthly ?? o?.founder ?? null;
}

/**
 * Sample plans at the decided Indian prices (docs/DECISIONS.md), shown only in development builds where no store is
 * available (web, a build without a RevenueCat key), so the screen can be reviewed. Buying is disabled with them.
 */
export const PREVIEW_OFFERING: OfferingView = {
  monthly: { packageId: 'preview_monthly', productId: 'pro:monthly', period: 'monthly', price: '₹249.00', priceAmount: 249, currency: 'INR', perMonth: null, trialDays: 0 },
  annual: { packageId: 'preview_annual', productId: 'pro:yearly', period: 'annual', price: '₹1,499.00', priceAmount: 1499, currency: 'INR', perMonth: '₹124.92', trialDays: 7 },
  founder: { packageId: 'preview_founder', productId: 'founder_lifetime', period: 'lifetime', price: '₹3,999.00', priceAmount: 3999, currency: 'INR', perMonth: null, trialDays: 0 },
};

/** "15 January" — the Founder window's last day. */
export function shortDate(ms: number): string {
  try {
    return new Date(ms).toLocaleDateString(undefined, { day: 'numeric', month: 'long' });
  } catch {
    return new Date(ms).toDateString();
  }
}
