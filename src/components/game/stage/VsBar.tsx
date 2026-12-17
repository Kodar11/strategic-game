import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeOut, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { Portrait } from '@/src/components/characters/Portrait';
import type { Expression, PortraitId } from '@/src/components/characters/cast';
import { AppText } from '@/src/components/ui/AppText';
import { haptic, useMotionReduced } from '@/src/utils/feedback';
import { playCue } from '@/src/utils/sfx';
import { colors, radius, space } from '@/src/theme/tokens';
import { FloatText } from './fx';

/** Faces for practice opponents: a bot keeps the same face every match. The coach and the player's own cast stay out. */
const FACES: readonly PortraitId[] = ['vesper', 'kade', 'mirelle', 'osric', 'tamsin', 'maya', 'rohan', 'meera', 'arjun', 'kavya', 'nina'];

export function portraitFor(key: string): PortraitId {
  let h = 7;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
  return FACES[h % FACES.length];
}

/** A Tournament rival's lines (src/tournament/schema.ts). */
export interface RivalLines {
  taunt: readonly string[];
  onPlayerWin: readonly string[];
  onPlayerLoss: readonly string[];
}

const pick = (list: readonly string[], n: number): string | null => (list.length ? list[n % list.length] : null);

/** Who sits across the table: a known face, a hidden one, or a field of rivals (no single face). */
export type Face = PortraitId | 'mystery' | 'field';

/**
 * The match's heads-up display, like a fighting game's: your score on the left, theirs on the right with their face,
 * and a bar between that leans toward whoever is ahead. Points float up when they land, the face reacts to each round,
 * and in the Tournament a rival says one of their lines now and then (`lines`).
 */
export function VsBar({ you, rival, rivalName, face, unit, busy, lines, quiet }: { you: number; rival: number; rivalName: string; face: Face; unit?: string; busy?: boolean; lines?: RivalLines | null; quiet?: boolean }) {
  const reduced = useMotionReduced();
  const prev = useRef({ you, rival });
  const [pop, setPop] = useState<{ you: number; rival: number; n: number }>({ you: 0, rival: 0, n: 0 });
  const [mood, setMood] = useState<Expression>('neutral');

  useEffect(() => {
    const dy = you - prev.current.you;
    const dr = rival - prev.current.rival;
    prev.current = { you, rival };
    if (dy === 0 && dr === 0) return;
    setPop((p) => ({ you: dy, rival: dr, n: p.n + 1 }));
    // The face answers the round; scores that only fall (a lost die) read the same way.
    setMood(dy > dr ? 'frustrated' : dr > dy ? 'confident' : 'skeptical');
    if (quiet) return;
    if (dy > dr) {
      playCue('gain');
      haptic.tap();
    } else if (dr > dy) {
      playCue('lose');
      haptic.warn();
    }
  }, [you, rival, quiet]);

  // Leans toward the leader; even (and before anyone scores) it sits in the middle.
  const share = you + rival > 0 ? Math.max(0.08, Math.min(0.92, Math.max(0, you) / Math.max(1, Math.max(0, you) + Math.max(0, rival)))) : 0.5;
  const w = useSharedValue(share);
  useEffect(() => {
    w.set(reduced ? share : withTiming(share, { duration: 500 }));
  }, [share, reduced, w]);
  const bar = useAnimatedStyle(() => ({ width: `${w.get() * 100}%` }));

  // A taunt to open, then a reaction after every other scored round: often enough to feel alive, never a chat log.
  const line = !lines ? null : pop.n === 0 ? (lines.taunt[0] ?? null) : pop.n % 2 === 1 ? null : pick(pop.you > pop.rival ? lines.onPlayerWin : pop.rival > pop.you ? lines.onPlayerLoss : lines.taunt, pop.n);
  const [said, setSaid] = useState<string | null>(null);
  useEffect(() => {
    if (!line) return;
    const show = setTimeout(() => setSaid(line), pop.n === 0 ? 700 : 450);
    const hide = setTimeout(() => setSaid(null), 3400);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, [line, pop.n]);

  const shown = busy ? 'thinking' : mood;
  const fmt = (n: number) => `${n > 0 ? '+' : ''}${n}`;
  return (
    <View style={{ gap: 4 }}>
      <View style={styles.row} accessible accessibilityLabel={`You ${you}${unit ? ` ${unit}` : ''}, ${rivalName} ${rival}.`}>
        <View style={styles.side}>
          <View style={[styles.youBadge]}>
            <AppText variant="caption" weight="bold" color={colors.text}>
              YOU
            </AppText>
          </View>
          <View>
            <AppText variant="title" tabular>
              {you}
            </AppText>
            {pop.n > 0 && pop.you !== 0 ? <FloatText trigger={`y${pop.n}`} text={fmt(pop.you)} color={pop.you > 0 ? colors.success : colors.danger} /> : null}
          </View>
        </View>

        <View style={styles.track}>
          <Animated.View style={[styles.fill, bar]} />
          <View style={styles.mid} />
        </View>

        <View style={[styles.side, { justifyContent: 'flex-end' }]}>
          <View>
            <AppText variant="title" tabular>
              {rival}
            </AppText>
            {pop.n > 0 && pop.rival !== 0 ? <FloatText trigger={`r${pop.n}`} text={fmt(pop.rival)} color={pop.rival > 0 ? colors.rivalText : colors.danger} /> : null}
          </View>
          {face === 'mystery' || face === 'field' ? (
            <View style={styles.mystery}>
              <AppText variant="heading" color={colors.rivalText}>
                {face === 'mystery' ? '?' : '★'}
              </AppText>
            </View>
          ) : (
            <Portrait character={face} expression={shown} size={44} ring={colors.rival} />
          )}
        </View>
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end', minHeight: 16 }}>
        {said ? (
          <Animated.View entering={reduced ? undefined : FadeIn.duration(180)} exiting={reduced ? undefined : FadeOut.duration(220)} style={styles.bubble} accessibilityLiveRegion="polite">
            <AppText variant="caption" color={colors.text} numberOfLines={2}>
              “{said}”
            </AppText>
          </Animated.View>
        ) : (
          <AppText variant="caption" color={colors.rivalText} numberOfLines={1} style={{ maxWidth: '70%' }}>
            {rivalName}
            {unit ? ` · ${unit}` : ''}
          </AppText>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space.sm, minHeight: 52, paddingHorizontal: space.sm, paddingVertical: 4, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.bgRaised },
  side: { flexDirection: 'row', alignItems: 'center', gap: space.sm, minWidth: 84 },
  youBadge: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary, borderWidth: 2, borderColor: colors.primaryText },
  mystery: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.rivalSoft, borderWidth: 2, borderColor: colors.rival },
  track: { flex: 1, height: 10, borderRadius: 5, overflow: 'hidden', backgroundColor: colors.rival, flexDirection: 'row' },
  fill: { height: '100%', backgroundColor: colors.primary, borderTopRightRadius: 5, borderBottomRightRadius: 5 },
  mid: { position: 'absolute', left: '50%', top: 0, bottom: 0, width: 2, marginLeft: -1, backgroundColor: 'rgba(255,255,255,0.55)' },
  bubble: { maxWidth: '78%', paddingHorizontal: space.sm, paddingVertical: 4, borderRadius: radius.md, borderTopRightRadius: 2, backgroundColor: colors.rivalSoft, borderWidth: 1, borderColor: 'rgba(249,115,22,0.4)' },
});
