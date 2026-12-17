import { router, useFocusEffect } from 'expo-router';
import { useCallback, useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { useIsGuest } from '@/src/components/auth/SignInRequired';
import { AppText } from '@/src/components/ui/AppText';
import { Button } from '@/src/components/ui/Button';
import { Badge } from '@/src/components/ui/Card';
import { ArrowRight, CalendarDays, CircleCheck, type LucideIcon, Sparkles, Users, Zap } from '@/src/components/ui/icons';
import { useDaily } from '@/src/data/daily-session';
import { crowdQuestionFor, dailyFormat, FORMAT_LINE, FORMAT_NAME, isCrowdDay } from '@/src/daily-mix/schedule';
import { useDailyMix } from '@/src/features/daily-mix/store';
import { useInsights } from '@/src/features/insights/store';
import { colors, radius, space } from '@/src/theme/tokens';
import { DIFFICULTY_NAME } from './content';
import { addMonths, dayNumber, formatDay, fromDayNumber, monthKey, monthOf } from './dates';
import { streakFrom } from './streak';

/**
 * Today's Daily on Home: the Daily Five first (docs/LEARNING_LOOP_PLAN.md), then today's format
 * (src/daily-mix/schedule.ts): a published Daily Challenge, The Crowd (Wednesdays and Sundays) or Read Rush (any other
 * day), which is also the Five's last step. The streak counts days with a finished Five or any Daily format.
 * The challenge state comes from the server-backed daily store; Crowd, Rush and Five days from the device.
 */
export function DailyRow() {
  const today = useDaily((s) => s.today);
  const month = useDaily((s) => s.months[monthKey(monthOf(s.today))]);
  const guest = useIsGuest();
  const mixDays = useDailyMix((s) => s.days);
  const loadMix = useDailyMix((s) => s.load);
  const loadMonth = useDaily((s) => s.loadMonth);
  useEffect(() => {
    void loadMix();
  }, [loadMix]);
  useFocusEffect(
    useCallback(() => {
      if (!guest) {
        void loadMonth(monthOf(today));
        // The streak can run back across the 1st, so last month is needed too.
        void loadMonth(addMonths(monthOf(today), -1));
      }
    }, [guest, loadMonth, today]),
  );

  const data = month?.status === 'ready' && !guest ? month.data : null;
  const key = formatDay(today);
  const published = data ? !!data.entries.get(key) || !!data.attempts.get(key) : null;
  const format = dailyFormat(today, published);
  const yesterday = fromDayNumber(dayNumber(today) - 1);
  const yKey = formatDay(yesterday);
  const crowdYesterday = isCrowdDay(yesterday) && mixDays[yKey]?.format === 'crowd' ? yKey : null;

  return (
    <View style={{ gap: space.sm }}>
      <FiveRow />
      {format === 'challenge' ? <ChallengeRow /> : <MixRow format={format} />}
      {crowdYesterday ? (
        <Pressable onPress={() => router.push({ pathname: '/daily/crowd', params: { day: crowdYesterday } })} accessibilityRole="button" accessibilityLabel="Yesterday's crowd result is in. Open it." style={({ pressed }) => [styles.note, pressed && { opacity: 0.85 }]}>
          <Users size={16} color={colors.insight} />
          <AppText variant="small" color={colors.textBody} style={{ flex: 1 }}>
            Yesterday’s crowd result is in: <AppText variant="small" weight="semibold" color={colors.text}>{crowdQuestionFor(yesterday).title}</AppText>
          </AppText>
          <ArrowRight size={16} color={colors.textMuted} />
        </Pressable>
      ) : null}
    </View>
  );
}

/** The streak of days taken part in any Daily format, from the server's attempts and the device's Rush/Crowd days. */
export function useAnyDailyStreak(): number {
  const today = useDaily((s) => s.today);
  const month = useDaily((s) => s.months[monthKey(monthOf(s.today))]);
  const previous = useDaily((s) => s.months[monthKey(addMonths(monthOf(s.today), -1))]);
  const mixDays = useDailyMix((s) => s.days);
  const fiveDays = useInsights((s) => s.five);
  const guest = useIsGuest();
  const data = month?.status === 'ready' && !guest ? month.data : null;
  const before = previous?.status === 'ready' && !guest ? previous.data : null;
  return streakFrom(today, (d) => !!mixDays[formatDay(d)] || !!fiveDays[formatDay(d)]?.done || ((d.m === today.m && d.y === today.y ? data : before)?.attempts.has(formatDay(d)) ?? false));
}

/** Today's Daily format and whether it is done: the Daily Five's last step. */
export function useTodaysDaily(): { format: 'challenge' | 'crowd' | 'rush'; done: boolean } {
  const today = useDaily((s) => s.today);
  const month = useDaily((s) => s.months[monthKey(monthOf(s.today))]);
  const guest = useIsGuest();
  const mixDays = useDailyMix((s) => s.days);
  const data = month?.status === 'ready' && !guest ? month.data : null;
  const key = formatDay(today);
  const published = data ? !!data.entries.get(key) || !!data.attempts.get(key) : null;
  const format = dailyFormat(today, published);
  return { format, done: format === 'challenge' ? !!data?.attempts.get(key) : !!mixDays[key] };
}

export const FIVE_STEPS = 5;

/** The Daily Five on Home: five dots, the streak, and one line of status. */
function FiveRow() {
  const today = useDaily((s) => s.today);
  const load = useInsights((s) => s.load);
  const day = useInsights((s) => s.five[formatDay(today)]);
  const rating = useInsights((s) => s.rating);
  const puzzles = useInsights((s) => s.puzzles);
  const daily = useTodaysDaily();
  const streak = useAnyDailyStreak();
  useEffect(() => {
    void load();
  }, [load]);
  const answered = day?.answers.length ?? 0;
  const steps = answered + (daily.done ? 1 : 0);
  const done = steps >= FIVE_STEPS;
  const title = done ? 'All five done' : answered === 0 ? 'Five quick steps · about 3 min' : `Step ${Math.min(answered + 1, FIVE_STEPS)} of ${FIVE_STEPS}`;
  const status = day?.done ? `${day.correct} of ${day.total} right · puzzle rating ${rating}` : puzzles > 0 ? `Puzzle rating ${rating}` : 'Fix a mistake, read a bot, find the best move';
  return (
    <Pressable
      onPress={() => router.push('/daily/five')}
      accessibilityRole="button"
      accessibilityLabel={`Daily Five. ${title}. ${steps} of ${FIVE_STEPS} steps done. ${status}.${streak > 1 ? ` ${streak}-day streak.` : ''}`}
      style={({ pressed }) => [styles.card, { gap: space.sm }, pressed && { opacity: 0.85 }]}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.md }}>
        <View style={styles.icon}>
          <Sparkles size={18} color={colors.insight} strokeWidth={2.2} />
        </View>
        <View style={{ flex: 1 }}>
          <AppText variant="overline" color={colors.insight}>
            Daily Five{streak > 1 ? ` · ${streak}-day streak` : ''}
          </AppText>
          <AppText variant="bodyStrong" numberOfLines={2}>
            {title}
          </AppText>
        </View>
        {done ? <CircleCheck size={20} color={colors.success} strokeWidth={2.4} /> : <ArrowRight size={18} color={colors.textMuted} />}
      </View>
      <View style={{ flexDirection: 'row', gap: 6 }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        {Array.from({ length: FIVE_STEPS }, (_, k) => {
          const lit = k < answered || (k === FIVE_STEPS - 1 && daily.done);
          return <View key={k} style={[styles.dot, lit && { backgroundColor: done ? colors.success : colors.insight }]} />;
        })}
      </View>
      <AppText variant="caption" color={day?.done ? colors.success : colors.textMuted}>
        {status}
      </AppText>
    </Pressable>
  );
}

