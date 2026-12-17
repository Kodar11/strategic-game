import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { MatchLog } from '@/src/components/game/MatchLog';
import { AppText } from '@/src/components/ui/AppText';
import { Badge } from '@/src/components/ui/Card';
import { CalendarDays, Lightbulb } from '@/src/components/ui/icons';
import { ARENA } from '@/src/arena/catalog';
import { isArenaId } from '@/src/arena/core';
import { formatDay, fromDayNumber, dayNumber, productToday, weekday } from '@/src/features/daily/dates';
import { GAMES } from '@/src/games/catalog';
import { INSIGHTS, getInsight, insightsFor } from '@/src/insights/catalog';
import { START_RATING } from '@/src/insights/puzzles';
import { statesOf, totals, weekSummary } from '@/src/insights/state';
import type { InsightGame, InsightState } from '@/src/insights/types';
import { colors, radius, space } from '@/src/theme/tokens';
import { useInsights } from './store';

export const gameTitle = (g: InsightGame): string => (isArenaId(g) ? ARENA[g].title : GAMES[g].title);

/** The state words the player sees (docs/LEARNING_LOOP_PLAN.md decision 8). */
export function stateLabel(s: InsightState): { label: string; tone: 'amber' | 'success' | 'cyan' | 'orange' } {
  if (s.rusty) return { label: 'Rusty', tone: 'orange' };
  if (s.status === 'mastered') return { label: 'Mastered', tone: 'success' };
  if (s.status === 'proven') return { label: 'Proven', tone: 'cyan' };
  return { label: 'Spotted', tone: 'amber' };
}

function useLoaded() {
  const loaded = useInsights((s) => s.loaded);
  useEffect(() => {
    void useInsights.getState().load();
  }, []);
  return loaded;
}

/** The puzzle rating now, and how it moved over the last 7 days (null when it didn’t). */
export function useRatingWeek(): { rating: number; change: number | null } {
  const rating = useInsights((s) => s.rating);
  const days = useInsights((s) => s.ratingDays);
  return useMemo(() => {
    const today = dayNumber(productToday());
    const weekAgo = formatDay(fromDayNumber(today - 7));
    const keys = Object.keys(days).sort();
    if (!keys.some((k) => k > weekAgo)) return { rating, change: null };
    const before = keys.filter((k) => k <= weekAgo).pop();
    return { rating, change: rating - (before ? days[before] : START_RATING) };
  }, [rating, days]);
}

const signed = (n: number) => (n > 0 ? `+${n}` : `${n}`);

/**
 * "Your insights" on the Profile: three counts, the puzzle rating, and (folded) every insight met, by game. Progress
 * in this app, never a measure of the person.
 */
export function InsightsCard() {
  const loaded = useLoaded();
  const log = useInsights((s) => s.log);
  const puzzles = useInsights((s) => s.puzzles);
  const { rating, change } = useRatingWeek();
  const [now] = useState(() => Date.now());
  const states = useMemo(() => statesOf(log, now), [log, now]);
  const t = useMemo(() => totals(log, now), [log, now]);
  if (!loaded) return null;
  const met = states.size;
  const games = [...new Set(INSIGHTS.filter((i) => states.has(i.id)).map((i) => i.game))];

  return (
    <View style={styles.card}>
      <View style={styles.head}>
        <View style={styles.icon}>
          <Lightbulb size={16} color={colors.insight} strokeWidth={2.2} />
        </View>
        <AppText variant="overline" color={colors.insight}>
          Your insights
        </AppText>
      </View>
      {met === 0 ? (
        <AppText variant="small" color={colors.textBody}>
          Play any game: what you learn from each match collects here.
        </AppText>
      ) : (
        <>
          <View style={styles.stats}>
            <Stat n={t.spotted} label="Spotted" color={colors.insight} />
            <Stat n={t.proven} label="Proven" color={colors.accent} />
            <Stat n={t.mastered} label="Mastered" color={colors.success} />
          </View>
          <MatchLog title="Every insight" summary={`${met} of ${INSIGHTS.length} found`}>
            <View style={{ gap: space.md }}>
              {games.map((g) => (
                <View key={g} style={{ gap: space.xs }}>
                  <AppText variant="caption" color={colors.textMuted}>
                    {gameTitle(g)}
                  </AppText>
                  {insightsFor(g)
                    .filter((i) => states.has(i.id))
                    .map((i) => {
                      const l = stateLabel(states.get(i.id)!);
                      return (
                        <View key={i.id} style={styles.row}>
                          <AppText variant="small" weight="semibold" style={{ flex: 1 }}>
                            {i.title}
                          </AppText>
                          <Badge label={l.label} tone={l.tone} />
                        </View>
                      );
                    })}
                </View>
              ))}
              <AppText variant="caption" color={colors.textFaint}>
                Spotted: you met it. Proven: you used it. Mastered: used on 3 different days. Rusty: due for a refresher.
              </AppText>
            </View>
          </MatchLog>
        </>
      )}
      {puzzles > 0 ? (
        <AppText variant="small" color={colors.textBody}>
          Puzzle rating <AppText variant="small" weight="semibold" color={colors.text} tabular>{rating}</AppText>
          {change ? <AppText variant="small" color={change > 0 ? colors.success : colors.textMuted}>{`  ${signed(change)} this week`}</AppText> : null}
        </AppText>
      ) : null}
    </View>
  );
}

