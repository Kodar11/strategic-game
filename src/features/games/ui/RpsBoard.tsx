import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, ZoomIn, useAnimatedStyle, useSharedValue, withRepeat, withSequence, withSpring, withTiming } from 'react-native-reanimated';

import { MatchLog } from '@/src/components/game/MatchLog';
import { ChoiceTile } from '@/src/components/game/MatchChrome';
import { BigStamp, Bob } from '@/src/components/game/stage/fx';
import { AppText } from '@/src/components/ui/AppText';
import { Hand, HandFist, type LucideIcon, Scissors } from '@/src/components/ui/icons';
import { RPS_MOVES, type RpsMove, type RpsRound } from '@/src/games/rps';
import { haptic, useMotionReduced } from '@/src/utils/feedback';
import { playCue } from '@/src/utils/sfx';
import { colors, space } from '@/src/theme/tokens';
import type { MatchView } from '../useMatch';
import { RoundTrack, trackDescription } from './parts';

const ICON: Record<RpsMove, LucideIcon> = { rock: HandFist, paper: Hand, scissors: Scissors };
const LABEL: Record<RpsMove, string> = { rock: 'Rock', paper: 'Paper', scissors: 'Scissors' };
const VERB: Record<RpsMove, string> = { rock: 'crushes scissors', paper: 'covers rock', scissors: 'cut paper' };
const CHANT = ['Rock…', 'Paper…', 'Scissors…', 'Shoot!'];
const BEAT_MS = 260;

function verdict(r: RpsRound): string {
  if (r.r === 0) return `Tie: you both threw ${LABEL[r.p].toLowerCase()}. 1 point each.`;
  if (r.r === 1) return `You win the round: ${LABEL[r.p].toLowerCase()} ${VERB[r.p]}. +3`;
  return `Your opponent wins the round: ${LABEL[r.b].toLowerCase()} ${VERB[r.b]}. +3 to them`;
}

const tally = (moves: RpsMove[]) => RPS_MOVES.map((m) => `${LABEL[m].toLowerCase()} ${moves.filter((x) => x === m).length}`).join(' · ');

function iconOf(m: RpsMove, color: string, size = 28) {
  const Icon = ICON[m];
  return <Icon size={size} color={color} strokeWidth={2} />;
}

function ThrowRow({ who, moves, tint, bg }: { who: string; moves: RpsMove[]; tint: string; bg: string }) {
  return (
    <View style={{ gap: 4 }} accessible accessibilityLabel={`${who}: ${moves.map((m) => LABEL[m]).join(', ')}. In total: ${tally(moves)}.`}>
      <AppText variant="caption" color={tint}>
        {who} · {tally(moves)}
      </AppText>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 4 }}>
        {moves.map((m, i) => (
          <View key={i} style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: bg, alignItems: 'center', justifyContent: 'center' }}>
            {iconOf(m, tint, 14)}
          </View>
        ))}
      </View>
    </View>
  );
}

/**
 * One hand on each side of the table. Tap a throw and both fists pump three times ("Rock… Paper… Scissors…"), then
 * open on "Shoot!": the winning hand grows, the losing one dims. With reduced motion the throw lands at once.
 */
export function RpsBoard({ view }: { view: MatchView }) {
  const reduced = useMotionReduced();
  const rounds = view.rounds as RpsRound[];
  const last = rounds[rounds.length - 1];
  const marks = Array.from({ length: view.totalRounds }, (_, i) => (rounds[i] ? (rounds[i].r === 1 ? 'win' : rounds[i].r === -1 ? 'loss' : 'draw') : 'pending') as 'win' | 'loss' | 'draw' | 'pending');

  // The throw being chanted, and the chant's beat. The move is sent on "Shoot!".
  const [chant, setChant] = useState<{ move: RpsMove; beat: number; at: number } | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  // Once the round it was chanting for has landed, the chant is over.
  const chanting = chant !== null && rounds.length === chant.at;

  const throwIt = (m: RpsMove) => {
    if (reduced) {
      view.play(m);
      return;
    }
    const at = rounds.length;
    setChant({ move: m, beat: 0, at });
    playCue('tick');
    timers.current = [1, 2, 3].map((b) =>
      setTimeout(() => {
        setChant({ move: m, beat: b, at });
        if (b < 3) {
          haptic.tap();
          playCue('tick');
        } else {
          haptic.thud();
          playCue('reveal');
          view.play(m);
        }
      }, b * BEAT_MS * 1.3),
    );
    // A throw that never lands (a refused move, a network error) must not leave the hands pumping.
    timers.current.push(setTimeout(() => setChant(null), 3 * BEAT_MS * 1.3 + 2500));
  };

  const shown = chanting ? null : last;
  const theirMove: RpsMove | null = shown ? shown.b : null;
  const myMove: RpsMove | null = shown ? shown.p : null;
  const pumpKey = chanting ? `pump-${chant!.at}` : null;

  return (
    <View style={styles.root}>
      <RoundTrack marks={marks} describe={trackDescription(marks)} />

      <View style={styles.arena}>
        <HandSlot move={theirMove} side="them" pump={pumpKey} result={shown ? -shown.r : null} revealKey={rounds.length} />
        <View style={styles.middle}>
          {chanting ? (
            <AppText key={chant!.beat} variant="title" color={chant!.beat === 3 ? colors.insight : colors.textBody} align="center">
              {CHANT[chant!.beat]}
            </AppText>
          ) : shown ? (
            <>
              <BigStamp revealKey={rounds.length} text={shown.r === 1 ? 'WIN  +3' : shown.r === -1 ? 'LOSS' : 'TIE  +1'} color={shown.r === 1 ? colors.success : shown.r === -1 ? colors.rivalText : colors.insight} />
              <AppText variant="caption" color={colors.textMuted} align="center" accessibilityLiveRegion="polite" accessibilityLabel={verdict(shown)}>
                {shown.r === 0 ? 'Same throw' : `${LABEL[shown.r === 1 ? shown.p : shown.b]} ${VERB[shown.r === 1 ? shown.p : shown.b]}`}
              </AppText>
            </>
          ) : (
            <AppText variant="small" color={colors.textMuted} align="center">
              Win 3 · Tie 1 · Loss 0
            </AppText>
          )}
        </View>
        <HandSlot move={myMove} side="you" pump={pumpKey} result={shown ? shown.r : null} revealKey={rounds.length} />
      </View>

      {!view.done && !view.read?.awaiting ? (
        <View style={{ flexDirection: 'row', gap: space.sm }}>
          {RPS_MOVES.map((m) => (
            <ChoiceTile key={m} label={LABEL[m]} icon={iconOf(m, colors.primaryText, 30)} tint={colors.primary} bg={colors.primarySoft} selected={chanting && chant!.move === m} disabled={view.busy || chanting} onPress={() => throwIt(m)} />
          ))}
        </View>
      ) : null}

      {rounds.length ? (
        <MatchLog title="Throws so far" summary={`Opponent: ${tally(rounds.map((r) => r.b))}`}>
          <ThrowRow who="You" moves={rounds.map((r) => r.p)} tint={colors.primaryText} bg={colors.primarySoft} />
          <ThrowRow who="Opponent" moves={rounds.map((r) => r.b)} tint={colors.rivalText} bg={colors.rivalSoft} />
        </MatchLog>
      ) : null}
    </View>
  );
}