const MIX_ICON: Record<'crowd' | 'rush', LucideIcon> = { crowd: Users, rush: Zap };

/** A Crowd or Read Rush day. Works for guests and offline: Rush is generated on the device. */
function MixRow({ format }: { format: 'crowd' | 'rush' }) {
  const today = useDaily((s) => s.today);
  const done = useDailyMix((s) => s.days[formatDay(today)]);
  const Icon = MIX_ICON[format];
  const title = format === 'crowd' ? crowdQuestionFor(today).title : 'Read the bots, beat the clock';
  const status = done ? (done.format === 'rush' ? `Done · ${done.score} right` : 'Answered · results tomorrow') : format === 'crowd' ? 'Answer once · results tomorrow' : 'Start today’s run';
  return (
    <Pressable
      onPress={() => router.push(format === 'crowd' ? '/daily/crowd' : '/daily/rush')}
      accessibilityRole="button"
      accessibilityLabel={`Today's Daily: ${FORMAT_NAME[format]}. ${title}. ${status}.`}
      style={({ pressed }) => [styles.card, { gap: space.sm }, pressed && { opacity: 0.85 }]}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.md }}>
        <View style={styles.icon}>
          <Icon size={18} color={colors.insight} strokeWidth={2.2} />
        </View>
        <View style={{ flex: 1 }}>
          <AppText variant="overline" color={colors.insight}>
            {FORMAT_NAME[format]}
          </AppText>
          <AppText variant="bodyStrong" numberOfLines={2}>
            {title}
          </AppText>
        </View>
        {done ? <CircleCheck size={20} color={colors.success} strokeWidth={2.4} /> : <ArrowRight size={18} color={colors.textMuted} />}
      </View>
      {!done ? (
        <AppText variant="small" color={colors.textBody} numberOfLines={2}>
          {FORMAT_LINE[format]}
        </AppText>
      ) : null}
      <AppText variant="caption" color={done ? colors.success : colors.insight}>
        {status}
      </AppText>
    </Pressable>
  );
}

