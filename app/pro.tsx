import { router, useLocalSearchParams } from 'expo-router';
import { type ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAuth } from '@/src/auth/store';
import { SignInPanel } from '@/src/components/auth/SignInPanel';
import { AppText } from '@/src/components/ui/AppText';
import { Backdrop } from '@/src/components/ui/Backdrop';
import { Button, IconButton } from '@/src/components/ui/Button';
import { Badge } from '@/src/components/ui/Card';
import { Bell, BookOpen, ChartNoAxesColumn, Check, CircleCheck, Crown, Gamepad2, type LucideIcon, ScanSearch, ScrollText, Sparkles, Trophy, X } from '@/src/components/ui/icons';
import { allLessons } from '@/src/content/lessons';
import { LINKS } from '@/src/features/settings/about';
import { openPage } from '@/src/features/settings/ui';
import { LIBRARY_COUNT } from '@/src/games/library';
import { PREVIEW_OFFERING, defaultSelection, savingsPercent, shortDate } from '@/src/monetization/offer';
import { daysLeft, isPro } from '@/src/monetization/plan';
import type { PlanOption } from '@/src/monetization/sdk-types';
import { billingAvailable, buy, founderOpen, loadOffering, manageSubscription, restore, useBilling, usePlan } from '@/src/monetization/store';
import { track } from '@/src/observability';
import { useMotionReduced } from '@/src/utils/feedback';
import { MAX_CONTENT_WIDTH, colors, radius, space } from '@/src/theme/tokens';

/**
 * Tactiqo Pro: what it adds, the plans (yearly selected by default, its price per month first), the trial as a
 * timeline when this account can still take it, and one button. Opened by a lock, by the lesson 5 win, from Settings
 * or a Pro badge (`placement`). Buying needs a signed-in account, so a guest is asked to sign in on this screen first.
 * Prices come from Google Play through RevenueCat; nothing here hard-codes a price (docs/MONETIZATION.md).
 */

type Done = { kind: 'success'; trial: boolean } | { kind: 'pending' } | null;

