import { router } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { AppText } from '@/src/components/ui/AppText';
import { Button } from '@/src/components/ui/Button';
import { BookOpen, Crown, RotateCcw, Trophy, Users } from '@/src/components/ui/icons';
import { track } from '@/src/observability';
import { PARTY_INFO, type PartyGameId } from '@/src/party/catalog';
import type { Seat } from '@/src/party/contract';
import { PARTY_RULES } from '@/src/party/rules';
import { haptic } from '@/src/utils/feedback';
import { colors, radius, space } from '@/src/theme/tokens';
import { Avatar } from './kit';
import { useParty } from './store';

/**
 * The end of a party game: who won and why, the full standings, a "how you played" card for everyone, tonight's wins,
 * and the way back in — play again (the next player starts), change the game, or read the idea behind it.
 */
export function PartyResults({ game, state, players, seed, first, startedAt }: { game: PartyGameId; state: unknown; players: string[]; seed: number; first: Seat; startedAt: number }) {
  const rules = PARTY_RULES[game];
  const info = PARTY_INFO[game];
  const r = rules.result(state);
  const wins = useParty((s) => s.wins);
  const recordWin = useParty((s) => s.recordWin);
  const key = `${game}:${seed}`;

  useEffect(() => {
    haptic.success();
    recordWin(key, r.winners.map((w) => players[w]));
    track('party_game_finished', { game_id: game, players: players.length, duration_s: Math.round((Date.now() - startedAt) / 1000) });
    // Count each finished game once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  // Places: best first, ties share a place.
  const rows = [...r.rows].sort((a, b) => b.score - a.score);
  const place = (score: number) => rows.findIndex((x) => x.score === score) + 1;
  const tonight = players.map((name) => ({ name, wins: wins[name] ?? 0 })).filter((x) => x.wins > 0).sort((a, b) => b.wins - a.wins);

  return (
    <View style={{ gap: space.lg }}>
      <Animated.View entering={FadeInDown.duration(320)} style={styles.hero}>
        <View style={styles.trophy}>
          <Trophy size={30} color={colors.insight} />
        </View>
        <AppText variant="overline" color={colors.insight} align="center">
          {info.title} · final
        </AppText>
        <AppText variant="title" align="center" accessibilityRole="header">
          {r.headline}
        </AppText>
        <AppText variant="small" color={colors.textBody} align="center">
          {r.detail}
        </AppText>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(120).duration(320)} style={styles.card}>
        <AppText variant="overline" color={colors.textMuted}>
          Standings
        </AppText>
        {rows.map((row) => {
          const won = r.winners.includes(row.seat);
          return (
            <View key={row.seat} style={[styles.standing, won && styles.winner]} accessible accessibilityLabel={`${place(row.score)}. ${players[row.seat]}, ${row.note ?? `${row.score} ${r.unit}`}${won ? ', winner' : ''}`}>
              <AppText variant="bodyStrong" color={won ? colors.insight : colors.textMuted} style={{ width: 22 }} tabular>
                {place(row.score)}
              </AppText>
              <Avatar name={players[row.seat]} seat={row.seat} size={30} />
              <AppText variant="bodyStrong" style={{ flex: 1 }}>
                {players[row.seat]}
              </AppText>
              {won ? <Crown size={16} color={colors.insight} /> : null}
              <AppText variant="small" weight="semibold" color={won ? colors.insight : colors.textBody} tabular>
                {row.note ?? `${row.score} ${r.unit}`}
              </AppText>
            </View>
          );
        })}
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(220).duration(320)} style={{ gap: space.sm }}>
        <AppText variant="overline" color={colors.textMuted}>
          How everyone played
        </AppText>
        {rows.map((row) => (
          <View key={row.seat} style={styles.recap}>
            <View style={styles.recapHead}>
              <Avatar name={players[row.seat]} seat={row.seat} size={24} />
              <AppText variant="bodyStrong">{players[row.seat]}</AppText>
            </View>
            {rules.recap(state, row.seat).map((line, i) => (
              <AppText key={i} variant="small" color={colors.textBody}>
                {line}
              </AppText>
            ))}
          </View>
        ))}
      </Animated.View>

      {tonight.length ? (
        <View style={styles.card}>
          <View style={styles.recapHead}>
            <Users size={16} color={colors.textMuted} />
            <AppText variant="overline" color={colors.textMuted}>
              Tonight’s wins
            </AppText>
          </View>
          <AppText variant="small" color={colors.textBody}>
            {tonight.map((t) => `${t.name} ${t.wins}`).join(' · ')}
          </AppText>
        </View>
      ) : null}

      <View style={{ gap: space.sm }}>
        <Button label="Play again" icon={RotateCcw} iconPosition="left" onPress={() => router.replace({ pathname: '/party/play', params: { game, first: String((first + 1) % players.length), again: String(Date.now()) } })} />
        <Button label="Change game or players" variant="secondary" onPress={() => (router.canGoBack() ? router.back() : router.replace('/party'))} />
        {info.lesson ? <Button label="The idea behind it" variant="ghost" icon={BookOpen} iconPosition="left" onPress={() => router.push({ pathname: '/lesson/[lessonId]', params: { lessonId: info.lesson! } })} /> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center', gap: space.sm, padding: space.xl, borderRadius: radius.xl, backgroundColor: colors.surface, borderWidth: 1, borderColor: 'rgba(253,186,116,0.35)' },
  trophy: { width: 60, height: 60, borderRadius: 30, backgroundColor: colors.insightSoft, alignItems: 'center', justifyContent: 'center' },
  card: { gap: space.xs, padding: space.lg, borderRadius: radius.xl, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  standing: { flexDirection: 'row', alignItems: 'center', gap: space.sm, paddingVertical: space.xs, paddingHorizontal: space.xs, borderRadius: radius.md },
  winner: { backgroundColor: colors.insightSoft },
  recap: { gap: 4, padding: space.md, borderRadius: radius.lg, backgroundColor: colors.bgRaised, borderWidth: 1, borderColor: colors.border },
  recapHead: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
});
