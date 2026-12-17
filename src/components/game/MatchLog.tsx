import { type ReactNode, useEffect, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/src/components/ui/AppText';
import { IconButton } from '@/src/components/ui/Button';
import { Check, ChevronDown, ChevronUp, History, Lightbulb, X } from '@/src/components/ui/icons';
import { useStageLive } from '@/src/components/game/stage/GameTable';
import { playCue } from '@/src/utils/sfx';
import { haptic, useMotionReduced } from '@/src/utils/feedback';
import { colors, radius, space } from '@/src/theme/tokens';

/**
 * A board's history, evidence or details. Folded, it is one slim "pull-up" line under the table, so the current
 * decision keeps the screen; a tap slides the whole account up from the bottom. The content is each game's own and
 * must hold only what the player may already know. `defaultOpen` (an ended match, a moment that needs the evidence)
 * shows it open in place instead.
 */
export function MatchLog({ title, summary, defaultOpen = false, children }: { title: string; summary?: string; defaultOpen?: boolean; children: ReactNode }) {
  if (defaultOpen) return <InlineLog title={title} summary={summary}>{children}</InlineLog>;
  return <SheetLog title={title} summary={summary}>{children}</SheetLog>;
}

function SheetLog({ title, summary, children }: { title: string; summary?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const insets = useSafeAreaInsets();
  return (
    <>
      <Pressable onPress={() => setOpen(true)} accessibilityRole="button" accessibilityLabel={`${title}${summary ? `. ${summary}` : ''}`} accessibilityHint="Opens the full history" style={({ pressed }) => [styles.pill, pressed && { opacity: 0.75 }]}>
        <History size={16} color={colors.textMuted} />
        <AppText variant="caption" weight="semibold" color={colors.textBody} numberOfLines={1} style={{ flexShrink: 1 }}>
          {title}
        </AppText>
        {summary ? (
          <AppText variant="caption" color={colors.textMuted} numberOfLines={1} style={{ flex: 1 }}>
            {summary}
          </AppText>
        ) : (
          <View style={{ flex: 1 }} />
        )}
        <ChevronUp size={16} color={colors.textMuted} />
      </Pressable>
      <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)} statusBarTranslucent>
        <View style={styles.scrim}>
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setOpen(false)} accessibilityRole="button" accessibilityLabel="Close" />
          <View style={[styles.sheet, { paddingBottom: insets.bottom + space.lg }]} accessibilityViewIsModal>
            <View style={styles.grip} />
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm }}>
              <View style={{ flex: 1 }}>
                <AppText variant="heading" accessibilityRole="header">
                  {title}
                </AppText>
                {summary ? (
                  <AppText variant="caption" color={colors.textMuted}>
                    {summary}
                  </AppText>
                ) : null}
              </View>
              <IconButton icon={X} label="Close" onPress={() => setOpen(false)} />
            </View>
            <ScrollView contentContainerStyle={{ gap: space.sm, paddingTop: space.sm }}>{children}</ScrollView>
          </View>
        </View>
      </Modal>
    </>
  );
}

function InlineLog({ title, summary, children }: { title: string; summary?: string; children: ReactNode }) {
  const reduced = useMotionReduced();
  const [open, setOpen] = useState(true);
  return (
    <View style={styles.box}>
      <Pressable onPress={() => setOpen((v) => !v)} accessibilityRole="button" accessibilityState={{ expanded: open }} accessibilityLabel={`${title}${summary ? `. ${summary}` : ''}`} style={({ pressed }) => [styles.head, pressed && { opacity: 0.75 }]}>
        <View style={{ flex: 1 }}>
          <AppText variant="small" weight="semibold" color={colors.textBody} numberOfLines={1}>
            {title}
          </AppText>
          {summary ? (
            <AppText variant="caption" color={colors.textMuted} numberOfLines={2}>
              {summary}
            </AppText>
          ) : null}
        </View>
        <ChevronDown size={18} color={colors.textMuted} style={{ transform: [{ rotate: open ? '180deg' : '0deg' }] }} />
      </Pressable>
      {open ? (
        <Animated.View entering={reduced ? undefined : FadeIn.duration(180)} style={styles.body}>
          {children}
        </Animated.View>
      ) : null}
    </View>
  );
}

