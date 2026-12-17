import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/src/components/ui/AppText';
import { Button } from '@/src/components/ui/Button';
import { OptionButton } from '@/src/features/daily-mix/ui';
import { type BluffAction, type BluffGame, CALL_COST, CATCH_BONUS, CRACK_P, MAX_TOKENS, type Token, bluffScores, claimantOf, valueOf } from '@/src/party/games/bluff';
import { type DiceAction, type DiceGame, FACES, alive, isRaise, lowestOn, totalDice } from '@/src/party/games/liars-dice';
import { plural } from '@/src/party/contract';
import { colors, radius, space } from '@/src/theme/tokens';
import { Avatar, Body, type BoardProps, Die, Heading, Hint, Kicker, Public, Secret, Stepper, Tally, Wrap } from '../kit';
import { NextButton } from './classic';

// ── Liar's Dice ──────────────────────────────────────────────────────────────

/** "3 dice showing 5" — the bid in words, so the count and the face never run together. */
const bidText = (q: number, f: number) => `${q} ${q === 1 ? 'die' : 'dice'} showing ${f}`;

function Cup({ dice, face, size = 34 }: { dice: number[]; face?: number; size?: number }) {
  return (
    <Wrap>
      {dice.map((d, i) => (
        <Die key={i} face={d} size={size} highlight={face !== undefined && d === face} />
      ))}
    </Wrap>
  );
}

export function LiarsDicePrivate({ state: g, seat, names, act }: BoardProps<DiceGame, DiceAction>) {
  const s = seat!;
  const mine = g.cups[s];
  const prev = g.bids[g.bids.length - 1];
  const best = [1, 2, 3, 4, 5, 6].sort((a, b) => mine.filter((d) => d === b).length - mine.filter((d) => d === a).length)[0];
  const [face, setFace] = useState(prev ? Math.max(prev.f, best) : best);
  const [q, setQ] = useState(lowestOn(prev ? Math.max(prev.f, best) : best, prev));
  const minQ = lowestOn(face, prev);
  const qq = Math.max(q, minQ);
  const total = totalDice(g);
  const hidden = total - mine.length;
  const own = mine.filter((d) => d === face).length;
  const ok = qq <= total && isRaise({ q: qq, f: face }, prev);

  return (
    <View style={{ gap: space.md }}>
      <Secret tone={colors.primary}>
        <Kicker color={colors.primaryText}>Your cup · secret</Kicker>
        <Cup dice={mine} face={face} size={40} />
        <Hint>
          {total} dice on the table: yours plus {plural(hidden, 'hidden die', 'hidden dice')}. Each hidden die shows a {face} one time in six.
        </Hint>
      </Secret>

      <Public>
        <Kicker>{prev ? 'The bid to beat' : 'You open the bidding'}</Kicker>
        {prev ? (
          <View style={styles.bidRow}>
            <AppText variant="title" tabular>
              {prev.q} ×
            </AppText>
            <Die face={prev.f} size={34} />
            <AppText variant="small" color={colors.textMuted}>
              by {names[prev.by]}
            </AppText>
          </View>
        ) : null}
        <Wrap>
          {alive(g).map((p) => (
            <View key={p} style={styles.count}>
              <Avatar name={names[p]} seat={p} size={22} />
              <AppText variant="caption" color={colors.textBody}>
                {names[p]} · {g.count[p]}
              </AppText>
            </View>
          ))}
        </Wrap>
        {g.bids.length > 1 ? <Hint>Earlier: {g.bids.slice(0, -1).slice(-4).map((b) => `${names[b.by]}: ${bidText(b.q, b.f)}`).join(' · ')}</Hint> : null}
      </Public>

      <Secret>
        <Heading>Your bid</Heading>
        <Wrap>
          {Array.from({ length: FACES }, (_, i) => i + 1).map((f) => (
            <Pressable key={f} style={[styles.facePick, f === face && styles.faceOn]} onPress={() => setFace(f)} accessibilityRole="radio" accessibilityState={{ checked: f === face }} accessibilityLabel={`Face ${f}`}>
              <Die face={f} size={30} />
            </Pressable>
          ))}
        </Wrap>
        <Stepper value={qq} min={minQ} max={Math.max(minQ, total)} onChange={setQ} label="How many dice" format={(v) => `${v} ×`} />
        <Hint>
          You hold {own}. Across the table, expect about {(own + hidden / 6).toFixed(1)} dice showing {face}.
        </Hint>
        <Button label={ok ? `Bid: ${bidText(qq, face)}` : 'Raise the bid'} disabled={!ok} onPress={() => act({ kind: 'bid', q: qq, f: face })} />
        {prev ? <Button label={`“Liar!” — call ${names[prev.by]}`} variant="secondary" onPress={() => act({ kind: 'liar' })} /> : null}
      </Secret>
    </View>
  );
}

export function LiarsDiceTable({ state: g, names, act }: BoardProps<DiceGame, DiceAction>) {
  const sd = g.last!;
  const stood = sd.count >= sd.bid.q;
  const out = g.count[sd.loser] === 0;
  return (
    <View style={{ gap: space.md }}>
      <Public>
        <Kicker>“Liar!” — {names[sd.caller]} calls</Kicker>
        <Heading>
          {names[sd.bid.by]} bid {bidText(sd.bid.q, sd.bid.f)}
        </Heading>
        <AppText variant="title" color={stood ? colors.success : colors.rivalText}>
          There {sd.count === 1 ? 'is' : 'are'} {sd.count}. {stood ? 'The bid stands.' : 'It was a lie.'}
        </AppText>
        <Body>
          {names[sd.loser]} loses a die{out ? ' — and is out!' : '.'}
        </Body>
      </Public>
      <View style={{ gap: space.sm }}>
        {sd.cups.map((cup, p) =>
          cup.length ? (
            <View key={p} style={styles.cupRow}>
              <Avatar name={names[p]} seat={p} size={26} />
              <AppText variant="small" style={{ width: 72 }} numberOfLines={1}>
                {names[p]}
              </AppText>
              <Cup dice={cup} face={sd.bid.f} size={26} />
            </View>
          ) : null,
        )}
      </View>
      <NextButton act={act} last={alive(g).length <= 1} />
    </View>
  );
}

