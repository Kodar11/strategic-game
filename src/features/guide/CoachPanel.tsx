import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';

import { AppText } from '@/src/components/ui/AppText';
import { Button } from '@/src/components/ui/Button';
import { BookOpen, ChevronDown, ChevronUp, Compass, Eye, MousePointerClick } from '@/src/components/ui/icons';
import { useMotionReduced } from '@/src/utils/feedback';
import { colors, radius, space } from '@/src/theme/tokens';

/**
 * The guide's voice: one panel pinned under the board, always in the same place, so the player never has to look
 * for what to do next. It has three states:
 * - an info step: what you're looking at, and "Got it";
 * - an action step: what the move does, and the exact thing to tap, which also glows on the board. When that control
 *   would sit behind the panel, the panel folds to its task line (tap to unfold);
 * - free play: a slim bar with the rules one tap away.
 * After a taught move, a "What happened" line on top says what it did, until the next move or "Got it".
 */

export type CoachContent =
  | { kind: 'info'; step: number; steps: number; title: string; body: string; nudge: string | null; recap: string | null }
  | { kind: 'action'; step: number; steps: number; title: string; body: string; task: string; waiting: boolean; nudge: string | null; recap: string | null; compact: boolean }
  | { kind: 'free'; rules: readonly string[]; recap: string | null };

/** `onNext`: "Got it" on an info step. `onExpand`: unfold a folded action step. */
export function CoachPanel({ content, onNext, onExpand, bottomInset }: { content: CoachContent; onNext: () => void; onExpand: () => void; bottomInset: number }) {
  return (
    <View style={[styles.panel, { paddingBottom: bottomInset + space.md }]}>
      <View style={[styles.inner, { gap: space.sm }]}>
        {content.recap ? <Recap text={content.recap} /> : null}
        {content.kind === 'free' ? <FreeBar rules={content.rules} /> : content.kind === 'action' && content.compact ? <FoldedStep content={content} onExpand={onExpand} /> : <StepCard content={content} onNext={onNext} />}
      </View>
    </View>
  );
}

/** What the last taught move did. */
function Recap({ text }: { text: string }) {
  const reduced = useMotionReduced();
  return (
    <Animated.View key={text} entering={reduced ? undefined : FadeIn.duration(220)} style={styles.recap} accessibilityLiveRegion="polite">
      <Eye size={15} color={colors.success} strokeWidth={2.3} style={{ marginTop: 2 }} />
      <View style={{ flex: 1, gap: 1 }}>
        <AppText variant="overline" color={colors.success}>
          What happened
        </AppText>
        <AppText variant="small" color={colors.text}>
          {text}
        </AppText>
      </View>
    </Animated.View>
  );
}

/** An action step folded to one line, so the glowing control stays in sight above it. */
function FoldedStep({ content, onExpand }: { content: Extract<CoachContent, { kind: 'action' }>; onExpand: () => void }) {
  return (
    <View style={{ gap: space.xs }}>
      <Pressable onPress={onExpand} accessibilityRole="button" accessibilityLabel={`Step ${content.step} of ${content.steps}: ${content.title}. Show the explanation.`} style={styles.task}>
        <MousePointerClick size={18} color={colors.primaryText} strokeWidth={2.2} />
        <View style={{ flex: 1, gap: 1 }}>
          <AppText variant="overline" color={colors.insight}>
            Step {content.step} of {content.steps} · {content.title}
          </AppText>
          <AppText variant="small" weight="semibold" color={colors.text}>
            {content.waiting ? 'Tap Continue on the board first.' : content.task}
          </AppText>
        </View>
        <ChevronUp size={18} color={colors.textMuted} />
      </Pressable>
      {content.nudge ? (
        <AppText variant="caption" color={colors.rivalText} accessibilityLiveRegion="assertive">
          {content.nudge}
        </AppText>
      ) : null}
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
  recap: { flexDirection: 'row', gap: space.sm, alignItems: 'flex-start', paddingVertical: space.sm, paddingHorizontal: space.md, borderRadius: radius.md, backgroundColor: colors.successSoft, borderWidth: 1, borderColor: 'rgba(74,222,128,0.3)' },
  task: { flexDirection: 'row', alignItems: 'center', gap: space.sm, backgroundColor: colors.primarySoft, borderRadius: radius.md, paddingVertical: space.sm, paddingHorizontal: space.md, borderWidth: 1, borderColor: 'rgba(37,99,235,0.45)' },
});
