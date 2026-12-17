import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FlipInYRight, useAnimatedStyle, useSharedValue, withDelay, withSpring, withTiming } from 'react-native-reanimated';

import { ChoiceTile } from '@/src/components/game/MatchChrome';
import { MatchLog } from '@/src/components/game/MatchLog';
import { useRevealStep } from '@/src/components/game/Reveal';
import { BigStamp, Bob, CoinBurst } from '@/src/components/game/stage/fx';
import { AppText } from '@/src/components/ui/AppText';
import { Rabbit } from '@/src/components/ui/icons';
import { STAG_MOVES, type StagMove, type StagRound, stagPayoffs } from '@/src/games/stag-hunt';
import { haptic, useMotionReduced } from '@/src/utils/feedback';
import { playCue } from '@/src/utils/sfx';
import { colors, radius, space } from '@/src/theme/tokens';
import type { MatchView } from '../useMatch';
import { MiniMatrix } from './common';
import { Antlers } from './GameArt';
import { RoundTrack, trackDescription } from './parts';

const LABEL: Record<StagMove, string> = { stag: 'Stag', hare: 'Hare' };

function tone(m: StagMove) {
  return m === 'stag' ? { fg: colors.success, bg: colors.successSoft, solid: colors.success } : { fg: colors.textBody, bg: 'rgba(148,163,184,0.14)', solid: colors.borderStrong };
}

function icon(m: StagMove, size = 28) {
  return m === 'stag' ? <Antlers size={size} color={tone(m).fg} /> : <Rabbit size={size} color={tone(m).fg} strokeWidth={2} />;
}

function verdict(r: StagRound): string {
  if (r.p === 'stag' && r.b === 'stag') return 'You brought the stag down together: 5 each.';
  if (r.p === 'stag') return 'You went for the stag alone and it escaped: 0 for you, a safe 3 for your partner.';
  if (r.b === 'stag') return 'You took the safe hare: 3. Your partner hunted stag alone: 0.';
  return 'You each took a safe hare: 3 each.';
}

function stamp(r: StagRound): { text: string; color: string } {
  if (r.p === 'stag' && r.b === 'stag') return { text: 'STAG CAUGHT!', color: colors.success };
  if (r.p === 'stag') return { text: 'IT GOT AWAY', color: colors.rivalText };
  if (r.b === 'stag') return { text: 'PARTNER ALONE', color: colors.insight };
  return { text: 'TWO HARES', color: colors.textBody };
}

/**
 * The hunt across the table: your partner's choice up top, yours in front of you, and the stag in the middle. Both
 * choices turn over together; the stag drops when you both commit and bolts off the table when anyone doesn't.
 */
