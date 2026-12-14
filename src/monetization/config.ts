/**
 * Billing constants (docs/MONETIZATION.md). Prices are never written here: they come from Google Play through
 * RevenueCat's offering, so they can change (or differ by country) without an app update.
 *
 * Play Console products (RevenueCat reads them as these identifiers):
 *   subscription `pro`, base plans `monthly` and `yearly` → `pro:monthly`, `pro:yearly`
 *     the 7-day free trial is an offer on the yearly base plan, eligibility "Never had any subscription"
 *   one-time product `founder_lifetime` → the Founder pass, sold only while billing_settings.founder_ends_at is ahead
 * RevenueCat: entitlement `pro` attached to all three; offering `default` (current) with the packages
 *   $rc_monthly → pro:monthly, $rc_annual → pro:yearly, $rc_lifetime → founder_lifetime.
 */

import { Platform } from 'react-native';

export const ENTITLEMENT = 'pro';

export const PRODUCT = {
  monthly: 'pro:monthly',
  annual: 'pro:yearly',
  founder: 'founder_lifetime',
} as const;

/** The trial the yearly plan offers. Google decides eligibility (one per account); this only labels it. */
export const TRIAL_DAYS = 7;
/** The trial reminder fires this many days before the first charge (day 5 of 7). */
export const REMINDER_DAYS_BEFORE_CHARGE = 2;

/** Google Play's subscription centre for this app, when the SDK can't open it itself. */
export const PLAY_SUBSCRIPTIONS_URL = 'https://play.google.com/store/account/subscriptions?package=com.tactiqo.app';

/**
 * The RevenueCat public SDK key for this platform, or null when billing isn't configured for this build.
 * `EXPO_PUBLIC_*` variables are inlined at build time, so they are read with their literal names.
 * A RevenueCat Test Store key (`test_…`) works here too, for development builds.
 */
export function revenueCatKey(): string | null {
  const key = Platform.OS === 'android' ? process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_KEY : Platform.OS === 'ios' ? process.env.EXPO_PUBLIC_REVENUECAT_IOS_KEY : undefined;
  if (!key) return null;
  // A secret key must never ship in an app.
  if (key.startsWith('sk_')) return null;
  return key;
}

/** Verbose RevenueCat logs in `adb logcat` (tag "Purchases"): development builds, or a test build that opts in. */
export const BILLING_DEBUG_LOGS = __DEV__ || process.env.EXPO_PUBLIC_BILLING_DEBUG === '1';
