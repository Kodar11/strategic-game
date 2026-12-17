import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FlipInYRight } from 'react-native-reanimated';

import { ChoiceTile } from '@/src/components/game/MatchChrome';
import { MatchLog } from '@/src/components/game/MatchLog';
import { useRevealStep } from '@/src/components/game/Reveal';
import { BigStamp, Bob, CoinBurst } from '@/src/components/game/stage/fx';
import { AppText } from '@/src/components/ui/AppText';
import { Coins, Handshake, Swords } from '@/src/components/ui/icons';
import { SPLIT_MOVES, SPLIT_PAYOFFS as P, type SplitMove, type SplitRound, splitPayoffs } from '@/src/games/split-steal';
import { haptic, useMotionReduced } from '@/src/utils/feedback';
import { playCue } from '@/src/utils/sfx';
import { colors, radius, space } from '@/src/theme/tokens';
import type { MatchView } from '../useMatch';
import { MiniMatrix } from './common';
import { RoundTrack, trackDescription } from './parts';

const LABEL: Record<SplitMove, string> = { split: 'Split', steal: 'Steal' };

function tone(m: SplitMove) {
  return m === 'split' ? { fg: colors.primaryText, bg: colors.primarySoft, solid: colors.primary } : { fg: colors.rivalText, bg: colors.rivalSoft, solid: colors.rival };
}

function icon(m: SplitMove, size = 28) {
  const t = tone(m);
  return m === 'split' ? <Handshake size={size} color={t.fg} strokeWidth={2} /> : <Swords size={size} color={t.fg} strokeWidth={2} />;
}

function verdict(r: SplitRound): string {
  if (r.p === 'split' && r.b === 'split') return `Both split: ${P.bothSplit} coins each.`;
  if (r.p === 'steal' && r.b === 'split') return `You stole while your opponent split: ${P.temptation} for you, ${P.sucker} for them.`;
  if (r.p === 'split' && r.b === 'steal') return `They stole while you split: ${P.sucker} for you, ${P.temptation} for them.`;
  return `Both stole: ${P.bothSteal} coin each.`;
}

function stamp(r: SplitRound): { text: string; color: string } {
  if (r.p === 'split' && r.b === 'split') return { text: 'BOTH SPLIT', color: colors.success };
  if (r.p === 'steal' && r.b === 'split') return { text: 'YOU STOLE', color: colors.primaryText };
  if (r.p === 'split' && r.b === 'steal') return { text: 'THEY STOLE', color: colors.rivalText };
  return { text: 'BOTH STOLE', color: colors.insight };
}

/**
 * The opponent's card across the table, yours in front of you and the coins in the middle. Your choice goes down face
 * down, both cards flip together after a beat, and the coins fly to whoever earned them.
 */