/**
 * A hand on the table: a fist while waiting (gently floating) or pumping through the chant, then the thrown shape.
 * The opponent's hand points down at you from across the table. `result`: 1 won, -1 lost, 0 tie.
 */
function HandSlot({ move, side, pump, result, revealKey }: { move: RpsMove | null; side: 'you' | 'them'; pump: string | null; result: number | null; revealKey: number }) {
  const reduced = useMotionReduced();
  const y = useSharedValue(0);
  const s = useSharedValue(1);
  const dir = side === 'them' ? 1 : -1;

  useEffect(() => {
    if (reduced || !pump) return;
    y.set(withRepeat(withSequence(withTiming(dir * 22, { duration: BEAT_MS * 0.55, easing: Easing.out(Easing.quad) }), withTiming(0, { duration: BEAT_MS * 0.75, easing: Easing.in(Easing.quad) })), 3));
  }, [pump, reduced, dir, y]);

  useEffect(() => {
    if (reduced || result === null) {
      s.set(1);
      return;
    }
    s.set(withSequence(withTiming(1, { duration: 0 }), withSpring(result === 1 ? 1.14 : result === -1 ? 0.86 : 1, { damping: 9, stiffness: 200 })));
  }, [result, revealKey, reduced, s]);

  const anim = useAnimatedStyle(() => ({ transform: [{ translateY: y.get() }, { scale: s.get() }] }));
  const tint = side === 'you' ? colors.primaryText : colors.rivalText;
  const bg = side === 'you' ? colors.primarySoft : colors.rivalSoft;
  const ring = result === 1 ? colors.success : result === -1 ? colors.borderStrong : side === 'you' ? colors.primary : colors.rival;
  const Icon = move ? ICON[move] : HandFist;

  return (
    <View style={{ alignItems: 'center', gap: 4 }} accessible accessibilityLabel={`${side === 'you' ? 'You' : 'Opponent'}: ${move ? LABEL[move] : 'waiting'}`}>
      {side === 'them' ? (
        <AppText variant="caption" color={tint}>
          Them
        </AppText>
      ) : null}
      <Bob paused={!!pump || !!move} amount={3}>
        <Animated.View style={[styles.hand, { backgroundColor: bg, borderColor: ring, opacity: result === -1 ? 0.55 : 1 }, anim]}>
          {move ? (
            <Animated.View key={`${revealKey}-${move}`} entering={reduced ? undefined : ZoomIn.springify().damping(12)} style={{ transform: [{ rotate: side === 'them' ? '180deg' : '0deg' }] }}>
              <Icon size={58} color={tint} strokeWidth={1.8} />
            </Animated.View>
          ) : (
            <View style={{ transform: [{ rotate: side === 'them' ? '180deg' : '0deg' }] }}>
              <Icon size={58} color={tint} strokeWidth={1.8} />
            </View>
          )}
        </Animated.View>
      </Bob>
      {side === 'you' ? (
        <AppText variant="caption" color={tint}>
          You
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flexGrow: 1, justifyContent: 'space-between', gap: space.md },
  arena: { flexGrow: 1, justifyContent: 'space-between', alignItems: 'center', gap: space.sm, paddingVertical: space.sm, minHeight: 250 },
  middle: { minHeight: 64, alignItems: 'center', justifyContent: 'center', gap: 4 },
  hand: { width: 104, height: 104, borderRadius: 52, borderWidth: 2.5, alignItems: 'center', justifyContent: 'center' },
});
