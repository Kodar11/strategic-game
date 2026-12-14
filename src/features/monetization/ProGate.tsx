import { router } from 'expo-router';
import { useEffect, useRef } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/src/components/ui/AppText';
import { Backdrop } from '@/src/components/ui/Backdrop';
import { Button, IconButton } from '@/src/components/ui/Button';
import { ArrowLeft, Crown, Lock } from '@/src/components/ui/icons';
import type { ProFeature } from '@/src/monetization/rules';
import { currentScreen, track } from '@/src/observability';
import { MAX_CONTENT_WIDTH, colors, radius, space } from '@/src/theme/tokens';

/**
 * How a Pro lock looks: a full screen when a locked screen is opened (a lesson, a practice game, a stage, a story, the
 * report), an inline card where only part of a screen is Pro (Game Review, rival dossiers), and a small "Pro" pill on
 * list items. All three open the Pro screen; none is shown unless the paywall switch is on (src/monetization/rules.ts).
 */

export function openPaywall(placement: string, trigger = 'locked'): void {
  router.push({ pathname: '/pro', params: { placement, trigger } });
}

/** pro_gate_hit once per mount while `locked`. */
export function useGateHit(feature: ProFeature, itemId: string | null, locked: boolean): void {
  const sent = useRef(false);
  useEffect(() => {
    if (!locked || sent.current) return;
    sent.current = true;
    track('pro_gate_hit', { feature, item_id: itemId ?? undefined, source: currentScreen() ?? undefined });
  }, [feature, itemId, locked]);
}

/** Renders nothing; records that a locked item was shown (e.g. a game setup screen whose Play button is locked). */
export function GateHit({ id, feature = 'game' }: { id: string; feature?: ProFeature }) {
  useGateHit(feature, id, true);
  return null;
}

export function ProLockedScreen({ feature, itemId, kicker, title, body }: { feature: ProFeature; itemId?: string; kicker: string; title: string; body: string }) {
  const insets = useSafeAreaInsets();
  useGateHit(feature, itemId ?? null, true);
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Backdrop warm={0.2} />
      <View style={[styles.screen, { paddingTop: insets.top + space.sm, paddingBottom: insets.bottom + space.xl }]}>
        <View style={styles.column}>
          <IconButton icon={ArrowLeft} label="Back" onPress={back} />
        </View>
        <View style={[styles.column, styles.center]}>
          <View style={styles.lock}>
            <Lock size={26} color={colors.insight} strokeWidth={2} />
          </View>
          <AppText variant="overline" color={colors.insight} align="center">
            {kicker}
          </AppText>
          <AppText variant="title" align="center" accessibilityRole="header">
            {title}
          </AppText>
          <AppText variant="body" color={colors.textBody} align="center">
            {body}
          </AppText>
        </View>
        <View style={[styles.column, { gap: space.sm }]}>
          <Button label="See Tactiqo Pro" icon={Crown} onPress={() => openPaywall(feature)} />
          <Button label="Not now" variant="ghost" onPress={back} />
        </View>
      </View>
    </View>
  );
}

export function ProLockedCard({ feature, itemId, title, body }: { feature: ProFeature; itemId?: string; title: string; body: string }) {
  useGateHit(feature, itemId ?? null, true);
  return (
    <Pressable
      onPress={() => openPaywall(feature)}
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${body}. Opens Tactiqo Pro.`}
      style={({ pressed }) => [styles.card, pressed && { backgroundColor: colors.surfaceHigh }]}>
      <View style={styles.cardIcon}>
        <Lock size={16} color={colors.insight} strokeWidth={2.2} />
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm }}>
          <AppText variant="bodyStrong" style={{ flexShrink: 1 }}>
            {title}
          </AppText>
          <ProBadge />
        </View>
        <AppText variant="small" color={colors.textMuted}>
          {body}
        </AppText>
      </View>
    </Pressable>
  );
}

/** A small amber "PRO" pill for a locked list item. */
export function ProBadge() {
  return (
    <View style={styles.badge} accessibilityLabel="Pro">
      <Crown size={10} color={colors.insight} strokeWidth={2.6} />
      <AppText variant="overline" color={colors.insight} style={{ fontSize: 10, lineHeight: 12 }}>
        Pro
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, paddingHorizontal: space.lg, justifyContent: 'space-between' },
  column: { width: '100%', maxWidth: MAX_CONTENT_WIDTH, alignSelf: 'center' },
  center: { alignItems: 'center', gap: space.md, paddingHorizontal: space.md },
  lock: {
    width: 60,
    height: 60,
    borderRadius: radius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.insightSoft,
    borderWidth: 1,
    borderColor: 'rgba(253,186,116,0.35)',
    marginBottom: space.xs,
  },
  card: {
    flexDirection: 'row',
    gap: space.md,
    alignItems: 'center',
    padding: space.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(253,186,116,0.28)',
    backgroundColor: colors.surface,
  },
  cardIcon: { width: 32, height: 32, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.insightSoft },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: radius.pill,
    backgroundColor: colors.insightSoft,
    borderWidth: 1,
    borderColor: 'rgba(253,186,116,0.3)',
  },
});