/** A published Daily Challenge day (the original row). */
function ChallengeRow() {
  const today = useDaily((s) => s.today);
  const month = useDaily((s) => s.months[monthKey(monthOf(s.today))]);
  const guest = useIsGuest();

  const data = month?.status === 'ready' && !guest ? month.data : null;
  const attempt = data?.attempts.get(formatDay(today)) ?? null;
  const entry = data?.entries.get(formatDay(today));
  const challenge = entry?.ok ? entry.challenge : null;
  const answered = !!attempt;
  const open = !answered && !!challenge;
  const status = guest ? 'One decision a day · sign in to take part' : !data ? 'One decision a day' : answered ? 'Completed today' : open ? 'Start today’s challenge' : 'No challenge today · past ones stay open';
  const scored = attempt && attempt.score !== null && attempt.score !== undefined;

  return (
    <View style={styles.card}>
      <Pressable
        onPress={() => router.push('/daily')}
        accessibilityRole="button"
        accessibilityLabel={`Daily challenge. ${challenge ? `${challenge.title}. ` : ''}${status}.${scored ? ` Your score ${attempt!.score}.` : ''}`}
        style={({ pressed }) => [{ gap: space.sm }, pressed && { opacity: 0.85 }]}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.md }}>
          <View style={styles.icon}>
            <CalendarDays size={18} color={colors.insight} strokeWidth={2.2} />
          </View>
          <View style={{ flex: 1 }}>
            <AppText variant="overline" color={colors.insight}>
              Daily challenge
            </AppText>
            <AppText variant="bodyStrong" numberOfLines={2}>
              {challenge?.title ?? attempt?.result.title ?? 'One short strategic decision'}
            </AppText>
          </View>
          {answered ? <CircleCheck size={20} color={colors.success} strokeWidth={2.4} /> : <ArrowRight size={18} color={colors.textMuted} />}
        </View>
        {challenge && !answered ? (
          <AppText variant="small" color={colors.textBody} numberOfLines={2}>
            {challenge.intro}
          </AppText>
        ) : null}
        <View style={{ flexDirection: 'row', gap: space.xs, flexWrap: 'wrap' }}>
          {challenge ? <Badge label={DIFFICULTY_NAME[challenge.difficulty]} /> : null}
          {challenge ? <Badge label={`~${challenge.minutes ?? 2} min`} /> : null}
          {scored ? <Badge label={`Score ${attempt!.score}/100`} tone={attempt!.score === 100 ? 'success' : 'amber'} /> : answered ? <Badge label="Taken part" tone="success" /> : null}
          <AppText variant="caption" color={open ? colors.insight : answered ? colors.success : colors.textMuted} style={{ alignSelf: 'center' }}>
            {status}
          </AppText>
        </View>
      </Pressable>
      {data ? (
        <View style={{ flexDirection: 'row', gap: space.sm }}>
          {answered ? <Button label="Explanation" variant="secondary" compact onPress={() => router.push({ pathname: '/daily/play', params: { date: formatDay(today) } })} style={{ flex: 1 }} /> : null}
          <Button label="Leaderboard" variant={answered ? 'secondary' : 'ghost'} compact onPress={() => router.push('/daily/leaderboard')} style={{ flex: 1 }} />
          <Button label="Past days" variant="ghost" compact onPress={() => router.push('/daily/history')} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  note: { flexDirection: 'row', alignItems: 'center', gap: space.sm, padding: space.md, borderRadius: radius.md, backgroundColor: colors.insightSoft },
  card: { gap: space.sm, padding: space.md, borderRadius: radius.lg, borderWidth: 1, borderColor: 'rgba(253,186,116,0.35)', backgroundColor: colors.surface },
  icon: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.insightSoft, alignItems: 'center', justifyContent: 'center' },
  dot: { flex: 1, height: 6, borderRadius: 3, backgroundColor: colors.bgRaised },
});
