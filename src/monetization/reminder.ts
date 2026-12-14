import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import { REMINDER_DAYS_BEFORE_CHARGE } from './config.ts';
import type { Plan } from './plan.ts';

/**
 * The trial reminder the paywall promises: "Day 5 — we remind you". A local notification (no server, no push token)
 * two days before the first charge. Scheduled when a trial starts (permission is asked then, with the timeline on
 * screen), kept in step on every launch, and cancelled once the trial is cancelled or over. Phones only.
 */

const ID = 'tactiqo-trial-ending';
const CHANNEL = 'billing';
const supported = Platform.OS === 'ios' || Platform.OS === 'android';
const DAY = 86_400_000;

function formatDate(ms: number): string {
  try {
    return new Date(ms).toLocaleDateString(undefined, { day: 'numeric', month: 'long' });
  } catch {
    return new Date(ms).toDateString();
  }
}

/** When the reminder fires for a trial ending at `expiresAt`, or null if that moment has passed. */
export function reminderTime(expiresAt: number, now: number): number | null {
  const at = expiresAt - REMINDER_DAYS_BEFORE_CHARGE * DAY;
  return at > now + 60_000 ? at : null;
}

/**
 * Bring the scheduled reminder in line with the plan. `ask`: request notification permission if it hasn't been given
 * (only right after the player starts a trial). Never throws.
 */
export async function syncTrialReminder(plan: Plan, price: string | null, ask: boolean): Promise<void> {
  if (!supported) return;
  try {
    const due = plan.kind === 'trial' && plan.willRenew && plan.expiresAt !== null ? reminderTime(plan.expiresAt, Date.now()) : null;
    if (due === null) {
      await Notifications.cancelScheduledNotificationAsync(ID).catch(() => undefined);
      return;
    }
    let granted = (await Notifications.getPermissionsAsync()).granted;
    if (!granted && ask) {
      if (Platform.OS === 'android') await Notifications.setNotificationChannelAsync(CHANNEL, { name: 'Subscription', importance: Notifications.AndroidImportance.DEFAULT });
      granted = (await Notifications.requestPermissionsAsync({ ios: { allowAlert: true, allowBadge: false, allowSound: false } })).granted;
    }
    if (!granted) return;
    if (Platform.OS === 'android') await Notifications.setNotificationChannelAsync(CHANNEL, { name: 'Subscription', importance: Notifications.AndroidImportance.DEFAULT });
    const charge = formatDate(plan.expiresAt!);
    await Notifications.scheduleNotificationAsync({
      identifier: ID,
      content: {
        title: 'Your free trial ends in 2 days',
        body: price
          ? `Pro continues at ${price} a year from ${charge}. Keep it, or cancel any time in Google Play before then.`
          : `Pro continues from ${charge}. Keep it, or cancel any time in Google Play before then.`,
      },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: due, channelId: CHANNEL },
    });
  } catch {
    // Permission withdrawn or scheduling unavailable: the player still gets Google's own emails.
  }
}
