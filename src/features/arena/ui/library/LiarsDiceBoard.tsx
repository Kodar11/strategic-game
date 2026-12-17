import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, { Easing, ZoomIn, useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';

import { MatchLog } from '@/src/components/game/MatchLog';
import { BigStamp, Wobble } from '@/src/components/game/stage/fx';
import { AppText } from '@/src/components/ui/AppText';
import { SpotlightPressable } from '@/src/components/ui/Spotlight';
import { Button } from '@/src/components/ui/Button';
import { ArrowRight, Dice5, Megaphone } from '@/src/components/ui/icons';
import { type DiceAction, type DiceRound, type DiceState, FACES, bidText, isRaise, liveBids, pAtLeast, roll } from '@/src/arena/liars-dice';
import { haptic, useMotionReduced } from '@/src/utils/feedback';
import { playCue } from '@/src/utils/sfx';
import { colors, radius, space } from '@/src/theme/tokens';
import { type BoardProps, Row } from '../parts';
import { Die, Stepper } from './kit';

const CUP = '#2A1A10';

/** The opponent's leather cup, upside down over their dice. Lifts away (`lifted`) when someone calls "Liar!". */
function Cup({ count, lifted, shakeKey, children }: { count: number; lifted: boolean; shakeKey: number; children?: React.ReactNode }) {
  const reduced = useMotionReduced();
  const y = useSharedValue(0);
  const o = useSharedValue(1);
  useEffect(() => {
    if (!lifted) {
      y.set(0);
      o.set(1);
      return;
    }
    if (reduced) {
      y.set(-70);
      o.set(0);
      return;
    }
    y.set(withDelay(250, withTiming(-70, { duration: 420, easing: Easing.out(Easing.back(1.4)) })));
    o.set(withDelay(450, withTiming(0, { duration: 300 })));
  }, [lifted, reduced, y, o]);
  const anim = useAnimatedStyle(() => ({ opacity: o.get(), transform: [{ translateY: y.get() }] }));
  return (
    <View style={styles.cupHost}>
      {/* The dice under the cup: shown once it lifts. */}
      <View style={styles.under}>{lifted ? children : null}</View>
      <Animated.View style={[StyleSheet.absoluteFill, { alignItems: 'center', justifyContent: 'flex-end' }, anim]} pointerEvents="none">
        <Wobble trigger={lifted ? null : shakeKey} degrees={7} times={4}>
          <View style={styles.cup} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            <View style={styles.cupRim} />
            <View style={{ flexDirection: 'row', gap: 4 }}>
              {Array.from({ length: count }, (_, i) => (
                <View key={i} style={styles.pip} />
              ))}
            </View>
          </View>
        </Wobble>
      </Animated.View>
    </View>
  );
}

function DiceRow({ dice, size, highlight, revealKey, delay = 0 }: { dice: number[]; size: number; highlight?: number; revealKey: string; delay?: number }) {
  const reduced = useMotionReduced();
  return (
    <Row style={{ gap: 6, justifyContent: 'center', flexWrap: 'wrap' }}>
      {dice.map((d, i) => (
        <Animated.View key={`${revealKey}-${i}`} entering={reduced ? undefined : ZoomIn.springify().damping(11).delay(delay + i * 70)}>
          <Die face={d} size={size} highlight={highlight !== undefined && d === highlight} />
        </Animated.View>
      ))}
    </Row>
  );
}

/** The call: both cups open, the bid's face lights up in every die, and the count settles who loses a die. */
function RoundReveal({ r, n, rivalName }: { r: DiceRound; n: number; rivalName: string }) {
  const bid = r.bids[r.bids.length - 1];
  const held = r.count >= bid.q;
  useEffect(() => {
    playCue('clash');
    haptic.thud();
  }, [n]);
  const summary = `Round ${n}: ${r.caller === 'player' ? 'you' : 'they'} called “Liar!” on ${bidText(bid)}. On the table: ${r.count}. ${r.loser === 'player' ? 'You lose a die.' : `${rivalName} loses a die.`}`;
  return (
    <View style={styles.arena} accessible accessibilityLabel={summary} accessibilityLiveRegion="polite">
      <View style={{ alignItems: 'center', gap: 4 }}>
        <Cup count={r.dice.bot.length} lifted shakeKey={n}>
          <DiceRow dice={r.dice.bot} size={34} highlight={bid.f} revealKey={`b${n}`} delay={500} />
        </Cup>
        <AppText variant="caption" color={colors.rivalText}>
          Them{r.loser === 'bot' ? '  −1 die' : ''}
        </AppText>
      </View>

      <View style={{ alignItems: 'center', gap: space.md }}>
        <BigStamp revealKey={n} text={r.caller === 'player' ? 'YOU CALL LIAR!' : 'THEY CALL LIAR!'} color={colors.rivalText} />
        <Row style={{ gap: space.md }}>
          <View style={{ alignItems: 'center' }}>
            <AppText variant="caption" color={colors.textMuted}>
              Bid
            </AppText>
            <Row style={{ gap: 6 }}>
              <AppText variant="title" tabular>
                {bid.q}×
              </AppText>
              <Die face={bid.f} size={28} />
            </Row>
          </View>
          <AppText variant="heading" color={colors.textMuted}>
            vs
          </AppText>
          <View style={{ alignItems: 'center' }}>
            <AppText variant="caption" color={colors.textMuted}>
              Found
            </AppText>
            <AppText variant="title" tabular color={held ? colors.success : colors.danger}>
              {r.count}
            </AppText>
          </View>
        </Row>
        <AppText variant="bodyStrong" color={r.loser === 'player' ? colors.rivalText : colors.success}>
          {held ? 'The bid holds' : 'A bluff'} · {r.loser === 'player' ? 'you lose a die' : 'they lose a die'}
        </AppText>
      </View>

      <View style={{ alignItems: 'center', gap: 4 }}>
        <DiceRow dice={r.dice.player} size={38} highlight={bid.f} revealKey={`p${n}`} />
        <AppText variant="caption" color={colors.primaryText}>
          You{r.loser === 'player' ? '  −1 die' : ''}
        </AppText>
      </View>
    </View>
  );
}

/**
 * Two cups across a table. Their cup shakes at the start of every round, the current bid sits in the middle as a big
 * chip, your dice face you, and the bid controls are at your thumb. A call lifts both cups for the reveal.
 */
export function LiarsDiceBoard({ state, act, over, rivalName }: BoardProps<DiceState, DiceAction>) {
  const reduced = useMotionReduced();
  const bids = over ? [] : liveBids(state);
  const prev = bids[bids.length - 1];
  const total = state.count.player + state.count.bot;
  const mine = over ? [] : roll(state).player;
  const last = state.rounds[state.rounds.length - 1];
  const [seen, setSeen] = useState(0);
  const [helper, setHelper] = useState(false);
  const go = (a: DiceAction) => {
    haptic.commit();
    if (a.kind === 'bid') playCue('tick');
    act(a);
  };
  // A finished round gets the table to itself, then the next bid does: dice revealed, decision in reach.
  const showingReveal = !!last && seen < state.rounds.length;

  if ((showingReveal && !over) || (over && last)) {
    return (
      <View style={styles.root}>
        <RoundReveal r={last!} n={state.rounds.length} rivalName={rivalName} />
        {over ? null : <Button label="Next round" icon={ArrowRight} onPress={() => setSeen(state.rounds.length)} />}
        {over ? <History state={state} bids={bids} /> : null}
      </View>
    );
  }

  const hiddenOdds = prev ? pAtLeast(state.count.bot, prev.q - mine.filter((d) => d === prev.f).length) : null;

  return (
    <View style={styles.root}>
      <View style={styles.arena}>
        <View style={{ alignItems: 'center', gap: 4 }}>
          <Cup count={state.count.bot} lifted={false} shakeKey={state.rounds.length} />
          <AppText variant="caption" color={colors.rivalText}>
            Them · {state.count.bot} {state.count.bot === 1 ? 'die' : 'dice'}
          </AppText>
        </View>

        <View style={styles.bid} accessible accessibilityLabel={prev ? `Current bid by ${prev.by === 'player' ? 'you' : rivalName}: at least ${prev.q} dice showing ${prev.f}.` : 'No bid yet.'}>
          {prev ? (
            <Animated.View key={bids.length} entering={reduced ? undefined : ZoomIn.springify().damping(12)} style={{ alignItems: 'center', gap: 2 }}>
              <AppText variant="overline" color={prev.by === 'player' ? colors.primaryText : colors.rivalText}>
                {prev.by === 'player' ? 'Your bid' : 'They bid'}
              </AppText>
              <Row style={{ gap: space.sm }}>
                <AppText variant="display" tabular>
                  {prev.q}×
                </AppText>
                <Die face={prev.f} size={40} />
              </Row>
            </Animated.View>
          ) : (
            <AppText variant="bodyStrong" color={colors.textMuted}>
              You open the bidding
            </AppText>
          )}
        </View>

        <View style={{ alignItems: 'center', gap: 4 }}>
          <DiceRow dice={mine} size={42} revealKey={`m${state.rounds.length}`} highlight={prev?.f} />
          <AppText variant="caption" color={colors.primaryText}>
            Your dice
          </AppText>
        </View>
      </View>

      <BidPicker key={`${state.rounds.length}-${bids.length}`} prev={prev} total={total} mine={mine} onBid={(q, f) => go({ kind: 'bid', q, f })} onCall={() => go({ kind: 'liar' })} />

      {prev ? (
        <Pressable onPress={() => setHelper((v) => !v)} accessibilityRole="button" accessibilityState={{ expanded: helper }} style={{ minHeight: 36, justifyContent: 'center' }}>
          <AppText variant="caption" color={colors.accent} align="center">
            {helper ? `You hold ${mine.filter((d) => d === prev.f).length} · true about ${Math.round((hiddenOdds ?? 0) * 100)}% of the time · Hide` : 'Show the odds'}
          </AppText>
        </Pressable>
      ) : null}

      <History state={state} bids={bids} />
    </View>
  );
}

function History({ state, bids }: { state: DiceState; bids: { by: 'player' | 'bot'; q: number; f: number }[] }) {
  if (!bids.length && !state.rounds.length) return null;
  return (
    <MatchLog title="Bids and past rounds" summary={bids.length ? `This round: ${bids.map((b) => `${b.q}×${b.f}`).join(' → ')}` : `${state.rounds.length} rounds played`}>
      {bids.length ? (
        <Row style={{ flexWrap: 'wrap', gap: 6 }}>
          {bids.map((b, i) => (
            <AppText key={i} variant="small" tabular color={b.by === 'player' ? colors.primaryText : colors.rivalText}>
              {b.by === 'player' ? 'You' : 'They'} {bidText(b)}
              {i < bids.length - 1 ? ' →' : ''}
            </AppText>
          ))}
        </Row>
      ) : null}
      {state.rounds.map((r, i) => (
        <View key={i} style={{ gap: 2, paddingTop: 4, borderTopWidth: 1, borderTopColor: colors.border }}>
          <AppText variant="caption" color={colors.textMuted}>
            Round {i + 1}: {r.bids.map((b) => `${b.by === 'player' ? 'you' : 'they'} ${b.q}×${b.f}`).join(', ')}
          </AppText>
          <AppText variant="caption" color={colors.textBody}>
            {r.caller === 'player' ? 'You' : 'They'} called, {r.count} on the table. {r.loser === 'player' ? 'You' : 'They'} lost a die.
          </AppText>
        </View>
      ))}
    </MatchLog>
  );
}

function BidPicker({ prev, total, mine, onBid, onCall }: { prev: { q: number; f: number } | undefined; total: number; mine: number[]; onBid: (q: number, f: number) => void; onCall: () => void }) {
  const { width } = useWindowDimensions();
  const lowestFor = (f: number) => (!prev ? 1 : f > prev.f ? prev.q : prev.q + 1);
  const start = prev ? prev.f : (mine[0] ?? 1);
  const [face, setFace] = useState(start);
  const [q, setQ] = useState(Math.min(total, lowestFor(start)));
  const legal = isRaise({ q, f: face }, prev) && q <= total;
  // Six 44 pt faces need 288 of width: on the narrowest phones they sit in two rows of three.
  const faceBasis = width - space.lg * 2 < 288 ? '31%' : undefined;
  return (
    <View style={{ gap: space.sm }}>
      <View style={[styles.faces, faceBasis ? { flexWrap: 'wrap', justifyContent: 'center' } : null]}>
        {Array.from({ length: FACES }, (_, i) => i + 1).map((f) => (
          <Pressable
            key={f}
            onPress={() => {
              haptic.select();
              setFace(f);
              setQ(Math.min(total, Math.max(q, lowestFor(f))));
            }}
            accessibilityRole="radio"
            accessibilityState={{ checked: face === f }}
            accessibilityLabel={`Face ${f}`}
            style={[styles.face, faceBasis ? { flexBasis: faceBasis } : { flex: 1 }, face === f && { borderColor: colors.primary, backgroundColor: colors.primarySoft }]}>
            <Die face={f} size={30} />
          </Pressable>
        ))}
      </View>
      <Row style={{ justifyContent: 'space-between' }}>
        <Stepper value={q} min={1} max={total} onChange={setQ} label="How many dice" />
        <View style={{ flex: 1 }}>
          <Button label={`Bid ${q} × ${face}`} icon={Dice5} iconPosition="left" disabled={!legal} onPress={() => onBid(q, face)} />
        </View>
      </Row>
      {!legal && prev ? (
        <AppText variant="caption" color={colors.insight} align="center">
          Raise: more than {prev.q}, or {prev.q} of a face above {prev.f}
        </AppText>
      ) : null}
      <SpotlightPressable spotRadius={radius.md} onPress={onCall} disabled={!prev} accessibilityRole="button" accessibilityState={{ disabled: !prev }} accessibilityLabel="Liar!" style={({ pressed }) => [styles.liar, !prev && { opacity: 0.4 }, pressed && { backgroundColor: colors.rival }]}>
        <Megaphone size={20} color={colors.text} />
        <AppText variant="heading" color={colors.text} style={{ letterSpacing: 1 }}>
          LIAR!
        </AppText>
      </SpotlightPressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flexGrow: 1, justifyContent: 'space-between', gap: space.md },
  arena: { flexGrow: 1, justifyContent: 'space-between', alignItems: 'center', gap: space.md, paddingVertical: space.sm, minHeight: 250 },
  cupHost: { width: 220, height: 96, alignItems: 'center', justifyContent: 'flex-end' },
  under: { position: 'absolute', left: 0, right: 0, bottom: 6, alignItems: 'center' },
  cup: { width: 150, height: 78, alignItems: 'center', justifyContent: 'center', gap: 6, borderTopLeftRadius: 60, borderTopRightRadius: 60, borderBottomLeftRadius: 10, borderBottomRightRadius: 10, backgroundColor: CUP, borderWidth: 2, borderColor: colors.rival },
  cupRim: { position: 'absolute', bottom: 0, left: -6, right: -6, height: 10, borderRadius: 5, backgroundColor: '#3B2516', borderWidth: 1.5, borderColor: colors.rival },
  pip: { width: 8, height: 8, borderRadius: 4, backgroundColor: 'rgba(253,167,102,0.6)' },
  bid: { alignItems: 'center', justifyContent: 'center', minHeight: 84, minWidth: 180, paddingHorizontal: space.lg, paddingVertical: space.sm, borderRadius: radius.xl, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.borderStrong },
  faces: { flexDirection: 'row', gap: 4 },
  face: { minHeight: 44, minWidth: 44, alignItems: 'center', justifyContent: 'center', borderRadius: radius.sm, borderWidth: 1.5, borderColor: 'transparent' },
  liar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: space.sm, minHeight: 52, borderRadius: radius.md, borderWidth: 2, borderColor: colors.rival, backgroundColor: colors.rivalSoft },
});
