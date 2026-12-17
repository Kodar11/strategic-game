import { router } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/src/components/ui/AppText';
import { Button } from '@/src/components/ui/Button';
import { Badge } from '@/src/components/ui/Card';
import { ArrowRight, CalendarDays, CircleCheck, Lightbulb, Sparkles, Users, Zap } from '@/src/components/ui/icons';
import { useDaily } from '@/src/data/daily-session';
import { FORMAT_NAME } from '@/src/daily-mix/schedule';
import { OptionButton, DailyFrame, PayoffTable } from '@/src/features/daily-mix/ui';
import { FIVE_STEPS, useTodaysDaily } from '@/src/features/daily/DailyRow';
import { dayNumber, formatDay } from '@/src/features/daily/dates';
import { useInsights } from '@/src/features/insights/store';
import { gameTitle } from '@/src/features/insights/ui';
import { getInsight } from '@/src/insights/catalog';
import { type FiveRole, dailyFive } from '@/src/insights/puzzles';
import { track } from '@/src/observability';
import { haptic } from '@/src/utils/feedback';
import { colors, radius, space } from '@/src/theme/tokens';

const ROLE: Record<FiveRole, string> = { review: 'Fix a mistake', learn: 'A new idea', read: 'Read the bot', best: 'Best move', trap: 'Spot the trap' };
const DAILY_ICON = { challenge: CalendarDays, crowd: Users, rush: Zap } as const;
const DAILY_PATH = { challenge: '/daily', crowd: '/daily/crowd', rush: '/daily/rush' } as const;

/**
 * The Daily Five (docs/LEARNING_LOOP_PLAN.md): four quick puzzles made for this player today, then today's Daily as
 * the fifth step. One puzzle at a time: tap an answer, see right or wrong, the reason and the rating change, then Next.
 * Answers are saved as they are given, so leaving and coming back continues where it stopped; the set for a day never
 * changes once it is chosen.
 */
export default function DailyFiveScreen() {
  const today = useDaily((s) => s.today);
  const key = formatDay(today);
  const loaded = useInsights((s) => s.loaded);
  const day = useInsights((s) => s.five[key]);
  const rating = useInsights((s) => s.rating);
  const daily = useTodaysDaily();
  const [picked, setPicked] = useState<{ k: number; change: number; correct: boolean } | null>(null);
  const [openedAt] = useState(() => Date.now());
  const started = useRef(false);

  useEffect(() => {
    void useInsights.getState().load();
  }, []);
  // Chosen once per day from the log as it stood when the screen opened, so answering never reshuffles the set; once
  // the day's first answer is in, its insights are pinned and the set is the same on the way back.
  const steps = useMemo(() => {
    if (!loaded) return null;
    const s = useInsights.getState();
    return dailyFive({ day: dayNumber(today), rating: s.five[key]?.ratingBefore ?? s.rating, log: s.log, now: openedAt, played: s.played, pinned: s.five[key]?.picks });
  }, [loaded, key, today, openedAt]);
  useEffect(() => {
    if (!steps || started.current || useInsights.getState().five[key]) return;
    started.current = true;
    track('daily_five_started', { rating: useInsights.getState().rating, review: steps[0]?.role === 'review' });
  }, [steps, key]);

  const answered = day?.answers.length ?? 0;
  const i = picked ? answered - 1 : answered;
  const step = steps?.[i];

  if (!steps) return <DailyFrame title="Daily Five" overline="Today’s Daily">{null}</DailyFrame>;

  if (!step) return <Summary steps={steps.length} correct={day?.correct ?? 0} before={day?.ratingBefore ?? rating} rating={rating} daily={daily} learned={steps.map((s) => s.puzzle.insight).filter((x): x is string => !!x)} />;

  const p = step.puzzle;
  const insight = p.insight ? getInsight(p.insight) : null;
  const answer = (k: number) => {
    if (picked) return;
    const r = useInsights.getState().answerPuzzle(key, i, steps.map((x) => x.puzzle), k);
    if (r.correct) haptic.success();
    else haptic.select();
    setPicked({ k, change: r.after - r.before, correct: r.correct });
  };
  const next = () => setPicked(null);

  return (
    <DailyFrame
      title="Daily Five"
      right={
        <View style={styles.pill} accessible accessibilityLabel={`Puzzle rating ${rating}`}>
          <AppText variant="caption" color={colors.textMuted}>
            Rating
          </AppText>
          <AppText variant="bodyStrong" color={colors.insight} tabular>
            {rating}
          </AppText>
        </View>
      }>
      <Progress done={answered} daily={daily.done} />

      <View style={{ gap: space.md }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm }}>
          <AppText variant="overline" color={colors.insight}>
            {ROLE[step.role]}
          </AppText>
          {insight ? (
            <AppText variant="caption" color={colors.textMuted} style={{ flex: 1 }} numberOfLines={1}>
              · {gameTitle(insight.game)}
            </AppText>
          ) : null}
        </View>
        <AppText variant="heading">{p.prompt}</AppText>
        {p.sequence ? (
          <View style={styles.seq} accessible accessibilityLabel={`The bot played: ${p.sequence.join(', ')}`}>
            {p.sequence.map((m, k) => (
              <View key={k} style={styles.chip}>
                <AppText variant="caption" color={colors.rivalText}>
                  {m}
                </AppText>
              </View>
            ))}
          </View>
        ) : null}
        {p.table ? <PayoffTable table={p.table} /> : null}
      </View>

      <View style={{ gap: space.sm }}>
        {p.options.map((o, k) => (
          <OptionButton key={`${p.id}-${k}`} label={o} onPress={() => answer(k)} disabled={!!picked} state={picked ? (k === p.answer ? 'right' : k === picked.k ? 'wrong' : 'idle') : 'idle'} />
        ))}
      </View>

      {picked ? (
        <View style={styles.feedback} accessibilityLiveRegion="polite">
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm }}>
            <AppText variant="bodyStrong" color={picked.correct ? colors.success : colors.rivalText} style={{ flex: 1 }}>
              {picked.correct ? 'Right' : 'Not quite'}
            </AppText>
            {picked.change !== 0 ? <Badge label={`${picked.change > 0 ? '+' : ''}${picked.change}`} tone={picked.change > 0 ? 'success' : 'neutral'} /> : null}
          </View>
          {insight ? (
            <AppText variant="small" weight="semibold" color={colors.text}>
              {insight.title}
            </AppText>
          ) : null}
          <AppText variant="small" color={colors.textBody}>
            {p.why}
          </AppText>
          <Button label={i + 1 >= steps.length ? 'See your Five' : 'Next'} icon={ArrowRight} onPress={next} />
        </View>
      ) : null}
    </DailyFrame>
  );
}