export default function ProScreen() {
  const insets = useSafeAreaInsets();
  const reduced = useMotionReduced();
  const { placement = 'direct', trigger = 'direct' } = useLocalSearchParams<{ placement?: string; trigger?: string }>();
  const plan = usePlan();
  const signedIn = useAuth((s) => s.status === 'signedIn' && !!s.user);
  const live = useBilling((s) => s.offering);
  const status = useBilling((s) => s.offeringStatus);
  const busy = useBilling((s) => s.busy);
  const founderEndsAt = useBilling((s) => s.founderEndsAt);
  const preview = !billingAvailable && __DEV__;
  const offering = live ?? (preview ? PREVIEW_OFFERING : null);
  // Captured once per opening: the clock for this screen's dates.
  const [now] = useState(() => Date.now());
  const founderEnds = preview ? (founderEndsAt ?? now + 60 * 86_400_000) : founderEndsAt;
  const showFounder = founderOpen(founderEnds, offering, now);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<Done>(null);
  const [restoreNote, setRestoreNote] = useState<string | null>(null);

  const selected = useMemo<PlanOption | null>(() => {
    const all = [offering?.annual, offering?.monthly, showFounder ? offering?.founder : null].filter((x): x is PlanOption => !!x);
    return all.find((o) => o.packageId === selectedId) ?? defaultSelection(offering);
  }, [offering, selectedId, showFounder]);

  // Analytics: one view per opening (once the plans are known), and a dismissal with how long it stayed open.
  const opened = useRef(0);
  const viewed = useRef(false);
  const purchased = useRef(false);
  const selectedRef = useRef<PlanOption | null>(null);
  useEffect(() => {
    selectedRef.current = selected;
  }, [selected]);
  useEffect(() => {
    opened.current = Date.now();
    if (!live && billingAvailable) void loadOffering();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per opening
  }, []);
  useEffect(() => {
    if (viewed.current || (status === 'loading' && !preview)) return;
    viewed.current = true;
    track('paywall_viewed', { placement, trigger, trial_eligible: (offering?.annual?.trialDays ?? 0) > 0, founder: showFounder });
  }, [status, offering, placement, trigger, showFounder, preview]);
  useEffect(
    () => () => {
      if (!purchased.current) track('paywall_dismissed', { placement, seconds: Math.round((Date.now() - opened.current) / 1000), selected: selectedRef.current?.period });
    },
    [placement],
  );

  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));
  const trialDays = selected?.period === 'annual' ? selected.trialDays : 0;

  const onBuy = async () => {
    if (!selected || preview) return;
    setError(null);
    const r = await buy(selected, placement);
    if (r.kind === 'success') {
      purchased.current = true;
      setDone({ kind: 'success', trial: r.trial });
    } else if (r.kind === 'pending') {
      purchased.current = true;
      setDone({ kind: 'pending' });
    } else if (r.kind === 'failed') setError(r.message);
  };

  const onRestore = async () => {
    setRestoreNote(null);
    const found = await restore();
    setRestoreNote(found ? 'Pro restored on this account.' : 'No active Pro was found for the Google account on this phone.');
  };

  const pick = (o: PlanOption) => {
    setSelectedId(o.packageId);
    track('plan_selected', { product_id: o.productId, period: o.period });
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Backdrop warm={0.22} />
      <ScrollView contentContainerStyle={{ padding: space.lg, paddingTop: insets.top + space.sm, paddingBottom: insets.bottom + space.xxl }}>
        <View style={styles.column}>
          <View style={styles.top}>
            <IconButton icon={X} label="Close" onPress={close} />
          </View>

          <Animated.View entering={reduced ? undefined : FadeIn.duration(260)} style={{ gap: space.xl }}>
            <Hero />

            {done ? (
              <Finished done={done} plan={plan} onClose={close} />
            ) : isPro(plan) ? (
              <AlreadyPro
                kind={plan.kind}
                daysLeft={daysLeft(plan, now)}
                onClose={close}
                upgrade={plan.period === 'monthly' && plan.kind === 'pro' && offering?.annual && !preview ? offering.annual : null}
                onUpgrade={(annual) => {
                  setError(null);
                  void buy(annual, 'upgrade', plan.productId).then((r) => {
                    if (r.kind === 'success' || r.kind === 'pending') {
                      purchased.current = true;
                      setDone(r.kind === 'success' ? { kind: 'success', trial: false } : { kind: 'pending' });
                    } else if (r.kind === 'failed') setError(r.message);
                  });
                }}
                busy={!!busy}
                error={error}
              />
            ) : (
              <>
                <Benefits />

                <View style={{ gap: space.sm }} accessibilityRole="radiogroup" accessibilityLabel="Plans">
                  {!offering ? (
                    <PlansUnavailable loading={billingAvailable && (status === 'loading' || status === 'idle')} onRetry={() => void loadOffering()} />
                  ) : (
                    <>
                      {offering.annual ? (
                        <PlanCard
                          option={offering.annual}
                          selected={selected?.packageId === offering.annual.packageId}
                          onPress={() => pick(offering.annual!)}
                          title="Yearly"
                          headline={offering.annual.perMonth ? `${offering.annual.perMonth} / month` : `${offering.annual.price} / year`}
                          detail={offering.annual.perMonth ? `Billed ${offering.annual.price} a year` : undefined}
                          badges={[
                            ...(savingsPercent(offering.annual, offering.monthly) ? [{ label: `Save ${savingsPercent(offering.annual, offering.monthly)}%`, tone: 'amber' as const }] : []),
                            ...(offering.annual.trialDays > 0 ? [{ label: `${offering.annual.trialDays} days free`, tone: 'cyan' as const }] : []),
                          ]}
                        />
                      ) : null}
                      {offering.monthly ? (
                        <PlanCard option={offering.monthly} selected={selected?.packageId === offering.monthly.packageId} onPress={() => pick(offering.monthly!)} title="Monthly" headline={`${offering.monthly.price} / month`} detail="Cancel any time" badges={[]} />
                      ) : null}
                      {showFounder && offering.founder ? (
                        <PlanCard
                          option={offering.founder}
                          selected={selected?.packageId === offering.founder.packageId}
                          onPress={() => pick(offering.founder!)}
                          title="Founder pass"
                          headline={`${offering.founder.price} once`}
                          detail={`Pro for life, with every future Pro feature. On sale until ${shortDate(founderEnds ?? now)}.`}
                          badges={[{ label: 'Launch only', tone: 'orange' }]}
                          founder
                        />
                      ) : null}
                    </>
                  )}
                </View>

                {trialDays > 0 && selected ? <TrialTimeline days={trialDays} price={selected.price} /> : null}

                {!signedIn ? (
                  <SignInPanel
                    source="paywall"
                    title="Sign in to continue"
                    body="Pro belongs to your account, so it moves with you to a new phone and support can find your purchase."
                  />
                ) : (
                  <View style={{ gap: space.sm }}>
                    <Button
                      label={busy === 'purchase' ? 'Opening Google Play…' : ctaLabel(selected, trialDays)}
                      icon={busy === 'purchase' ? undefined : Sparkles}
                      disabled={!selected || !!busy || preview}
                      onPress={() => void onBuy()}
                    />
                    <AppText variant="caption" color={colors.textMuted} align="center">
                      {fineprint(selected, trialDays)}
                    </AppText>
                    {preview ? (
                      <AppText variant="caption" color={colors.insight} align="center">
                        Preview prices. Buying works in an Android build with RevenueCat set up.
                      </AppText>
                    ) : null}
                    {error ? (
                      <AppText variant="small" color={colors.danger} align="center" accessibilityLiveRegion="polite">
                        {error}
                      </AppText>
                    ) : null}
                  </View>
                )}

                {selected?.period === 'lifetime' ? (
                  <AppText variant="caption" color={colors.textFaint} align="center">
                    The Founder pass includes all current and future Pro features. A feature with ongoing per-use costs may be offered separately.
                  </AppText>
                ) : null}

                <View style={styles.footer}>
                  {signedIn && billingAvailable ? <FooterLink label={busy === 'restore' ? 'Restoring…' : 'Restore purchases'} onPress={() => void onRestore()} /> : null}
                  <FooterLink label="Terms" onPress={() => openPage(LINKS.terms)} />
                  <FooterLink label="Privacy" onPress={() => openPage(LINKS.privacy)} />
                </View>
                {restoreNote ? (
                  <AppText variant="small" color={colors.textBody} align="center" accessibilityLiveRegion="polite">
                    {restoreNote}
                  </AppText>
                ) : null}
              </>
            )}
          </Animated.View>
        </View>
      </ScrollView>
    </View>
  );
}