function Stat({ n, label, color }: { n: number; label: string; color: string }) {
  return (
    <View style={styles.stat} accessible accessibilityLabel={`${n} ${label}`}>
      <AppText variant="title" color={color} tabular>
        {n}
      </AppText>
      <AppText variant="caption" color={colors.textMuted}>
        {label}
      </AppText>
    </View>
  );
}

/**
 * A game's three insights on its setup screen: found ones by name and state, the rest hidden until a match shows them
 * (spoiler-safe). Folded, so the setup stays as short as before.
 */
export function GameInsights({ game }: { game: InsightGame }) {
  const loaded = useLoaded();
  const log = useInsights((s) => s.log);
  const [now] = useState(() => Date.now());
  const states = useMemo(() => statesOf(log, now), [log, now]);
  if (!loaded) return null;
  const list = insightsFor(game);
  const found = list.filter((i) => states.has(i.id)).length;
  return (
    <MatchLog title="Insights" summary={`${found} of ${list.length} found`}>
      <View style={{ gap: space.sm }}>
        {list.map((i) => {
          const s = states.get(i.id);
          const l = s ? stateLabel(s) : null;
          return (
            <View key={i.id} style={styles.row}>
              <AppText variant="small" weight={s ? 'semibold' : 'regular'} color={s ? colors.text : colors.textFaint} style={{ flex: 1 }}>
                {s ? i.title : 'Not found yet'}
              </AppText>
              {l ? <Badge label={l.label} tone={l.tone} /> : null}
            </View>
          );
        })}
        {found < list.length ? (
          <AppText variant="caption" color={colors.textFaint}>
            Play to find the rest. Each match shows what it taught you.
          </AppText>
        ) : null}
      </View>
    </MatchLog>
  );
}

/** Home, under Today: the last insight met today (a match or a puzzle). Nothing before the first one. */
export function TodayLearned() {
  const loaded = useLoaded();
  const learned = useInsights((s) => s.learned);
  if (!loaded || !learned || learned.day !== formatDay(productToday())) return null;
  const i = getInsight(learned.insight);
  if (!i) return null;
  return (
    <View style={styles.note} accessible accessibilityLabel={`Today you learned: ${i.title}. ${i.line}`}>
      <Lightbulb size={16} color={colors.insight} strokeWidth={2.2} style={{ marginTop: 2 }} />
      <View style={{ flex: 1, gap: 2 }}>
        <AppText variant="caption" color={colors.insight}>
          Today you learned
        </AppText>
        <AppText variant="small" weight="semibold" color={colors.text}>
          {i.title}
        </AppText>
        <AppText variant="small" color={colors.textBody}>
          {i.line}
        </AppText>
      </View>
    </View>
  );
}

/** The week in three numbers, on Home every Sunday (when anything happened). Opening it counts as viewed. */
export function WeeklyReport() {
  const loaded = useLoaded();
  const log = useInsights((s) => s.log);
  const { rating, change } = useRatingWeek();
  const today = productToday();
  const sunday = weekday(today) === 6;
  const [now] = useState(() => Date.now());
  const week = useMemo(() => weekSummary(log, now), [log, now]);
  const any = week.proven > 0 || week.met > 0 || change !== null;
  const key = formatDay(today);
  useEffect(() => {
    if (loaded && sunday && any) useInsights.getState().markWeekSeen(key);
  }, [loaded, sunday, any, key]);
  if (!loaded || !sunday || !any) return null;
  const fixed = week.fixed ? getInsight(week.fixed) : null;
  return (
    <View style={styles.card}>
      <View style={styles.head}>
        <View style={styles.icon}>
          <CalendarDays size={16} color={colors.insight} strokeWidth={2.2} />
        </View>
        <AppText variant="overline" color={colors.insight}>
          Your week
        </AppText>
      </View>
      <View style={styles.stats}>
        <Stat n={week.met} label="New insights" color={colors.insight} />
        <Stat n={week.proven} label="Proven" color={colors.accent} />
        {change !== null ? (
          <View style={styles.stat} accessible accessibilityLabel={`Puzzle rating ${rating}, ${signed(change)} this week`}>
            <AppText variant="title" color={change >= 0 ? colors.success : colors.textMuted} tabular>
              {signed(change)}
            </AppText>
            <AppText variant="caption" color={colors.textMuted}>
              Puzzle rating
            </AppText>
          </View>
        ) : null}
      </View>
      {fixed ? (
        <AppText variant="small" color={colors.textBody}>
          Fixed this week: <AppText variant="small" weight="semibold" color={colors.text}>{fixed.title}</AppText>
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: space.sm, padding: space.lg, borderRadius: radius.lg, backgroundColor: colors.surface, borderWidth: 1, borderColor: 'rgba(253,186,116,0.28)' },
  head: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  icon: { width: 28, height: 28, borderRadius: 14, backgroundColor: colors.insightSoft, alignItems: 'center', justifyContent: 'center' },
  stats: { flexDirection: 'row', gap: space.sm },
  stat: { flex: 1, alignItems: 'center', paddingVertical: space.sm, borderRadius: radius.md, backgroundColor: colors.bgRaised },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.sm, minHeight: 28 },
  note: { flexDirection: 'row', alignItems: 'flex-start', gap: space.sm, padding: space.md, borderRadius: radius.md, backgroundColor: colors.insightSoft },
});
