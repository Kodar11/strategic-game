import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { AppText } from '@/src/components/ui/AppText';
import { Button, IconButton } from '@/src/components/ui/Button';
import { Play, Plus, Trophy, X } from '@/src/components/ui/icons';
import { DailyFrame } from '@/src/features/daily-mix/ui';
import { GuideOfferCard } from '@/src/features/guide/GuideOffer';
import { isGuideId } from '@/src/guide/ids';
import { PARTY_BOARDS } from '@/src/features/party/registry';
import { useParty } from '@/src/features/party/store';
import { KIND_NAME, MAX_PLAYERS, PARTY_IDS, PARTY_INFO, type PartyGameId, fits } from '@/src/party/catalog';
import { MAX_NAME, cleanNames } from '@/src/party/party';
import { MAX_FONT_SCALE, colors, radius, space } from '@/src/theme/tokens';

/** Party mode: type the names of everyone at the table, pick a game, pass the phone around. */
export default function PartySetupScreen() {
  const saved = useParty((s) => s.players);
  const wins = useParty((s) => s.wins);
  const [names, setNames] = useState<string[]>(() => (saved.length ? saved : ['', '', '', '']));
  const [game, setGame] = useState<PartyGameId>('liars-dice');
  const players = cleanNames(names);
  const [lo, hi] = PARTY_INFO[game].players;
  const ready = fits(game, players.length);
  const tonight = Object.entries(wins).sort((a, b) => b[1] - a[1]);

  const edit = (i: number, v: string) => setNames((ns) => ns.map((n, k) => (k === i ? v : n)));
  const remove = (i: number) => setNames((ns) => ns.filter((_, k) => k !== i));
  const start = () => {
    useParty.getState().setPlayers(players);
    router.push({ pathname: '/party/play', params: { game } });
  };
  const needs = lo === hi ? `exactly ${lo}` : players.length < lo ? `at least ${lo}` : `at most ${hi}`;

  return (
    <DailyFrame title="Party mode" overline="One phone · pass it around">
      <AppText variant="small" color={colors.textBody}>
        Play with friends in the same room. Everyone takes the phone in turn to make their secret choice; the phone shows only what the whole table should see.
      </AppText>

      {tonight.length ? (
        <View style={styles.tonight}>
          <Trophy size={16} color={colors.insight} />
          <AppText variant="small" color={colors.textBody} style={{ flex: 1 }}>
            Tonight: {tonight.map(([n, w]) => `${n} ${w}`).join(' · ')}
          </AppText>
        </View>
      ) : null}

      <View style={{ gap: space.sm }}>
        <AppText variant="overline" color={colors.textMuted} accessibilityRole="header">
          Who’s playing?
        </AppText>
        {names.map((n, i) => (
          <View key={i} style={styles.nameRow}>
            <TextInput
              maxFontSizeMultiplier={MAX_FONT_SCALE}
              value={n}
              onChangeText={(v) => edit(i, v)}
              placeholder={`Player ${i + 1}`}
              placeholderTextColor={colors.textFaint}
              maxLength={MAX_NAME}
              autoCapitalize="words"
              autoCorrect={false}
              autoComplete="off"
              returnKeyType="next"
              accessibilityLabel={`Player ${i + 1} name`}
              style={styles.input}
            />
            {names.length > 2 ? <IconButton icon={X} label={`Remove player ${i + 1}`} onPress={() => remove(i)} /> : null}
          </View>
        ))}
        {names.length < MAX_PLAYERS ? <Button label="Add a player" variant="ghost" compact icon={Plus} iconPosition="left" onPress={() => setNames((ns) => [...ns, ''])} style={{ alignSelf: 'flex-start' }} /> : null}
      </View>

      <View style={{ gap: space.sm }}>
        <AppText variant="overline" color={colors.textMuted} accessibilityRole="header">
          Choose a game · {PARTY_IDS.filter((g) => fits(g, players.length)).length} fit {players.length} players
        </AppText>
        {PARTY_IDS.map((g) => {
          const Icon = PARTY_BOARDS[g].icon;
          const info = PARTY_INFO[g];
          const on = g === game;
          const ok = fits(g, players.length);
          const range = info.players[0] === info.players[1] ? `${info.players[0]} players` : `${info.players[0]}–${info.players[1]} players`;
          return (
            <Pressable key={g} onPress={() => setGame(g)} accessibilityRole="radio" accessibilityState={{ checked: on }} accessibilityLabel={`${info.title}. ${info.line} ${range}, ${info.minutes}.${ok ? '' : ' Doesn’t fit this many players.'}`} style={({ pressed }) => [styles.game, on && styles.gameOn, !ok && !on && { opacity: 0.5 }, pressed && { opacity: 0.85 }]}>
              <View style={styles.gameHead}>
                <View style={[styles.icon, on && { backgroundColor: colors.primarySoft }]}>
                  <Icon size={20} color={on ? colors.primaryText : colors.textMuted} />
                </View>
                <View style={{ flex: 1 }}>
                  <AppText variant="bodyStrong">{info.title}</AppText>
                  <AppText variant="caption" color={colors.textMuted}>
                    {info.line}
                  </AppText>
                  <AppText variant="caption" color={ok ? colors.textFaint : colors.rivalText}>
                    {KIND_NAME[info.kind]} · {range} · {info.minutes}
                  </AppText>
                </View>
              </View>
              {on ? (
                <View style={styles.howTo}>
                  <AppText variant="overline" color={colors.insight}>
                    How to play
                  </AppText>
                  {info.howTo.map((line, i) => (
                    <View key={i} style={styles.howLine}>
                      <AppText variant="small" color={colors.insight} tabular>
                        {i + 1}
                      </AppText>
                      <AppText variant="small" color={colors.textBody} style={{ flex: 1 }}>
                        {line}
                      </AppText>
                    </View>
                  ))}
                </View>
              ) : null}
            </Pressable>
          );
        })}
      </View>

      {/* Party games that share a solo game's rules offer its guided match the first time. */}
      <GuideOfferCard id={isGuideId(game) ? game : null} />

      <Button label={ready ? `Start ${PARTY_INFO[game].title}` : `${PARTY_INFO[game].title} needs ${needs} players`} icon={Play} disabled={!ready} onPress={start} />
    </DailyFrame>
  );
}

const styles = StyleSheet.create({
  tonight: { flexDirection: 'row', alignItems: 'center', gap: space.sm, padding: space.md, borderRadius: radius.lg, backgroundColor: colors.insightSoft },
  game: { gap: space.sm, padding: space.md, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
  gameOn: { borderColor: colors.primary, backgroundColor: colors.surfaceHigh },
  gameHead: { flexDirection: 'row', gap: space.md, alignItems: 'center' },
  icon: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.bgRaised, alignItems: 'center', justifyContent: 'center' },
  howTo: { gap: 6, paddingTop: space.sm, borderTopWidth: 1, borderTopColor: colors.border },
  howLine: { flexDirection: 'row', gap: space.sm },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  input: { flex: 1, minHeight: 48, paddingHorizontal: space.md, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.bgRaised, color: colors.text, fontSize: 16 },
});
