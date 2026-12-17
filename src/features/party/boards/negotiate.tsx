import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/src/components/ui/AppText';
import { Button } from '@/src/components/ui/Button';
import { OptionButton } from '@/src/features/daily-mix/ui';
import type { Seat } from '@/src/party/contract';
import { type CoalitionAction, type CoalitionGame, MAJORITY, PRIZE, type UltAction, type UltGame, billProblem, coalitionScores, potOf, proposerOf, seatsOf, ultProposer, ultResponder, ultScores } from '@/src/party/games/negotiate';
import { colors, space } from '@/src/theme/tokens';
import { Avatar, Body, type BoardProps, Chip, Heading, Hint, Kicker, Line, Public, Secret, Stepper, Tally, Wrap } from '../kit';
import { NextButton } from './classic';

// ── The Coalition ────────────────────────────────────────────────────────────

function Bill({ g, names }: { g: CoalitionGame; names: string[] }) {
  const b = g.bill!;
  return (
    <View style={{ gap: 2 }}>
      {b.members.map((m) => (
        <Line key={m} seat={m} name={`${names[m]} (${g.weights[m]} seats)`} value={`${b.shares[m]} pts`} />
      ))}
    </View>
  );
}

export function CoalitionTable({ state: g, names, act }: BoardProps<CoalitionGame, CoalitionAction>) {
  const r = g.history.length;
  const p = proposerOf(g, r);
  const [members, setMembers] = useState<Seat[]>([p]);
  const [shares, setShares] = useState<number[]>(() => names.map((_, i) => (i === p ? PRIZE : 0)));

  if (g.stage === 'reveal') {
    const last = g.history[r - 1];
    return (
      <View style={{ gap: space.md }}>
        <Public>
          <Kicker>
            The bill by {names[last.bill.proposer]}
          </Kicker>
          <AppText variant="title" color={last.passed ? colors.success : colors.rivalText}>
            {last.passed ? 'Passed' : 'Voted down'}
          </AppText>
          {last.bill.members.map((m) => (
            <Line key={m} seat={m} name={names[m]} value={m === last.bill.proposer ? `${last.bill.shares[m]} pts · proposer` : `${last.bill.shares[m]} pts · ${last.votes[m] ? 'yes' : 'no'}`} tone={m !== last.bill.proposer && last.votes[m] === false ? colors.rivalText : undefined} />
          ))}
          {!last.passed ? <Hint>Nobody gets anything this round.</Hint> : null}
        </Public>
        <Tally names={names} scores={coalitionScores(g)} unit="pts" />
        <NextButton act={act} last={r >= g.total} />
      </View>
    );
  }

  const toggle = (s: Seat) => {
    if (s === p) return;
    const on = members.includes(s);
    setMembers(on ? members.filter((x) => x !== s) : [...members, s]);
    if (on) setShares((sh) => sh.map((x, i) => (i === s ? 0 : i === p ? x + sh[s] : x)));
  };
  const left = PRIZE - shares.reduce((a, b) => a + b, 0);
  const setShare = (s: Seat, v: number) => setShares((sh) => sh.map((x, i) => (i === s ? v : x)));
  const problem = billProblem(g, { members, shares }, p);
  const held = seatsOf(g, members);

  return (
    <View style={{ gap: space.md }}>
      <Public>
        <Kicker>
          {PRIZE} points at stake
        </Kicker>
        <Heading>{names[p]} proposes</Heading>
        <Body>Talk it out first — promises, threats, deals. Then {names[p]} builds the bill. Every member must accept, or nobody gets anything.</Body>
        <Wrap>
          {names.map((n, i) => (
            <View key={i} style={styles.party}>
              <Avatar name={n} seat={i} size={22} />
              <AppText variant="caption" color={colors.textBody}>
                {n} · {g.weights[i]} seats · {coalitionScores(g)[i]} pts
              </AppText>
            </View>
          ))}
        </Wrap>
      </Public>
      <Secret>
        <Heading>The coalition</Heading>
        <Wrap>
          {names.map((n, i) => (
            <Chip key={i} label={`${n} (${g.weights[i]})`} on={members.includes(i)} onPress={() => toggle(i)} a11y={i === p ? `${n}, the proposer, always in` : undefined} />
          ))}
        </Wrap>
        <AppText variant="small" color={held >= MAJORITY ? colors.success : colors.rivalText}>
          {held} seats — {held >= MAJORITY ? 'a majority' : `needs ${MAJORITY}`}
        </AppText>
        {members
          .slice()
          .sort((a, b) => a - b)
          .map((m) => (
            <View key={m} style={styles.share}>
              <AppText variant="small" style={{ flex: 1 }}>
                {names[m]}
              </AppText>
              <Stepper value={shares[m]} min={0} max={shares[m] + Math.max(0, left)} onChange={(v) => setShare(m, v)} label={`${names[m]}’s points`} />
            </View>
          ))}
        <Hint>{left === 0 ? 'All 12 points shared.' : left > 0 ? `${left} points still to share.` : `${-left} points too many.`}</Hint>
        <Button label={problem ?? 'Table the bill'} disabled={problem !== null} onPress={() => act({ kind: 'propose', members, shares })} />
      </Secret>
    </View>
  );
}

