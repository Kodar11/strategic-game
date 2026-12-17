import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/src/components/ui/AppText';
import { ChevronRight, Compass } from '@/src/components/ui/icons';
import type { GuideId } from '@/src/guide/ids';
import { colors, radius, space } from '@/src/theme/tokens';

/** A match the player asked for, as the guide's `next`: only the two practice play routes are accepted there. */
export type MatchHref = { pathname: '/arena/play' | '/games/play'; params: Record<string, string> };

/**
 * Play, with the guided first match in front of it when this is the player's first game of this kind
 * (`useGuideNeeded`). The guide's end card then opens the match the player picked.
 */
export function playOrLearn(id: GuideId, needed: boolean, match: MatchHref) {
  if (!needed) return router.push(match);
  router.push({ pathname: '/learn/[gameId]', params: { gameId: id, source: 'first_play', next: JSON.stringify(match) } });
}

export const openGuide = (id: GuideId, source: 'replay' | 'offer' = 'replay') => router.push({ pathname: '/learn/[gameId]', params: { gameId: id, source } });

/** The guide, one tap away from How to Play. */
export function LearnByPlaying({ id }: { id: GuideId }) {
  return (
    <Pressable onPress={() => openGuide(id)} accessibilityRole="button" accessibilityHint="A short guided match against a bot. Nothing is recorded." style={({ pressed }) => [styles.row, pressed && { backgroundColor: colors.surfaceHigh }]}>
      <View style={styles.icon}>
        <Compass size={16} color={colors.insight} strokeWidth={2.4} />
      </View>
      <View style={{ flex: 1 }}>
        <AppText variant="small" weight="semibold" color={colors.text}>
          Learn by playing
        </AppText>
        <AppText variant="caption" color={colors.textMuted}>
          A guided match · about a minute
        </AppText>
      </View>
      <ChevronRight size={18} color={colors.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space.md, padding: space.sm, marginHorizontal: -space.sm, borderRadius: radius.md, minHeight: 48 },
  icon: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.insightSoft },
});
