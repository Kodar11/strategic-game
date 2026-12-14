import { Linking } from 'react-native';
import Purchases, { LOG_LEVEL, PACKAGE_TYPE, PRORATION_MODE, PURCHASES_ERROR_CODE, type CustomerInfo, type PurchasesError, type PurchasesPackage } from 'react-native-purchases';

import { BILLING_DEBUG_LOGS, ENTITLEMENT, PLAY_SUBSCRIPTIONS_URL, revenueCatKey } from './config.ts';
import { type StoreEntitlement, isoPeriodDays, periodOf } from './plan.ts';
import type { BillingSdk, OfferingView, PlanOption, PurchaseOutcome } from './sdk-types.ts';

/**
 * RevenueCat on phones (react-native-purchases), behind the small BillingSdk interface. Google Play Billing does the
 * payment; RevenueCat validates it, keeps the entitlement and caches it on the device so Pro works offline.
 *
 * In Expo Go the SDK runs in its Preview API mode (mock answers, no real purchase); purchases need a development or
 * release build. Logs go to `adb logcat` under the tag "Purchases" when BILLING_DEBUG_LOGS is on.
 */

const key = revenueCatKey();
let configured = false;
/** The packages behind the options last shown, so a purchase uses exactly what the player saw. */
const packages = new Map<string, PurchasesPackage>();

function entitlementOf(info: CustomerInfo | null | undefined): StoreEntitlement | null {
  const e = info?.entitlements.active[ENTITLEMENT] ?? info?.entitlements.all[ENTITLEMENT];
  if (!e) return null;
  return {
    isActive: e.isActive,
    periodType: e.periodType,
    // Google reports the subscription and its base plan apart ("pro" + "yearly"); joined, they match config.PRODUCT.
    productIdentifier: e.productPlanIdentifier ? `${e.productIdentifier}:${e.productPlanIdentifier}` : e.productIdentifier,
    expirationDateMillis: e.expirationDateMillis,
    latestPurchaseDateMillis: e.latestPurchaseDateMillis,
    willRenew: e.willRenew,
    billingIssueDetectedAtMillis: e.billingIssueDetectedAtMillis,
  };
}

function optionOf(pkg: PurchasesPackage | null): PlanOption | null {
  if (!pkg) return null;
  const p = pkg.product;
  const period = pkg.packageType === PACKAGE_TYPE.LIFETIME ? 'lifetime' : pkg.packageType === PACKAGE_TYPE.MONTHLY ? 'monthly' : pkg.packageType === PACKAGE_TYPE.ANNUAL ? 'annual' : periodOf(p.identifier);
  if (!period) return null;
  packages.set(pkg.identifier, pkg);
  // Google: the default option is the best offer this account is eligible for, so a free phase there means the
  // account can still take the trial (one per account, "Never had any subscription").
  const trialDays = isoPeriodDays(p.defaultOption?.freePhase?.billingPeriod.iso8601);
  return {
    packageId: pkg.identifier,
    productId: p.identifier,
    period,
    price: p.priceString,
    priceAmount: p.price,
    currency: p.currencyCode,
    perMonth: period === 'annual' ? p.pricePerMonthString : null,
    trialDays,
  };
}

function outcomeOf(e: unknown): PurchaseOutcome {
  const err = e as Partial<PurchasesError> | null;
  switch (err?.code) {
    case PURCHASES_ERROR_CODE.PURCHASE_CANCELLED_ERROR:
      return { kind: 'cancelled' };
    case PURCHASES_ERROR_CODE.PAYMENT_PENDING_ERROR:
      return { kind: 'pending' };
    default:
      return { kind: 'failed', reason: err?.code ? `rc_${err.code}` : 'unknown', message: err?.message ?? 'The purchase didn’t go through.' };
  }
}

export const billingSdk: BillingSdk = {
  available: key !== null,

  async configure(userId) {
    if (!key || configured) return;
    if (BILLING_DEBUG_LOGS) await Purchases.setLogLevel(LOG_LEVEL.DEBUG).catch(() => undefined);
    // The RevenueCat account is the Supabase user id, so support and the webhook can find a purchase by account.
    Purchases.configure({ apiKey: key, appUserID: userId ?? undefined });
    configured = true;
  },

  async logIn(userId) {
    if (!configured) return null;
    const r = await Purchases.logIn(userId);
    return entitlementOf(r.customerInfo);
  },

  async logOut() {
    if (!configured) return;
    // Throws when the current user is already anonymous: nothing to do then.
    await Purchases.logOut().catch(() => undefined);
  },

  async entitlement() {
    if (!configured) return null;
    return entitlementOf(await Purchases.getCustomerInfo());
  },

  onChange(listener) {
    if (!key) return () => undefined;
    const l = (info: CustomerInfo) => listener(entitlementOf(info));
    Purchases.addCustomerInfoUpdateListener(l);
    return () => {
      Purchases.removeCustomerInfoUpdateListener(l);
    };
  },

  async offering(): Promise<OfferingView | null> {
    if (!configured) return null;
    const o = (await Purchases.getOfferings()).current;
    if (!o) return null;
    return { monthly: optionOf(o.monthly), annual: optionOf(o.annual), founder: optionOf(o.lifetime) };
  },

  async purchase(option, replacing) {
    const pkg = packages.get(option.packageId);
    if (!configured || !pkg) return { kind: 'failed', reason: 'not_ready', message: 'Plans aren’t loaded yet. Try again in a moment.' };
    try {
      // Monthly → yearly replaces the subscription at once, crediting the unused time (docs/DECISIONS.md), instead of
      // starting a second subscription beside the first.
      const change = replacing ? { oldProductIdentifier: replacing.split(':')[0], prorationMode: PRORATION_MODE.IMMEDIATE_WITH_TIME_PRORATION } : null;
      const r = await Purchases.purchasePackage(pkg, null, change);
      return { kind: 'success', entitlement: entitlementOf(r.customerInfo) };
    } catch (e) {
      return outcomeOf(e);
    }
  },

  async restore() {
    if (!configured) return null;
    return entitlementOf(await Purchases.restorePurchases());
  },

  async manage() {
    if (configured) {
      try {
        await Purchases.showManageSubscriptions();
        return;
      } catch {
        // Fall through to the Play page.
      }
    }
    await Linking.openURL(PLAY_SUBSCRIPTIONS_URL).catch(() => undefined);
  },
};