export function CoalitionPrivate({ state: g, seat, names, act }: BoardProps<CoalitionGame, CoalitionAction>) {
  const s = seat!;
  return (
    <Secret>
      <Kicker>{names[g.bill!.proposer]}’s bill</Kicker>
      <Heading>You’d get {g.bill!.shares[s]} of {PRIZE} points</Heading>
      <Bill g={g} names={names} />
      <Body>Your vote is secret until everyone has voted. One “no” sinks the bill for everyone.</Body>
      <OptionButton label="Accept" onPress={() => act({ kind: 'vote', accept: true })} />
      <OptionButton label="Reject" onPress={() => act({ kind: 'vote', accept: false })} />
    </Secret>
  );
}

// ── The Ultimatum ────────────────────────────────────────────────────────────

export function UltimatumPrivate({ state: g, seat, names, act }: BoardProps<UltGame, UltAction>) {
  const r = g.history.length;
  const pot = potOf(g, r);
  const [give, setGive] = useState(Math.floor(pot / 2));
  if (g.stage === 'offer') {
    const to = names[ultResponder(g, r)];
    return (
      <Secret tone={colors.primary}>
        <Kicker color={colors.primaryText}>
          A pot of {pot}
        </Kicker>
        <Heading>How much do you offer {to}?</Heading>
        <Stepper value={give} min={0} max={pot} onChange={setGive} label={`Tokens for ${to}`} />
        <Body>
          {to} gets {give}, you keep {pot - give}. If {to} rejects, you both get nothing.
        </Body>
        <Button label={`Offer ${give}`} onPress={() => act({ kind: 'offer', give })} />
      </Secret>
    );
  }
  const from = names[ultProposer(g, r)];
  return (
    <Secret tone={colors.primary}>
      <Kicker color={colors.primaryText}>
        {from} offers you · pot of {pot}
      </Kicker>
      <AppText variant="number" align="center" color={colors.primaryText} tabular>
        {g.offer}
      </AppText>
      <Body>
        {from} keeps {pot - g.offer}. Accept and you both get your share. Reject and you both get nothing.
      </Body>
      <OptionButton label={`Accept ${g.offer}`} onPress={() => act({ kind: 'respond', accept: true })} />
      <OptionButton label="Reject" onPress={() => act({ kind: 'respond', accept: false })} />
      <Hint>Your answer stays secret until the table sees the result.</Hint>
    </Secret>
  );
}

export function UltimatumTable({ state: g, names, act }: BoardProps<UltGame, UltAction>) {
  const h = g.history[g.history.length - 1];
  return (
    <View style={{ gap: space.md }}>
      <Public>
        <Kicker>The answer</Kicker>
        <Heading>
          {names[h.proposer]} offered {names[h.responder]} {h.offer} of {h.pot}
        </Heading>
        <AppText variant="title" color={h.accepted ? colors.success : colors.rivalText}>
          {h.accepted ? 'Accepted' : 'Rejected'}
        </AppText>
        <Body>{h.accepted ? `${names[h.proposer]} keeps ${h.pot - h.offer}, ${names[h.responder]} gets ${h.offer}.` : 'Both walk away with nothing.'}</Body>
      </Public>
      <Tally names={names} scores={ultScores(g)} unit="tokens" />
      <NextButton act={act} last={g.history.length >= g.total} />
    </View>
  );
}

const styles = StyleSheet.create({
  party: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingRight: space.sm },
  share: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
});
