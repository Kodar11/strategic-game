import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import { AppText } from '@/src/components/ui/AppText';
import { BookOpen, ChevronDown, Compass } from '@/src/components/ui/icons';
import { getLesson } from '@/src/content/lessons';
import { hasCatalog } from '@/src/content/catalog';
import { track } from '@/src/observability';
import type { ReflectionGame } from '@/src/reflections/registry';
import type { Reflection } from '@/src/reflections/types';
import { useMotionReduced } from '@/src/utils/feedback';
import { colors, radius, space } from '@/src/theme/tokens';
import { InsightCard, useMatchInsight } from '@/src/features/insights/MatchInsight';
import { useReflection } from './useReflection';

/** What the card shows. Only copy and a lesson id reach the UI — never the evidence or anything about the opponent. */
export type ReflectionView = Pick<Reflection, 'id' | 'thought' | 'idea' | 'perspective' | 'question' | 'lesson'>;

/** The published lesson to link to, or null when the id isn't in the loaded catalog. */
export function linkedLesson(id: Reflection['lesson']) {
  if (!id || !hasCatalog()) return null;
  return getLesson(id) ?? null;
}

/**
 * What a finished match leaves the player with. `record`: the rounds (classic games) or the final engine state (arena
 * games). Render it only with the result, after any personality reveal.
 * With `won` known, the match's insight comes first (src/features/insights): a mistake to fix or an insight proven.
 * When the match showed none, or `won` is unknown, it is the reflection card as before. `rehearsal`: a replay from a
 * moment, whose insight is shown but not recorded.
 */
export function MatchReflection({ game, record, won, rehearsal = false }: { game: ReflectionGame; record: unknown; won?: boolean; rehearsal?: boolean }) {
  if (won === undefined) return <PlainReflection game={game} record={record} />;
  return <WithInsight game={game} record={record} won={won} rehearsal={rehearsal} />;
}

function WithInsight({ game, record, won, rehearsal }: { game: ReflectionGame; record: unknown; won: boolean; rehearsal: boolean }) {
  const view = useMatchInsight(game, record, won, !rehearsal);
  if (view === 'loading') return null;
  if (view) return <InsightCard view={view} />;
  return <PlainReflection game={game} record={record} />;
}

function PlainReflection({ game, record }: { game: ReflectionGame; record: unknown }) {
  const r = useReflection(game, record);
  return <ReflectionCard game={game} reflection={{ id: r.id, thought: r.thought, idea: r.idea, perspective: r.perspective, question: r.question, lesson: r.lesson }} />;
}

/**
 * "A thought to take with you": one short observation from the match, and — only when the player asks — the idea
 * behind it, another way to see it, a question to try, and (when one teaches it) a lesson. Collapsed by default.
 */
export function ReflectionCard({ reflection, game }: { reflection: ReflectionView; game?: string }) {
  const [open, setOpen] = useState(false);
  const reduced = useMotionReduced();
  const lesson = linkedLesson(reflection.lesson);

  return (
    <View style={{ gap: space.sm, padding: space.lg, borderRadius: radius.lg, backgroundColor: colors.surface, borderWidth: 1, borderColor: 'rgba(34,211,238,0.28)' }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm }}>
        <Compass size={18} color={colors.accent} strokeWidth={2.2} />
        <AppText variant="overline" color={colors.accent} accessibilityRole="header" style={{ flex: 1 }}>
          A thought to take with you
        </AppText>
      </View>
      <AppText variant="body" color={colors.text}>
        {reflection.thought}
      </AppText>
      <Pressable
        onPress={() => setOpen((o) => !o)}
        accessibilityRole="button"
        aria-expanded={open}
        accessibilityLabel={open ? 'Hide this idea' : 'Explore this idea'}
        hitSlop={8}
        style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', minHeight: 44, opacity: pressed ? 0.7 : 1 })}>
        <AppText variant="small" weight="semibold" color={colors.accent}>
          {open ? 'Hide this idea' : 'Explore this idea'}
        </AppText>
        <ChevronDown size={16} color={colors.accent} style={{ transform: [{ rotate: open ? '180deg' : '0deg' }] }} />
      </Pressable>
      {open ? (
        <Animated.View entering={reduced ? undefined : FadeIn.duration(200)} style={{ gap: space.md, paddingTop: space.sm, borderTopWidth: 1, borderTopColor: colors.border }}>
          <Part label="The idea" text={reflection.idea} />
          <Part label="Another way to see it" text={reflection.perspective} />
          <Part label="A question to try" text={reflection.question} />
          {lesson ? (
            <Pressable
              onPress={() => {
                // The game → lesson loop: how often a match sends someone to the idea behind it.
                if (game) track('reflection_link_opened', { game_id: game, lesson_id: lesson.id });
                router.push({ pathname: '/lesson/[lessonId]', params: { lessonId: lesson.id } });
              }}
              accessibilityRole="link"
              accessibilityLabel={`Explore this concept in a lesson: ${lesson.title}`}
              style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: space.sm, minHeight: 44, paddingHorizontal: space.md, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, backgroundColor: pressed ? colors.surfaceHigh : colors.bgRaised })}>
              <BookOpen size={16} color={colors.primaryText} />
              <View style={{ flex: 1, paddingVertical: space.xs }}>
                <AppText variant="caption" color={colors.textMuted}>
                  Explore this concept in a lesson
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

function Part({ label, text }: { label: string; text: string }) {
  return (
    <View style={{ gap: 2 }}>
      <AppText variant="caption" color={colors.textMuted}>
        {label}
      </AppText>
      <AppText variant="small" color={colors.textBody}>
        {text}
      </AppText>
    </View>
  );
}
