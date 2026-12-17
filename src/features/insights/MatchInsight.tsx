import { router } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import { AppText } from '@/src/components/ui/AppText';
import { BookOpen, ChevronDown, Lightbulb } from '@/src/components/ui/icons';
import { getLesson } from '@/src/content/lessons';
import { hasCatalog } from '@/src/content/catalog';
import { formatDay, productToday } from '@/src/features/daily/dates';
import { type InsightHit, detectInsights, headlineHit, momentLine } from '@/src/insights/detect';
import { MASTERED_DAYS, seenIds, stateOf, statesOf } from '@/src/insights/state';
import type { InsightGame } from '@/src/insights/types';
import { track } from '@/src/observability';
import { useMotionReduced } from '@/src/utils/feedback';
import { colors, radius, space } from '@/src/theme/tokens';
import { useInsights } from './store';

/** A stable key per finished-match record object, so a re-render or remount records it once. */
const keys = new WeakMap<object, string>();
let counter = 0;
function matchKey(record: unknown): string {
  if (!record || typeof record !== 'object') return `m${++counter}`;
  let k = keys.get(record);
  if (!k) keys.set(record, (k = `m${Date.now()}-${++counter}`));
  return k;
}

/** The Daily calendar day (the same clock as Daily and the Daily Five). */
const today = () => formatDay(productToday());

export interface MatchInsightView {
  hit: InsightHit;
  first: boolean;
  moment: string | null;
  /** Distinct days proven, after this match (for "used" hits). */
  provenDays: number;
  /** A replay from a moment: shown, not recorded. */
  rehearsal: boolean;
}

/**
 * The insight a finished match shows, worked out once the insight log has loaded, and recorded once. Null while
 * loading, or when the match showed none (the reflection card is shown instead). `record: false` (a replay from a
 * moment): shown, never recorded.
 */
export function useMatchInsight(game: InsightGame, matchRecord: unknown, won: boolean, record = true): MatchInsightView | null | 'loading' {
  const loaded = useInsights((s) => s.loaded);
  const [now] = useState(() => Date.now());
  useEffect(() => {
    void useInsights.getState().load();
  }, []);
  // Worked out once, from the log as it was before this match (later changes to the log never move it).
  const found = useMemo(() => {
    if (!loaded) return null;
    const log = useInsights.getState().log;
    const seen = seenIds(log);
    const open = new Set([...statesOf(log, now)].filter(([, st]) => st.status === 'spotted' || st.rusty).map(([id]) => id));
    const hits = detectInsights(game, matchRecord, won, open);
    const head = headlineHit(hits, seen);
    if (!head) return { hits, view: null };
    const own = [...log.filter((e) => e.insight === head.insight.id), ...hits.filter((h) => h === head).map((h) => ({ insight: h.insight.id, kind: h.kind, at: now, source: 'match' as const }))];
    return { hits, view: { hit: head, first: !seen.has(head.insight.id), moment: momentLine(head), provenDays: stateOf(record ? own : own.filter((e) => e.at !== now), now).provenDays, rehearsal: !record } };
  }, [loaded, now, game, matchRecord, won, record]);
  const shown = useRef(false);
  useEffect(() => {
    if (!found || shown.current) return;
    shown.current = true;
    if (record) useInsights.getState().recordMatch(matchKey(matchRecord), game, found.hits, found.view?.hit.insight.id ?? null, today());
    if (found.view) track('turning_point_shown', { insight_id: found.view.hit.insight.id, game_id: game, kind: found.view.hit.kind, first: found.view.first });
  }, [found, record, matchRecord, game]);
  return found ? found.view : 'loading';
}

/**
 * After a match: one insight, in a few lines. A mistake ("New insight" / "Insight to fix") shows what happened, the
 * idea, and when it comes back; a proof shows progress towards mastering it. "Why it works" folds out the reason and,
 * when one teaches it, a lesson. Play again is the result screen’s own button: no second one here.
 */
export function InsightCard({ view }: { view: MatchInsightView }) {
  const [open, setOpen] = useState(false);
  const reduced = useMotionReduced();
  const { hit, first, moment, provenDays, rehearsal } = view;
  const missed = hit.kind === 'missed';
  const tone = missed ? colors.insight : colors.success;
  const label = missed ? (first ? 'New insight' : 'Insight to fix') : provenDays >= MASTERED_DAYS ? 'Insight mastered' : 'Insight proven';
  const status = rehearsal
    ? 'Practice replay · not recorded.'
    : missed
    ? 'It comes back in your Daily Five tomorrow.'
    : provenDays >= MASTERED_DAYS
      ? 'Proven on 3 different days.'
      : `Use it on ${MASTERED_DAYS - provenDays} more ${MASTERED_DAYS - provenDays === 1 ? 'day' : 'days'} to master it.`;
  const lesson = hit.insight.lesson && hasCatalog() ? (getLesson(hit.insight.lesson) ?? null) : null;

  return (
    <View style={{ gap: space.sm, padding: space.lg, borderRadius: radius.lg, backgroundColor: colors.surface, borderWidth: 1, borderColor: missed ? 'rgba(253,186,116,0.4)' : 'rgba(74,222,128,0.4)' }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm }}>
        <Lightbulb size={18} color={tone} strokeWidth={2.2} />
        <AppText variant="overline" color={tone} accessibilityRole="header" style={{ flex: 1 }}>
          {label}
        </AppText>
      </View>
      <AppText variant="heading">{hit.insight.title}</AppText>
      {missed && moment ? (
        <AppText variant="small" color={colors.textMuted}>
          {moment}
        </AppText>
      ) : null}
      <AppText variant="body" color={colors.text}>
        {hit.insight.line}
      </AppText>
      <AppText variant="caption" color={tone}>
        {status}
      </AppText>
      <Pressable
        onPress={() => setOpen((o) => !o)}
        accessibilityRole="button"
        aria-expanded={open}
        accessibilityLabel={open ? 'Hide why it works' : 'Why it works'}
        hitSlop={8}
        style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', minHeight: 44, opacity: pressed ? 0.7 : 1 })}>
        <AppText variant="small" weight="semibold" color={colors.accent}>
          Why it works
        </AppText>
        <ChevronDown size={16} color={colors.accent} style={{ transform: [{ rotate: open ? '180deg' : '0deg' }] }} />
      </Pressable>
      {open ? (
        <Animated.View entering={reduced ? undefined : FadeIn.duration(200)} style={{ gap: space.md, paddingTop: space.sm, borderTopWidth: 1, borderTopColor: colors.border }}>
          <AppText variant="small" color={colors.textBody}>
            {hit.insight.why}
          </AppText>
          {lesson ? (
            <Pressable
              onPress={() => {
                track('reflection_link_opened', { game_id: hit.insight.game, lesson_id: lesson.id });
                router.push({ pathname: '/lesson/[lessonId]', params: { lessonId: lesson.id } });
              }}
              accessibilityRole="link"
              accessibilityLabel={`Optional lesson: ${lesson.title}`}
              style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: space.sm, minHeight: 44, paddingHorizontal: space.md, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, backgroundColor: pressed ? colors.surfaceHigh : colors.bgRaised })}>
              <BookOpen size={16} color={colors.primaryText} />
              <View style={{ flex: 1, paddingVertical: space.xs }}>
                <AppText variant="caption" color={colors.textMuted}>
                  Optional lesson
                </AppText>
                <AppText variant="small" weight="semibold" color={colors.primaryText}>
                  {lesson.title}
                </AppText>
              </View>
            </Pressable>
          ) : null}
        </Animated.View>
      ) : null}
    </View>
  );
}
