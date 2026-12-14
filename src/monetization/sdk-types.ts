import type { Period, StoreEntitlement } from './plan.ts';

/**
 * The billing SDK as the app uses it (purchases.ts wraps RevenueCat on phones; purchases.web.ts is the web stub).
 * Nothing outside src/monetization imports react-native-purchases.
 */

/** One plan as the paywall shows it. Prices are Google Play's, already formatted for the player's country. */
export interface PlanOption {
  /** RevenueCat package identifier (handed back to purchase). */
  packageId: string;
  productId: string;
  period: Period;
  /** "₹1,499.00" */
  price: string;
  priceAmount: number;
  currency: string;
  /** The yearly plan per month ("₹124.92"), or null. */
  perMonth: string | null;
  /** Free days this account is eligible for on this plan (Google decides; 0 when none). */
  trialDays: number;
}

export interface OfferingView {
  monthly: PlanOption | null;
  annual: PlanOption | null;
  founder: PlanOption | null;
}

export type PurchaseOutcome =
  | { kind: 'success'; entitlement: StoreEntitlement | null }
  | { kind: 'cancelled' }
  | { kind: 'pending' }
  | { kind: 'failed'; reason: string; message: string };

export interface BillingSdk {
  /** Whether purchases can work on this platform and build (a key is configured, native code is present). */
  readonly available: boolean;
  configure(userId: string | null): Promise<void>;
  logIn(userId: string): Promise<StoreEntitlement | null>;
  logOut(): Promise<void>;
  /** The `pro` entitlement as the SDK knows it (cached offline). */
  entitlement(): Promise<StoreEntitlement | null>;
  onChange(listener: (e: StoreEntitlement | null) => void): () => void;
  offering(): Promise<OfferingView | null>;
  /** `replacing`: the product of the subscription this one replaces (monthly → yearly), or none. */
  purchase(option: PlanOption, replacing?: string | null): Promise<PurchaseOutcome>;
  restore(): Promise<StoreEntitlement | null>;
  /** Opens Google Play's subscription page for this app. */
  manage(): Promise<void>;
}