export function StagHuntBoard({ view }: { view: MatchView }) {
  const rounds = view.rounds as StagRound[];
  const last = rounds[rounds.length - 1];
  const marks = Array.from({ length: view.totalRounds }, (_, i) => (rounds[i] ? (rounds[i].ps > rounds[i].bs ? 'win' : rounds[i].ps < rounds[i].bs ? 'loss' : 'draw') : 'pending') as 'win' | 'loss' | 'draw' | 'pending');
  const together = rounds.filter((r) => r.p === 'stag' && r.b === 'stag').length;
  const open = useRevealStep(rounds.length, 1, 420) > 0;
  const caught = !!last && last.p === 'stag' && last.b === 'stag';

  useEffect(() => {
    if (!open || !last) return;
    playCue('reveal');
    haptic.thud();
  }, [open, last]);

  return (
    <View style={styles.root}>
      <RoundTrack marks={marks} describe={trackDescription(marks)} />

      <View style={styles.arena}>
        <Hunter side="them" move={last?.b ?? null} open={open && !!last} points={last?.bs} revealKey={rounds.length} waiting={!view.done} />
        <View style={styles.middle}>
          <Stag revealKey={rounds.length} state={!last || !open ? 'waiting' : caught ? 'caught' : 'escaped'} />
          {last && open ? (
            <>
              <BigStamp revealKey={rounds.length} text={stamp(last).text} color={stamp(last).color} />
              <AppText variant="caption" color={colors.textMuted} accessibilityLiveRegion="polite" accessibilityLabel={verdict(last)}>
                {`+${last.ps} you · +${last.bs} partner`}
              </AppText>
              <CoinBurst trigger={rounds.length} count={last.ps + last.bs} to={last.ps && last.bs ? 'both' : last.ps ? 'down' : 'up'} color={caught ? colors.success : colors.insight} />
            </>
          ) : null}
        </View>
        <Hunter side="you" move={last?.p ?? null} open={open && !!last} points={last?.ps} revealKey={rounds.length} />
      </View>

      {!view.done ? (
        <View style={{ flexDirection: 'row', gap: space.sm }}>
          {STAG_MOVES.map((m) => (
            <ChoiceTile key={m} label={LABEL[m]} hint={m === 'stag' ? '+5 together · 0 alone' : '+3 for sure'} icon={icon(m, 28)} tint={tone(m).solid} bg={tone(m).bg} disabled={view.busy} onPress={() => view.play(m)} />
          ))}
        </View>
      ) : null}

      <MatchLog title={rounds.length ? `Caught together: ${together} of ${rounds.length}` : 'Payoffs'} summary={rounds.length ? 'History and payoffs' : 'What each pair of choices pays'}>
        <MiniMatrix moves={STAG_MOVES} labels={LABEL} payoff={stagPayoffs} played={last ? { p: last.p, b: last.b } : undefined} />
        {rounds.length ? (
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }} accessible accessibilityLabel={`History: ${rounds.map((r, i) => `round ${i + 1}, you ${r.p}, partner ${r.b}`).join('; ')}.`}>
            {rounds.map((r, i) => (
              <View key={i} style={{ alignItems: 'center', gap: 2, padding: 4, borderRadius: radius.sm, backgroundColor: r.p === 'stag' && r.b === 'stag' ? colors.successSoft : colors.surface }}>
                {icon(r.p, 14)}
                {icon(r.b, 14)}
              </View>
            ))}
          </View>
        ) : null}
      </MatchLog>
    </View>
  );
}

/** The stag: standing still while you decide, dropping to the hunters, or bolting off the side of the table. */
function Stag({ state, revealKey }: { state: 'waiting' | 'caught' | 'escaped'; revealKey: number }) {
  const reduced = useMotionReduced();
  const x = useSharedValue(0);
  const s = useSharedValue(1);
  const o = useSharedValue(1);
  useEffect(() => {
    x.set(0);
    s.set(1);
    o.set(1);
    if (reduced || state === 'waiting') return;
    if (state === 'caught') s.set(withSpring(1.35, { damping: 8 }));
    else {
      x.set(withDelay(150, withTiming(160, { duration: 520 })));
      o.set(withDelay(250, withTiming(0.15, { duration: 420 })));
    }
  }, [state, revealKey, reduced, x, s, o]);
  const anim = useAnimatedStyle(() => ({ opacity: o.get(), transform: [{ translateX: x.get() }, { scale: s.get() }] }));
  return (
    <Animated.View style={anim} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <Antlers size={36} color={state === 'caught' ? colors.success : colors.textMuted} />
    </Animated.View>
  );
}

function Hunter({ side, move, open, points, revealKey, waiting }: { side: 'you' | 'them'; move: StagMove | null; open: boolean; points?: number; revealKey: number; waiting?: boolean }) {
  const reduced = useMotionReduced();
  const who = side === 'you' ? 'You' : 'Partner';
  const ring = side === 'you' ? colors.primary : colors.rival;
  if (!open || !move) {
    return (
      <Bob paused={!waiting} amount={3}>
        <View style={[styles.card, styles.back, { borderColor: ring }]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          <AppText variant="title" color={`${ring}AA`}>
            ?
          </AppText>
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
      {icon(move, 32)}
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
  middle: { minHeight: 96, alignItems: 'center', justifyContent: 'center', gap: 6, alignSelf: 'stretch' },
  card: { width: 132, height: 100, borderRadius: radius.lg, borderWidth: 2, alignItems: 'center', justifyContent: 'center', gap: 2, backgroundColor: colors.surface },
  back: { backgroundColor: colors.surfaceHigh },
});