function ctaLabel(o: PlanOption | null, trialDays: number): string {
  if (!o) return 'Continue';
  if (trialDays > 0) return `Start ${trialDays}-day free trial`;
  if (o.period === 'lifetime') return `Get the Founder pass · ${o.price}`;
  return `Continue · ${o.price} / ${o.period === 'annual' ? 'year' : 'month'}`;
}

function fineprint(o: PlanOption | null, trialDays: number): string {
  if (!o) return '';
  if (o.period === 'lifetime') return 'One payment through Google Play. No subscription.';
  if (trialDays > 0) return `No charge today. ${o.price} a year after the trial unless you cancel in Google Play.`;
  return `Renews ${o.period === 'annual' ? 'yearly' : 'monthly'} through Google Play. Cancel any time.`;
}

function Hero() {
  return (
    <View style={{ gap: space.md, alignItems: 'flex-start' }}>
      <View style={styles.crown}>
        <Crown size={26} color={colors.insight} strokeWidth={2} />
      </View>
      <AppText variant="overline" color={colors.insight}>
        Tactiqo Pro
      </AppText>
      <AppText variant="display" accessibilityRole="header">
        See the whole board.
      </AppText>
      <AppText variant="body" color={colors.textBody}>
        Every lesson, every rival and the full Tournament: the complete course in thinking a move ahead.
      </AppText>
    </View>
  );
}

function Benefits() {
  const rows: { icon: LucideIcon; title: string; body: string }[] = [
    { icon: BookOpen, title: `All ${allLessons().length} lessons`, body: 'Every idea, from first reads to bargaining under uncertainty.' },
    { icon: Gamepad2, title: `All ${LIBRARY_COUNT} games, every rival`, body: 'Practise any game against any opponent, at any level.' },
    { icon: Trophy, title: 'The full Tournament', body: 'Every stage, every rival, and the Gauntlet after the season.' },
    { icon: ScrollText, title: 'Interactive stories', body: 'Long-form decisions where every choice carries forward.' },
    { icon: ScanSearch, title: 'Unlimited Game Reviews', body: 'The turning point of every match, not just one a day.' },
    { icon: ChartNoAxesColumn, title: 'Detailed report and rival dossiers', body: 'How your first reads compare, and what each rival hides.' },
  ];
  return (
    <View style={styles.benefits}>
      {rows.map((r) => (
        <View key={r.title} style={styles.benefit}>
          <View style={styles.benefitIcon}>
            <r.icon size={17} color={colors.primaryText} strokeWidth={2.2} />
          </View>
          <View style={{ flex: 1, gap: 2 }}>
            <AppText variant="bodyStrong">{r.title}</AppText>
            <AppText variant="small" color={colors.textMuted}>
              {r.body}
            </AppText>
          </View>
        </View>
      ))}
    </View>
  );
}

