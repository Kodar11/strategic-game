import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';

import { AppText } from '@/src/components/ui/AppText';
import { Button } from '@/src/components/ui/Button';
import { BookOpen, ChevronDown, Compass, MousePointerClick } from '@/src/components/ui/icons';
import { useMotionReduced } from '@/src/utils/feedback';
import { colors, radius, space } from '@/src/theme/tokens';

/**
 * The guide's voice: one panel pinned under the board, always in the same place, so the player never has to look
 * for what to do next. It has three states:
 * - an info step: what you're looking at, and "Got it";
 * - an action step: what the move does, and the exact thing to tap (the board stays fully usable);
 * - free play: a slim bar with the rules one tap away.
 */

export type CoachContent =
  | { kind: 'info'; step: number; steps: number; title: string; body: string; nudge: string | null }
  | { kind: 'action'; step: number; steps: number; title: string; body: string; task: string; waiting: boolean; nudge: string | null }
  | { kind: 'free'; rules: readonly string[] };

/** `onNext`: "Got it" on an info step. */
export function CoachPanel({ content, onNext, bottomInset }: { content: CoachContent; onNext: () => void; bottomInset: number }) {
  return (
    <View style={[styles.panel, { paddingBottom: bottomInset + space.md }]}>
      <View style={styles.inner}>{content.kind === 'free' ? <FreeBar rules={content.rules} /> : <StepCard content={content} onNext={onNext} />}</View>
    </View>
  );
}

function StepCard({ content, onNext }: { content: Extract<CoachContent, { kind: 'info' | 'action' }>; onNext: () => void }) {
  const reduced = useMotionReduced();
  const key = `${content.step}`;
  return (
    <Animated.View key={key} entering={reduced ? undefined : FadeInDown.duration(220)} style={{ gap: space.sm }} accessibilityLiveRegion="polite">
      <View style={styles.row}>
        <Compass size={14} color={colors.insight} strokeWidth={2.4} />
        <AppText variant="overline" color={colors.insight} style={{ flex: 1 }}>
          Step {content.step} of {content.steps}
        </AppText>
        <Dots at={content.step} of={content.steps} />
      </View>
      <AppText variant="heading" accessibilityRole="header">
        {content.title}
      </AppText>
      <AppText variant="small" color={colors.textBody}>
        {content.body}
      </AppText>
      {content.kind === 'info' ? (
        <Button label="Got it" compact onPress={onNext} style={{ alignSelf: 'flex-start', minWidth: 120 }} />
      ) : (
        <View style={styles.task}>
          <MousePointerClick size={18} color={colors.primaryText} strokeWidth={2.2} />
          <AppText variant="small" weight="semibold" color={colors.text} style={{ flex: 1 }}>
            {content.waiting ? 'Tap Continue on the board first.' : content.task}
          </AppText>
        </View>
      )}
      {content.nudge ? (
        <Animated.View key={content.nudge} entering={reduced ? undefined : FadeIn.duration(160)}>
          <AppText variant="caption" color={colors.rivalText} accessibilityLiveRegion="assertive">
            {content.nudge}
          </AppText>
        </Animated.View>
      ) : null}
    </Animated.View>
  );
}

function Dots({ at, of }: { at: number; of: number }) {
  return (
    <View style={{ flexDirection: 'row', gap: 4 }} accessible={false}>
      {Array.from({ length: of }, (_, i) => (
        <View key={i} style={[styles.dot, { backgroundColor: i < at ? colors.insight : colors.borderStrong, width: i === at - 1 ? 14 : 6 }]} />
      ))}
    </View>
  );
}

function FreeBar({ rules }: { rules: readonly string[] }) {
  const [open, setOpen] = useState(false);
  return (
    <View style={{ gap: space.sm }}>
      <Pressable onPress={() => setOpen((v) => !v)} accessibilityRole="button" accessibilityState={{ expanded: open }} accessibilityLabel={open ? 'Hide the rules' : 'Show the rules'} style={styles.row}>
        <View style={{ flex: 1, gap: 2 }}>
          <AppText variant="overline" color={colors.success}>
            Your game now
          </AppText>
          <AppText variant="small" color={colors.textBody}>
            Play it out your way. Nothing here is recorded.
          </AppText>
        </View>
        <BookOpen size={16} color={colors.textMuted} />
        <AppText variant="caption" color={colors.textMuted}>
          Rules
        </AppText>
        <ChevronDown size={16} color={colors.textMuted} style={{ transform: [{ rotate: open ? '180deg' : '0deg' }] }} />
      </Pressable>
      {open
        ? rules.map((r, i) => (
            <View key={i} style={{ flexDirection: 'row', gap: space.sm }}>
              <AppText variant="caption" color={colors.textMuted} tabular>
                {i + 1}.
              </AppText>
              <AppText variant="caption" color={colors.textBody} style={{ flex: 1 }}>
                {r}
              </AppText>
            </View>
          ))
        : null}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    backgroundColor: colors.bgRaised,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: colors.borderStrong,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    paddingTop: space.md,
    paddingHorizontal: space.lg,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: -4 },
    elevation: 12,
  },
  inner: { maxWidth: 640, width: '100%', alignSelf: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  dot: { height: 6, borderRadius: 3 },
  task: { flexDirection: 'row', alignItems: 'center', gap: space.sm, backgroundColor: colors.primarySoft, borderRadius: radius.md, paddingVertical: space.sm, paddingHorizontal: space.md, borderWidth: 1, borderColor: 'rgba(37,99,235,0.45)' },
});
