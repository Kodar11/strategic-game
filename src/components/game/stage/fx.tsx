import { type ReactNode, useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withRepeat, withSequence, withSpring, withTiming } from 'react-native-reanimated';

import { AppText } from '@/src/components/ui/AppText';
import { useMotionReduced } from '@/src/utils/feedback';
import { colors, radius, space } from '@/src/theme/tokens';

/**
 * Small game effects shared by every board: a number that floats up, coins that fly to a side, a stamp that slams
 * down, a gentle idle bob and a wobble. All of them stay still with reduced motion and never take touches.
 */

/** "+3" rising and fading over a score. Remounts (and plays again) when `trigger` changes. */
export function FloatText({ text, color, trigger, style }: { text: string; color: string; trigger: string | number; style?: object }) {
  return <FloatTextBody key={trigger} text={text} color={color} style={style} />;
}

function FloatTextBody({ text, color, style }: { text: string; color: string; style?: object }) {
  const reduced = useMotionReduced();
  const y = useSharedValue(0);
  const o = useSharedValue(reduced ? 0 : 1);
  useEffect(() => {
    if (reduced) return;
    y.set(withTiming(-30, { duration: 900, easing: Easing.out(Easing.cubic) }));
    o.set(withDelay(450, withTiming(0, { duration: 450 })));
  }, [reduced, y, o]);
  const anim = useAnimatedStyle(() => ({ opacity: o.get(), transform: [{ translateY: y.get() }] }));
  return (
    <Animated.View pointerEvents="none" style={[styles.float, style, anim]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <AppText variant="heading" weight="bold" color={color} tabular>
        {text}
      </AppText>
    </Animated.View>
  );
}

/** Coins bursting from the middle and flying up (to the opponent) or down (to you). Plays when `trigger` changes. */
export function CoinBurst({ trigger, count, to, color = colors.insight }: { trigger: string | number; count: number; to: 'up' | 'down' | 'both'; color?: string }) {
  const reduced = useMotionReduced();
  if (reduced || count <= 0) return null;
  const n = Math.min(count, 10);
  return (
    <View key={trigger} pointerEvents="none" style={StyleSheet.absoluteFill} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {Array.from({ length: n }, (_, i) => (
        <Coin key={i} i={i} n={n} dir={to === 'both' ? (i % 2 ? -1 : 1) : to === 'up' ? -1 : 1} color={color} />
      ))}
    </View>
  );
}

function Coin({ i, n, dir, color }: { i: number; n: number; dir: 1 | -1; color: string }) {
  const t = useSharedValue(0);
  // A fan of paths: spread sideways, then pulled to the side's edge.
  const spread = (i / Math.max(1, n - 1) - 0.5) * 120;
  useEffect(() => {
    t.set(withDelay(i * 40, withTiming(1, { duration: 620, easing: Easing.inOut(Easing.quad) })));
  }, [i, t]);
  const anim = useAnimatedStyle(() => {
    const p = t.get();
    const arc = Math.sin(p * Math.PI) * spread;
    return {
      opacity: p < 0.85 ? 1 : (1 - p) / 0.15,
      transform: [{ translateX: arc }, { translateY: dir * p * 110 }, { scale: 0.6 + Math.sin(p * Math.PI) * 0.6 }],
    };
  });
  return (
    <View style={styles.coinHost}>
      <Animated.View style={[styles.coin, { backgroundColor: color }, anim]} />
    </View>
  );
}

/** A big word that slams onto the table: "WIN +3", "LIAR!", "BOTH SPLIT". */
export function BigStamp({ text, color, revealKey, delay = 0, rotate = -6 }: { text: string; color: string; revealKey: string | number; delay?: number; rotate?: number }) {
  return <BigStampBody key={revealKey} text={text} color={color} delay={delay} rotate={rotate} />;
}

function BigStampBody({ text, color, delay, rotate }: { text: string; color: string; delay: number; rotate: number }) {
  const reduced = useMotionReduced();
  const s = useSharedValue(reduced ? 1 : 1.8);
  const o = useSharedValue(reduced ? 1 : 0);
  useEffect(() => {
    if (reduced) return;
    o.set(withDelay(delay, withTiming(1, { duration: 120 })));
    s.set(withDelay(delay, withSpring(1, { damping: 11, stiffness: 260 })));
  }, [reduced, delay, s, o]);
  const anim = useAnimatedStyle(() => ({ opacity: o.get(), transform: [{ scale: s.get() }, { rotate: `${rotate}deg` }] }));
  return (
    <Animated.View style={[styles.stamp, { borderColor: color }, anim]}>
      <AppText variant="heading" weight="bold" color={color} style={{ letterSpacing: 1.5 }} accessibilityLiveRegion="polite">
        {text}
      </AppText>
    </Animated.View>
  );
}

/** A gentle up-and-down float for something waiting on the table (a fist before the throw, a face-down card). */
export function Bob({ children, amount = 4, ms = 1100, paused }: { children: ReactNode; amount?: number; ms?: number; paused?: boolean }) {
  const reduced = useMotionReduced();
  const y = useSharedValue(0);
  useEffect(() => {
    if (reduced || paused) {
      y.set(withTiming(0, { duration: 120 }));
      return;
    }
    y.set(withRepeat(withSequence(withTiming(-amount, { duration: ms, easing: Easing.inOut(Easing.sin) }), withTiming(0, { duration: ms, easing: Easing.inOut(Easing.sin) })), -1));
  }, [reduced, paused, amount, ms, y]);
  const anim = useAnimatedStyle(() => ({ transform: [{ translateY: y.get() }] }));
  return <Animated.View style={anim}>{children}</Animated.View>;
}

/** A short side-to-side wobble each time `trigger` changes (a shaken cup, a loser's hand). */
export function Wobble({ trigger, children, degrees = 8, times = 3 }: { trigger: string | number | null; children: ReactNode; degrees?: number; times?: number }) {
  const reduced = useMotionReduced();
  const r = useSharedValue(0);
  useEffect(() => {
    if (reduced || trigger === null) return;
    r.set(withSequence(withRepeat(withSequence(withTiming(-degrees, { duration: 70 }), withTiming(degrees, { duration: 70 })), times), withTiming(0, { duration: 70 })));
  }, [reduced, trigger, degrees, times, r]);
  const anim = useAnimatedStyle(() => ({ transform: [{ rotate: `${r.get()}deg` }] }));
  return <Animated.View style={anim}>{children}</Animated.View>;
}

/** "Final round" sliding in above the table when the last round starts. */
export function FinalRoundBanner({ show, label = 'Final round' }: { show: boolean; label?: string }) {
  const reduced = useMotionReduced();
  const x = useSharedValue(reduced ? 0 : -40);
  const o = useSharedValue(reduced ? 1 : 0);
  useEffect(() => {
    if (!show || reduced) return;
    x.set(withSpring(0, { damping: 14 }));
    o.set(withTiming(1, { duration: 200 }));
  }, [show, reduced, x, o]);
  const anim = useAnimatedStyle(() => ({ opacity: o.get(), transform: [{ translateX: x.get() }] }));
  if (!show) return null;
  return (
    <Animated.View style={[styles.banner, anim]} accessibilityLiveRegion="polite">
      <AppText variant="overline" color={colors.insight}>
        {label}
      </AppText>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  float: { position: 'absolute', alignSelf: 'center', top: -6 },
  coinHost: { position: 'absolute', left: 0, right: 0, top: '50%', alignItems: 'center' },
  coin: { width: 14, height: 14, borderRadius: 7, borderWidth: 2, borderColor: 'rgba(120,60,0,0.45)' },
  stamp: { alignSelf: 'center', paddingHorizontal: space.lg, paddingVertical: space.xs, borderRadius: radius.md, borderWidth: 3, backgroundColor: 'rgba(8,18,32,0.72)' },
  banner: { alignSelf: 'center', paddingHorizontal: space.md, paddingVertical: 4, borderRadius: radius.pill, borderWidth: 1, borderColor: 'rgba(253,186,116,0.5)', backgroundColor: colors.insightSoft },
});
