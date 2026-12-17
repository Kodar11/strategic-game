import { type ReactNode, useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/src/components/ui/AppText';
import { Backdrop } from '@/src/components/ui/Backdrop';
import { Button } from '@/src/components/ui/Button';
import { Compass } from '@/src/components/ui/icons';
import type { GuideId } from '@/src/guide/ids';
import { track } from '@/src/observability';
import { useMotionReduced } from '@/src/utils/feedback';
import { MAX_CONTENT_WIDTH, colors, space } from '@/src/theme/tokens';
import { openGuide } from './entry';
import { guideInfo } from './GuidedMatch';
import { loadGuideInputs, useGuideNeeded, useGuides } from './store';

/**
 * Before a Tournament match or a Gauntlet bout in a game the player has never played: offer the guided match first,
 * with Skip. Accepting opens the guide; finishing it comes back here and the match starts. `active` false (any other
 * match, or one already under way) shows the match straight away.
 */
export function GuideGate({ id, active, context, children }: { id: GuideId; active: boolean; context: string; children: ReactNode }) {
  const { ready, needed } = useGuideNeeded(active ? id : null);
  const [skipped, setSkipped] = useState(false);
  useEffect(() => {
    if (active) loadGuideInputs();
  }, [active]);
  if (!active || skipped) return children;
  if (!ready) return <View style={{ flex: 1, backgroundColor: colors.bg }} />;
  if (!needed) return children;
  return (
    <GuideOffer
      id={id}
      context={context}
      onLearn={() => openGuide(id, 'offer')}
      onSkip={() => {
        useGuides.getState().mark(id, 'skipped');
        track('guide_skipped', { game_id: id, source: 'offer', at: 'offer', step: 0 });
        setSkipped(true);
      }}
    />
  );
}

/** The offer itself, as a full screen. `context`: what is waiting ("Your Tournament match", "Party game"). */
export function GuideOffer({ id, context, onLearn, onSkip, skipLabel = 'Skip — start the match' }: { id: GuideId; context: string; onLearn: () => void; onSkip: () => void; skipLabel?: string }) {
  const insets = useSafeAreaInsets();
  const reduced = useMotionReduced();
  const info = guideInfo(id);
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Backdrop />
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: space.lg, paddingTop: insets.top + space.xl, paddingBottom: insets.bottom + space.xl }}>
        <Animated.View entering={reduced ? undefined : FadeIn.duration(240)} style={{ flex: 1, maxWidth: MAX_CONTENT_WIDTH, width: '100%', alignSelf: 'center', justifyContent: 'center', gap: space.xl }}>
          <View style={{ alignItems: 'center', gap: space.md }}>
            {info.art(88)}
            <AppText variant="overline" color={colors.insight} align="center">
              New game · {context}
            </AppText>
            <AppText variant="title" align="center" accessibilityRole="header">
              First time playing {info.title}?
            </AppText>
            <AppText color={colors.textBody} align="center">
              Learn it in a short guided match first: each move is explained as it comes up. About a minute, and nothing is recorded.
            </AppText>
          </View>
          <View style={{ gap: space.sm }}>
            <Button label="Learn it first" icon={Compass} iconPosition="left" onPress={onLearn} />
            <Button label={skipLabel} variant="ghost" onPress={onSkip} />
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

/**
 * Party mode's offer: a card above Start rather than a screen in front of it, because a table of people is waiting.
 * Shown for a game the device has never played; "Not now" counts as skipping it.
 */
export function GuideOfferCard({ id }: { id: GuideId | null }) {
  const { ready, needed } = useGuideNeeded(id);
  useEffect(() => {
    loadGuideInputs();
  }, []);
  if (!id || !ready || !needed) return null;
  const info = guideInfo(id);
  return (
    <View style={{ gap: space.sm, padding: space.md, borderRadius: 16, backgroundColor: colors.insightSoft, borderWidth: 1, borderColor: 'rgba(253,186,116,0.28)' }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm }}>
        <Compass size={16} color={colors.insight} strokeWidth={2.4} />
        <AppText variant="small" weight="semibold" color={colors.text} style={{ flex: 1 }}>
          New to {info.title}?
        </AppText>
      </View>
      <AppText variant="small" color={colors.textBody}>
        Learn it first in a one-minute guided match against a bot. The table version follows the same idea with more players.
      </AppText>
      <View style={{ flexDirection: 'row', gap: space.sm }}>
        <Button label="Learn it" compact onPress={() => openGuide(id, 'offer')} />
        <Button
          label="Not now"
          compact
          variant="ghost"
          onPress={() => {
            useGuides.getState().mark(id, 'skipped');
            track('guide_skipped', { game_id: id, source: 'offer', at: 'offer', step: 0 });
          }}
        />
      </View>
    </View>
  );
}
