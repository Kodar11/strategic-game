import * as Clipboard from 'expo-clipboard';
import { useState } from 'react';
import { Linking, View } from 'react-native';

import { useAuth } from '@/src/auth/store';
import { AppText } from '@/src/components/ui/AppText';
import { Button } from '@/src/components/ui/Button';
import { Badge, Card, SectionLabel } from '@/src/components/ui/Card';
import { Copy, CreditCard, Crown, Mail, RotateCcw } from '@/src/components/ui/icons';
import { SUPPORT_EMAIL, billingMailto } from '@/src/features/settings/about';
import { LinkRow } from '@/src/features/settings/ui';
import { appVersion, platformLabel } from '@/src/features/settings/version';
import { shortDate } from '@/src/monetization/offer';
import { type Plan, daysLeft, isPro, planState } from '@/src/monetization/plan';
import { billingAvailable, manageSubscription, restore, useBilling, usePlan } from '@/src/monetization/store';
import { colors, radius, space } from '@/src/theme/tokens';
import { openPaywall } from './ProGate';

/**
 * Settings → Membership: the plan in words, and everything a player needs about billing in one place — manage the
 * subscription (Google Play), restore purchases, copy the support ID, and write to support with it already filled in.
 * Shown only while the paywall switch is on for this player, or once they have Pro (a tester sees a marker).
 */
export function BillingSection() {
  const enforced = useBilling((s) => s.enforced);
  const tester = useBilling((s) => s.tester);
  const busy = useBilling((s) => s.busy);
  const plan = usePlan();
  const userId = useAuth((s) => (s.status === 'signedIn' ? (s.user?.id ?? null) : null));
  const [note, setNote] = useState<string | null>(null);
  const pro = isPro(plan);
  if (!enforced && !pro) return null;

  const copyId = async () => {
    if (!userId) return;
    await Clipboard.setStringAsync(userId).catch(() => undefined);
    setNote('Support ID copied. Paste it in your email to support.');
  };
  const mail = () => {
    Linking.openURL(billingMailto(userId, appVersion(), platformLabel())).catch(() => setNote(`No email app opened. Write to ${SUPPORT_EMAIL} with your support ID.`));
  };
  const onRestore = async () => {
    setNote(null);
    const found = await restore();
    setNote(found ? 'Pro restored on this account.' : 'No active Pro was found for the Google account on this phone.');
  };

  return (
    <View>
      <SectionLabel>Membership</SectionLabel>
      <Card style={{ gap: space.md }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.md }}>
          <View style={{ width: 36, height: 36, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center', backgroundColor: pro ? colors.insightSoft : colors.primarySoft }}>
            <Crown size={18} color={pro ? colors.insight : colors.primaryText} />
          </View>
          <View style={{ flex: 1, gap: 2 }}>
            <AppText variant="bodyStrong">{title(plan)}</AppText>
            <AppText variant="small" color={colors.textMuted}>
              {detail(plan)}
            </AppText>
          </View>
          {tester ? <Badge label="Tester" tone="cyan" /> : null}
        </View>

        {plan.billingIssue ? (
          <AppText variant="small" color={colors.rivalText}>
            Google couldn’t take the last payment. Update your payment method in Google Play to keep Pro.
          </AppText>
        ) : null}

        {!pro ? <Button label="See Tactiqo Pro" icon={Crown} compact onPress={() => openPaywall('settings', 'settings')} /> : null}

        <View style={{ gap: space.xxs }}>
          {pro && plan.kind !== 'founder' && billingAvailable ? (
            <LinkRow icon={CreditCard} title="Manage subscription" body="Change plan, update payment or cancel in Google Play." onPress={() => void manageSubscription()} />
          ) : null}
          {userId && billingAvailable ? (
            <LinkRow icon={RotateCcw} title={busy === 'restore' ? 'Restoring…' : 'Restore purchases'} body="Bought Pro on another phone? Bring it here." onPress={() => void onRestore()} external={false} />
          ) : null}
          {userId ? <LinkRow icon={Copy} title="Copy support ID" body="Helps us find your purchase if you write to us." onPress={() => void copyId()} external={false} /> : null}
          <LinkRow icon={Mail} title="Billing help" body="A charge, a refund, or Pro not showing." onPress={mail} />
        </View>
        {note ? (
          <AppText variant="small" color={colors.textBody} accessibilityLiveRegion="polite">
            {note}
          </AppText>
        ) : null}
      </Card>
    </View>
  );
}

function title(p: Plan): string {
  switch (planState(p)) {
    case 'free':
      return 'Free plan';
    case 'trial':
    case 'trial_cancelled':
      return 'Pro · free trial';
    case 'founder':
      return 'Pro · Founder';
    case 'billing_issue':
      return 'Pro · payment issue';
    default:
      return p.period === 'monthly' ? 'Pro · Monthly' : 'Pro · Yearly';
  }
}

function detail(p: Plan): string {
  const now = Date.now();
  switch (planState(p)) {
    case 'free':
      return 'The first lessons, the starter games, Daily and Game of the Week.';
    case 'trial': {
      const left = daysLeft(p, now);
      return `${left} ${left === 1 ? 'day' : 'days'} left${p.expiresAt ? `. Pro continues on ${shortDate(p.expiresAt)}.` : '.'}`;
    }
    case 'trial_cancelled':
      return p.expiresAt ? `Cancelled. Pro stays open until ${shortDate(p.expiresAt)}; you won’t be charged.` : 'Cancelled. You won’t be charged.';
    case 'founder':
      return 'Pro for life. Thank you for backing Tactiqo early.';
    case 'pro_cancelled':
      return p.expiresAt ? `Cancelled. Pro stays open until ${shortDate(p.expiresAt)}.` : 'Cancelled.';
    default:
      return p.expiresAt ? `Renews on ${shortDate(p.expiresAt)}.` : 'Active.';
  }
}