function PlanCard({
  selected,
  onPress,
  title,
  headline,
  detail,
  badges,
  founder,
}: {
  option?: PlanOption;
  selected: boolean;
  onPress: () => void;
  title: string;
  headline: string;
  detail?: string;
  badges: { label: string; tone: 'amber' | 'cyan' | 'orange' }[];
  founder?: boolean;
}) {
  const accent = founder ? colors.rival : colors.primary;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
      accessibilityLabel={`${title}. ${headline}. ${detail ?? ''} ${badges.map((b) => b.label).join(', ')}`}
      style={({ pressed }) => [
        styles.plan,
        selected && { borderColor: accent, backgroundColor: founder ? 'rgba(249,115,22,0.08)' : 'rgba(37,99,235,0.12)' },
        pressed && { opacity: 0.9 },
      ]}>
      <View style={[styles.radio, selected && { borderColor: accent, backgroundColor: accent }]}>{selected ? <Check size={13} color={colors.text} strokeWidth={3} /> : null}</View>
      <View style={{ flex: 1, gap: 3 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm, flexWrap: 'wrap' }}>
          <AppText variant="bodyStrong">{title}</AppText>
          {badges.map((b) => (
            <Badge key={b.label} label={b.label} tone={b.tone} />
          ))}
        </View>
        <AppText variant="heading" tabular>
          {headline}
        </AppText>
        {detail ? (
          <AppText variant="small" color={colors.textMuted}>
            {detail}
          </AppText>
        ) : null}
      </View>
    </Pressable>
  );
}

function TrialTimeline({ days, price }: { days: number; price: string }) {
  const remind = Math.max(1, days - 2);
  const steps: { icon: LucideIcon; when: string; what: string; color: string }[] = [
    { icon: Sparkles, when: 'Today', what: 'Full Pro access. No charge.', color: colors.accent },
    { icon: Bell, when: `Day ${remind}`, what: 'We remind you the trial is ending.', color: colors.primaryText },
    { icon: CircleCheck, when: `Day ${days}`, what: `${price} for the year, unless you cancel before.`, color: colors.insight },
  ];
  return (
    <View style={styles.timeline} accessible accessibilityLabel={steps.map((s) => `${s.when}: ${s.what}`).join(' ')}>
      {steps.map((s, i) => (
        <View key={s.when} style={{ flexDirection: 'row', gap: space.md }}>
          <View style={{ alignItems: 'center' }}>
            <View style={[styles.stepDot, { borderColor: s.color }]}>
              <s.icon size={14} color={s.color} strokeWidth={2.4} />
            </View>
            {i < steps.length - 1 ? <View style={styles.stepLine} /> : null}
          </View>
          <View style={{ flex: 1, paddingBottom: i < steps.length - 1 ? space.md : 0, gap: 1 }}>
            <AppText variant="bodyStrong">{s.when}</AppText>
            <AppText variant="small" color={colors.textMuted}>
              {s.what}
            </AppText>
          </View>
        </View>
      ))}
    </View>
  );
}

function PlansUnavailable({ loading, onRetry }: { loading: boolean; onRetry: () => void }) {
  if (loading) {
    return (
      <View style={[styles.plan, { justifyContent: 'center' }]}>
        <ActivityIndicator color={colors.primaryText} />
        <AppText variant="small" color={colors.textMuted}>
          Loading plans…
        </AppText>
      </View>
    );
  }
  return (
    <View style={[styles.plan, { flexDirection: 'column', alignItems: 'stretch', gap: space.md }]}>
      <AppText variant="bodyStrong">{billingAvailable ? 'Plans couldn’t load' : 'Pro is bought in the Android app'}</AppText>
      <AppText variant="small" color={colors.textMuted}>
        {billingAvailable ? 'Check your connection and try again.' : 'Open Tactiqo on your Android phone to see the plans for your country.'}
      </AppText>
      {billingAvailable ? <Button label="Try again" variant="secondary" compact onPress={onRetry} /> : null}
    </View>
  );
}