const TONE = {
  plain: { bg: colors.surface, border: colors.border, fg: colors.textMuted },
  good: { bg: colors.successSoft, border: 'rgba(74,222,128,0.35)', fg: colors.success },
  bad: { bg: colors.rivalSoft, border: 'rgba(249,115,22,0.35)', fg: colors.rivalText },
  insight: { bg: colors.insightSoft, border: 'rgba(253,186,116,0.35)', fg: colors.insight },
} as const;

/**
 * What just happened, in one line, with the full account a tap away. Remounts with `revealKey`, so each round starts
 * folded and is announced to screen readers.
 */
export function CompactReveal({ revealKey, tone = 'plain', overline, summary, children }: { revealKey: string | number; tone?: keyof typeof TONE; overline?: string; summary: string; children?: ReactNode }) {
  return <CompactRevealBody key={revealKey} tone={tone} overline={overline} summary={summary}>{children}</CompactRevealBody>;
}

function CompactRevealBody({ tone, overline, summary, children }: { tone: keyof typeof TONE; overline?: string; summary: string; children?: ReactNode }) {
  const reduced = useMotionReduced();
  const live = useStageLive();
  const [open, setOpen] = useState(false);
  const t = TONE[tone];
  // Each round's result lands on the table: a quick spring, and on the live table a sound and a tap.
  const s = useSharedValue(reduced ? 1 : 1.12);
  const o = useSharedValue(reduced ? 1 : 0);
  useEffect(() => {
    if (!reduced) {
      o.set(withTiming(1, { duration: 140 }));
      s.set(withSpring(1, { damping: 12, stiffness: 240 }));
    }
    if (!live) return;
    playCue('reveal');
    if (tone === 'bad') haptic.warn();
    else haptic.tap();
  }, [reduced, live, tone, s, o]);
  const anim = useAnimatedStyle(() => ({ opacity: o.get(), transform: [{ scale: s.get() }] }));
  const Icon = tone === 'good' ? Check : tone === 'bad' ? X : tone === 'insight' ? Lightbulb : null;
  const content = (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm }}>
      {Icon ? (
        <View style={[styles.toneIcon, { backgroundColor: t.border }]}>
          <Icon size={16} color={colors.text} strokeWidth={2.6} />
        </View>
      ) : null}
      <View style={{ flex: 1, gap: 1 }}>
        {overline ? (
          <AppText variant="overline" color={t.fg} numberOfLines={1}>
            {overline}
          </AppText>
        ) : null}
        <AppText variant="small" weight="semibold" color={colors.text} accessibilityLiveRegion="polite">
          {summary}
        </AppText>
      </View>
      {children ? <ChevronDown size={18} color={colors.textMuted} style={{ transform: [{ rotate: open ? '180deg' : '0deg' }] }} /> : null}
    </View>
  );
  return (
    <Animated.View style={[styles.reveal, { backgroundColor: t.bg, borderColor: t.border }, anim]}>
      {children ? (
        <Pressable onPress={() => setOpen((v) => !v)} accessibilityRole="button" accessibilityState={{ expanded: open }} accessibilityHint="Shows the full round" style={{ minHeight: 40, justifyContent: 'center' }}>
          {content}
        </Pressable>
      ) : (
        <View style={{ minHeight: 40, justifyContent: 'center' }}>{content}</View>
      )}
      {open ? <View style={{ gap: space.xs, paddingTop: space.xs }}>{children}</View> : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  box: { borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.bgRaised },
  head: { flexDirection: 'row', alignItems: 'center', gap: space.sm, minHeight: 44, paddingHorizontal: space.md, paddingVertical: space.xs },
  body: { gap: space.xs, paddingHorizontal: space.md, paddingBottom: space.md },
  pill: { flexDirection: 'row', alignItems: 'center', gap: space.sm, minHeight: 44, paddingHorizontal: space.md, borderRadius: radius.pill, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.bgRaised },
  scrim: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(3,8,16,0.6)' },
  sheet: { maxHeight: '78%', width: '100%', maxWidth: 640, alignSelf: 'center', gap: space.xs, paddingHorizontal: space.lg, paddingTop: space.sm, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.borderStrong },
  grip: { alignSelf: 'center', width: 40, height: 4, borderRadius: 2, backgroundColor: colors.borderStrong, marginBottom: space.xs },
  reveal: { paddingHorizontal: space.md, paddingVertical: 4, borderRadius: radius.lg, borderWidth: 1.5 },
  toneIcon: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
});