/** Five segments: four puzzles and today's Daily. */
function Progress({ done, daily }: { done: number; daily: boolean }) {
  const lit = done + (daily ? 1 : 0);
  return (
    <View style={{ gap: space.xs }}>
      <View style={{ flexDirection: 'row', gap: 6 }} accessible accessibilityLabel={`${lit} of ${FIVE_STEPS} steps done`}>
        {Array.from({ length: FIVE_STEPS }, (_, k) => (
          <View key={k} style={[styles.dot, (k < done || (k === FIVE_STEPS - 1 && daily)) && { backgroundColor: colors.insight }, k === done && k < FIVE_STEPS - 1 && { backgroundColor: colors.insightSoft, borderWidth: 1, borderColor: colors.insight }]} />
        ))}
      </View>
    </View>
  );
}

function Summary({ steps, correct, before, rating, daily, learned }: { steps: number; correct: number; before: number; rating: number; daily: { format: 'challenge' | 'crowd' | 'rush'; done: boolean }; learned: string[] }) {
  const change = rating - before;
  const Icon = DAILY_ICON[daily.format];
  const ideas = [...new Set(learned)].map(getInsight).filter((x): x is NonNullable<typeof x> => !!x);
  return (
    <DailyFrame title="Daily Five" overline="Today’s Daily">
      <Progress done={steps} daily={daily.done} />
      <View style={styles.hero}>
        <AppText variant="number" color={colors.insight} tabular>
          {correct}/{steps}
        </AppText>
        <AppText variant="small" color={colors.textBody} align="center">
          Puzzle rating <AppText variant="small" weight="semibold" color={colors.text} tabular>{rating}</AppText>
          {change !== 0 ? <AppText variant="small" color={change > 0 ? colors.success : colors.textMuted}>{` (${change > 0 ? '+' : ''}${change})`}</AppText> : null}
        </AppText>
      </View>

      {daily.done ? (
        <View style={[styles.last, { borderColor: 'rgba(74,222,128,0.4)' }]}>
          <CircleCheck size={20} color={colors.success} strokeWidth={2.4} />
          <AppText variant="bodyStrong" style={{ flex: 1 }}>
            All five done. See you tomorrow.
          </AppText>
        </View>
      ) : (
        <View style={styles.last}>
          <View style={styles.lastIcon}>
            <Icon size={18} color={colors.insight} strokeWidth={2.2} />
          </View>
          <View style={{ flex: 1 }}>
            <AppText variant="overline" color={colors.insight}>
              Step 5
            </AppText>
            <AppText variant="bodyStrong">{FORMAT_NAME[daily.format]}</AppText>
          </View>
          <Button label="Go" compact icon={ArrowRight} onPress={() => router.replace(DAILY_PATH[daily.format])} />
        </View>
      )}

      {ideas.length ? (
        <View style={{ gap: space.sm }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm }}>
            <Lightbulb size={16} color={colors.insight} strokeWidth={2.2} />
            <AppText variant="overline" color={colors.insight}>
              Today you learned
            </AppText>
          </View>
          {ideas.map((x) => (
            <View key={x.id} style={{ gap: 2 }}>
              <AppText variant="small" weight="semibold" color={colors.text}>
                {x.title}
              </AppText>
              <AppText variant="small" color={colors.textBody}>
                {x.line}
              </AppText>
            </View>
          ))}
        </View>
      ) : null}

      <Button label="Done" variant={daily.done ? 'primary' : 'secondary'} icon={daily.done ? Sparkles : undefined} onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} />
    </DailyFrame>
  );
}

const styles = StyleSheet.create({
  pill: { alignItems: 'center', paddingHorizontal: space.md, paddingVertical: 2, borderRadius: radius.md, backgroundColor: colors.insightSoft },
  dot: { flex: 1, height: 6, borderRadius: 3, backgroundColor: colors.bgRaised },
  seq: { flexDirection: 'row', flexWrap: 'wrap', gap: space.xs },
  chip: { paddingHorizontal: space.md, paddingVertical: space.xs, borderRadius: radius.pill, backgroundColor: colors.rivalSoft },
  feedback: { gap: space.sm, padding: space.md, borderRadius: radius.lg, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  hero: { alignItems: 'center', gap: space.sm, padding: space.xl, borderRadius: radius.xl, backgroundColor: colors.surface, borderWidth: 1, borderColor: 'rgba(253,186,116,0.3)' },
  last: { flexDirection: 'row', alignItems: 'center', gap: space.md, padding: space.md, borderRadius: radius.lg, backgroundColor: colors.surface, borderWidth: 1, borderColor: 'rgba(253,186,116,0.35)' },
  lastIcon: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.insightSoft, alignItems: 'center', justifyContent: 'center' },
});