function Finished({ done, plan, onClose }: { done: NonNullable<Done>; plan: ReturnType<typeof usePlan>; onClose: () => void }) {
  const pending = done.kind === 'pending';
  return (
    <Panel>
      <AppText variant="title" accessibilityRole="header">
        {pending ? 'Payment pending' : done.trial ? 'Your trial has started' : 'Welcome to Pro'}
      </AppText>
      <AppText variant="body" color={colors.textBody}>
        {pending
          ? 'Google is waiting for your bank or UPI app to confirm. Pro unlocks by itself as soon as it does; you can keep using Tactiqo meanwhile.'
          : done.trial
            ? `Everything is open. We’ll remind you two days before the trial ends${plan.expiresAt ? ` on ${shortDate(plan.expiresAt)}` : ''}.`
            : 'Everything is open: every lesson, game, rival, stage and story.'}
      </AppText>
      <Button label={pending ? 'Back to Tactiqo' : 'Start exploring'} onPress={onClose} />
    </Panel>
  );
}

function AlreadyPro({
  kind,
  daysLeft: left,
  onClose,
  upgrade,
  onUpgrade,
  busy,
  error,
}: {
  kind: string;
  daysLeft: number;
  onClose: () => void;
  upgrade: PlanOption | null;
  onUpgrade: (annual: PlanOption) => void;
  busy: boolean;
  error: string | null;
}) {
  return (
    <Panel>
      <AppText variant="title" accessibilityRole="header">
        {kind === 'founder' ? 'You’re a Founder' : kind === 'trial' ? 'Your trial is on' : 'You have Pro'}
      </AppText>
      <AppText variant="body" color={colors.textBody}>
        {kind === 'trial' ? `${left} ${left === 1 ? 'day' : 'days'} left in your trial. Everything is open.` : 'Everything is open. Thank you for supporting Tactiqo.'}
      </AppText>
      <View style={{ gap: space.sm }}>
        {upgrade ? (
          <>
            <Button label={busy ? 'Opening Google Play…' : `Switch to yearly · ${upgrade.price}`} icon={busy ? undefined : Sparkles} disabled={busy} onPress={() => onUpgrade(upgrade)} />
            <AppText variant="caption" color={colors.textMuted} align="center">
              {upgrade.perMonth ? `${upgrade.perMonth} a month. ` : ''}Starts now; the unused part of this month counts towards the year.
            </AppText>
          </>
        ) : null}
        {error ? (
          <AppText variant="small" color={colors.danger} align="center" accessibilityLiveRegion="polite">
            {error}
          </AppText>
        ) : null}
        <Button label="Done" variant={upgrade ? 'secondary' : 'primary'} onPress={onClose} />
        {kind !== 'founder' && billingAvailable ? <Button label="Manage subscription" variant="ghost" onPress={() => void manageSubscription()} /> : null}
      </View>
    </Panel>
  );
}

function Panel({ children }: { children: ReactNode }) {
  return <View style={[styles.benefits, { gap: space.md }]}>{children}</View>;
}

function FooterLink({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" hitSlop={8} style={{ minHeight: 44, justifyContent: 'center', paddingHorizontal: space.sm }}>
      <AppText variant="small" color={colors.textMuted}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  column: { width: '100%', maxWidth: MAX_CONTENT_WIDTH, alignSelf: 'center', gap: space.md },
  top: { flexDirection: 'row', justifyContent: 'flex-end' },
  crown: {
    width: 52,
    height: 52,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.insightSoft,
    borderWidth: 1,
    borderColor: 'rgba(253,186,116,0.35)',
  },
  benefits: { backgroundColor: colors.surface, borderRadius: radius.xl, borderWidth: 1, borderColor: colors.border, padding: space.lg, gap: space.lg },
  benefit: { flexDirection: 'row', gap: space.md, alignItems: 'flex-start' },
  benefitIcon: { width: 32, height: 32, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primarySoft },
  plan: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    padding: space.lg,
    borderRadius: radius.xl,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    minHeight: 72,
  },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: colors.borderStrong, alignItems: 'center', justifyContent: 'center' },
  timeline: { backgroundColor: colors.bgRaised, borderRadius: radius.xl, borderWidth: 1, borderColor: colors.border, padding: space.lg },
  stepDot: { width: 28, height: 28, borderRadius: 14, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg },
  stepLine: { width: 1.5, flex: 1, minHeight: 14, backgroundColor: colors.borderStrong, marginVertical: 2 },
  footer: { flexDirection: 'row', justifyContent: 'center', flexWrap: 'wrap', gap: space.xs },
});