// ── Bluff ────────────────────────────────────────────────────────────────────

const TOKEN_STYLE: Record<string, { label: string; bg: string; fg: string }> = {
  '3': { label: 'Gold 3', bg: 'rgba(253,186,116,0.18)', fg: colors.insight },
  '1': { label: 'Silver 1', bg: 'rgba(226,232,240,0.12)', fg: colors.textBody },
  '0': { label: 'Stone 0', bg: 'rgba(148,163,184,0.10)', fg: colors.textMuted },
  crack: { label: 'Crack!', bg: colors.dangerSoft, fg: colors.danger },
};

function Tokens({ tokens }: { tokens: Token[] }) {
  return (
    <Wrap>
      {tokens.map((t, i) => {
        const st = TOKEN_STYLE[String(t)];
        return (
          <View key={i} style={[styles.token, { backgroundColor: st.bg }]}>
            <AppText variant="small" weight="semibold" color={st.fg}>
              {st.label}
            </AppText>
          </View>
        );
      })}
    </Wrap>
  );
}

export function BluffPrivate({ state: g, act }: BoardProps<BluffGame, BluffAction>) {
  const v = valueOf(g.tokens);
  const max = 3 * g.tokens.length;
  const [claim, setClaim] = useState(v);
  return (
    <Secret tone={colors.primary}>
      <Kicker color={colors.primaryText}>
        Your tokens · secret
      </Kicker>
      <Tokens tokens={g.tokens} />
      <Body>
        Worth {v}. The table will see that you hold {plural(g.tokens.length, 'token')} — not what they are.
      </Body>
      {g.tokens.length < MAX_TOKENS ? <Button label={`Draw another (${Math.round(CRACK_P * 100)} % Crack)`} variant="secondary" onPress={() => act({ kind: 'press' })} /> : null}
      <Heading>Your claim</Heading>
      <Stepper value={Math.min(claim, max)} min={0} max={max} onChange={setClaim} label="Your claim" />
      <Hint>{claim > v ? `A bluff of ${claim - v}. Caught: you lose 2 and the caller gains ${CATCH_BONUS}.` : 'An honest claim. If someone calls, they lose 2.'}</Hint>
      <Button label={`Claim ${Math.min(claim, max)}`} onPress={() => act({ kind: 'claim', value: Math.min(claim, max) })} />
    </Secret>
  );
}

export function BluffTable({ state: g, names, act }: BoardProps<BluffGame, BluffAction>) {
  if (g.stage === 'answer') {
    const c = claimantOf(g, g.history.length);
    return (
      <View style={{ gap: space.md }}>
        <Public>
          <Kicker>{names[c]}’s claim</Kicker>
          <Heading>
            {plural(g.tokens.length, 'token')}, claimed worth {g.claim}
          </Heading>
          <Body>Believe it, or call it? Calling an honest claim costs the caller {CALL_COST}; catching a bluff earns {CATCH_BONUS}.</Body>
        </Public>
        {names.map((n, i) => (i === c ? null : <OptionButton key={i} label={`${n} calls it`} onPress={() => act({ kind: 'call', by: i })} />))}
        <Button label="Nobody calls — believe it" variant="secondary" onPress={() => act({ kind: 'believe' })} />
      </View>
    );
  }
  const h = g.history[g.history.length - 1];
  const v = valueOf(h.tokens);
  const verdict = h.bust ? `${names[h.claimant]} pressed their luck and cracked. Nothing this turn.` : h.caller === null ? `Nobody called. ${names[h.claimant]} scores ${h.claim}${h.claim! > v ? ' — and it was a bluff!' : '.'}` : h.claim! > v ? `${names[h.caller]} caught the bluff! ${names[h.claimant]} −2, ${names[h.caller]} +${CATCH_BONUS}.` : `It was true. ${names[h.claimant]} scores ${h.claim}, ${names[h.caller]} −${CALL_COST}.`;
  return (
    <View style={{ gap: space.md }}>
      <Public>
        <Kicker>The tokens</Kicker>
        <Tokens tokens={h.tokens} />
        <Heading>
          Worth {v}
          {h.claim !== null ? `, claimed ${h.claim}` : ''}
        </Heading>
        <Body>{verdict}</Body>
      </Public>
      <Tally names={names} scores={bluffScores(g)} unit="pts" />
      <NextButton act={act} last={g.history.length >= g.total} label={g.history.length >= g.total ? 'See the results' : `${names[claimantOf(g, g.history.length)]}’s turn`} />
    </View>
  );
}

const styles = StyleSheet.create({
  bidRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  count: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingRight: space.sm },
  facePick: { padding: 4, borderRadius: radius.md, borderWidth: 2, borderColor: 'transparent' },
  faceOn: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  cupRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  token: { paddingHorizontal: space.md, paddingVertical: space.xs, borderRadius: radius.md },
});