export function SplitStealBoard({ view }: { view: MatchView }) {
  const rounds = view.rounds as SplitRound[];
  const last = rounds[rounds.length - 1];
  const marks = Array.from({ length: view.totalRounds }, (_, i) => (rounds[i] ? (rounds[i].ps > rounds[i].bs ? 'win' : rounds[i].ps < rounds[i].bs ? 'loss' : 'draw') : 'pending') as 'win' | 'loss' | 'draw' | 'pending');
  const joint = rounds.filter((r) => r.p === 'split' && r.b === 'split').length;
  const open = useRevealStep(rounds.length, 1, 420) > 0;
  const pot = rounds.reduce((s, r) => s + r.ps + r.bs, 0);

  useEffect(() => {
    if (!open || !last) return;
    playCue('reveal');
    haptic.thud();
  }, [open, last]);

  return (
    <View style={styles.root}>
      <RoundTrack marks={marks} describe={trackDescription(marks)} />

      <View style={styles.arena}>
        <Card side="them" move={last?.b ?? null} open={open && !!last} points={last?.bs} revealKey={rounds.length} waiting={!view.done} />

        <View style={styles.middle}>
          <View style={styles.pot} accessible accessibilityLabel={`${pot} coins paid out so far.`}>
            <Coins size={18} color={colors.insight} />
            <AppText variant="bodyStrong" color={colors.insight} tabular>
              {pot}
            </AppText>
          </View>
          {last && open ? (
            <>
              <BigStamp revealKey={rounds.length} text={stamp(last).text} color={stamp(last).color} />
              <AppText variant="caption" color={colors.textMuted} accessibilityLiveRegion="polite" accessibilityLabel={verdict(last)}>
                {`+${last.ps} you · +${last.bs} them`}
              </AppText>
              <CoinBurst trigger={rounds.length} count={last.ps + last.bs} to={last.ps && last.bs ? 'both' : last.ps ? 'down' : 'up'} />
            </>
          ) : null}
        </View>

        <Card side="you" move={last?.p ?? null} open={open && !!last} points={last?.ps} revealKey={rounds.length} />
      </View>

      {!view.done ? (
        <View style={{ flexDirection: 'row', gap: space.sm }}>
          {SPLIT_MOVES.map((m) => (
            <ChoiceTile key={m} label={LABEL[m]} hint={m === 'split' ? `+${P.bothSplit} or +${P.sucker}` : `+${P.temptation} or +${P.bothSteal}`} a11y={`${LABEL[m]}. ${m === 'split' ? `${P.bothSplit} each if they split too, ${P.sucker} if they steal` : `${P.temptation} if they split, ${P.bothSteal} if they steal too`}`} icon={icon(m, 28)} tint={tone(m).solid} bg={tone(m).bg} disabled={view.busy} onPress={() => view.play(m)} />
          ))}
        </View>
      ) : null}

      <MatchLog title="Payoffs and history" summary={rounds.length ? `Both split ${joint} of ${rounds.length}` : 'What each pair of choices pays'}>
        <MiniMatrix moves={SPLIT_MOVES} labels={LABEL} payoff={splitPayoffs} played={last ? { p: last.p, b: last.b } : undefined} />
        {rounds.length ? (
          <View style={{ gap: space.xs }} accessible accessibilityLabel={`History: ${rounds.map((r, i) => `round ${i + 1}, you ${r.p}, opponent ${r.b}`).join('; ')}.`}>
            <AppText variant="caption" color={colors.textMuted}>
              You over opponent · splitting every round would have paid {rounds.length * P.bothSplit} each
            </AppText>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
              {rounds.map((r, i) => (
                <View key={i} style={{ alignItems: 'center', gap: 2, padding: 4, borderRadius: radius.sm, backgroundColor: colors.surface }}>
                  {icon(r.p, 14)}
                  {icon(r.b, 14)}
                </View>
              ))}
            </View>
          </View>
        ) : null}
      </MatchLog>
    </View>
  );
}

/** A playing card on the table: face down (floating while its owner decides), or face up after the flip. */
function Card({ side, move, open, points, revealKey, waiting }: { side: 'you' | 'them'; move: SplitMove | null; open: boolean; points?: number; revealKey: number; waiting?: boolean }) {
  const reduced = useMotionReduced();
  const who = side === 'you' ? 'You' : 'Them';
  const ring = side === 'you' ? colors.primary : colors.rival;
  if (!open || !move) {
    return (
      <Bob paused={!waiting} amount={3}>
        <View style={[styles.card, styles.back, { borderColor: ring }]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          <View style={[styles.backInner, { borderColor: `${ring}66` }]}>
            <AppText variant="title" color={`${ring}AA`}>
              ?
            </AppText>
          </View>
          <AppText variant="caption" color={colors.textMuted}>
            {who}
          </AppText>
        </View>
      </Bob>
    );
  }
  const t = tone(move);
  return (
    <Animated.View key={`${revealKey}-${side}`} entering={reduced ? undefined : FlipInYRight.duration(320)} style={[styles.card, { borderColor: t.solid, backgroundColor: t.bg }]} accessible accessibilityLabel={`${who}: ${LABEL[move]}`}>
      {icon(move, 34)}
      <AppText variant="bodyStrong" color={t.fg}>
        {LABEL[move]}
        {points !== undefined ? <AppText variant="small" color={colors.textBody}>{`  +${points}`}</AppText> : null}
      </AppText>
      <AppText variant="caption" color={colors.textMuted}>
        {who}
      </AppText>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: { flexGrow: 1, justifyContent: 'space-between', gap: space.md },
  arena: { flexGrow: 1, justifyContent: 'space-between', alignItems: 'center', gap: space.sm, paddingVertical: space.sm, minHeight: 260 },
  middle: { minHeight: 86, alignItems: 'center', justifyContent: 'center', gap: 6, alignSelf: 'stretch' },
  pot: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: space.md, paddingVertical: 4, borderRadius: radius.pill, backgroundColor: colors.insightSoft, borderWidth: 1, borderColor: 'rgba(253,186,116,0.35)' },
  card: { width: 132, height: 104, borderRadius: radius.lg, borderWidth: 2, alignItems: 'center', justifyContent: 'center', gap: 2, backgroundColor: colors.surface },
  back: { backgroundColor: colors.surfaceHigh },
  backInner: { width: 96, height: 56, borderRadius: radius.md, borderWidth: 1.5, borderStyle: 'dashed', alignItems: 'center', justifyContent: 'center' },
});
