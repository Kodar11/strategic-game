import { useState } from 'react';
import { View } from 'react-native';

import { AppText } from '@/src/components/ui/AppText';
import { Button } from '@/src/components/ui/Button';
import { Slider } from '@/src/components/ui/Slider';
import { OptionButton } from '@/src/features/daily-mix/ui';
import { plural } from '@/src/party/contract';
import { type AuctionRound, type CommonsRound, type CommonsSetup, type CoopRound, type Lot, MAX_TAKE, PAY, auctionScores, budgetLeft, collapseBelow, commonsScores, lakeNow, lotNow, partnerOf, regrowth } from '@/src/party/games/economy';
import type { SecretAction, SecretGame } from '@/src/party/games/secret-rounds';
import { CLAIM_MAX, CLAIM_MIN, TRAVEL_BONUS, type TravelRound } from '@/src/party/games/simple';
import { totalsOf } from '@/src/party/games/secret-rounds';
import { colors, space } from '@/src/theme/tokens';
import { Body, type BoardProps, Heading, Hint, Kicker, Line, Public, Secret, Stepper, Tally } from '../kit';
import { NextButton } from './classic';

// ── The Auction House ────────────────────────────────────────────────────────

type Auction = SecretGame<number, AuctionRound, Lot[]>;

export function AuctionPrivate({ state: g, seat, act }: BoardProps<Auction, SecretAction<number>>) {
  const s = seat!;
  const lot = lotNow(g);
  const est = lot.estimates[s];
  const budget = budgetLeft(g, s);
  const top = Math.min(budget, lot.hi + lot.u);
  const [bid, setBid] = useState(Math.min(top, Math.max(0, est - lot.u)));
  return (
    <View style={{ gap: space.md }}>
      <Secret tone={colors.primary}>
        <Kicker color={colors.primaryText}>
          {lot.name}
        </Kicker>
        <Body>
          Worth somewhere from {lot.lo} to {lot.hi}. Everyone’s estimate is within ±{lot.u} of the true value.
        </Body>
        <AppText variant="number" align="center" color={colors.primaryText} tabular>
          {est}
        </AppText>
        <Hint>Your private estimate. Budget left: {budget}.</Hint>
      </Secret>
      <Secret>
        <Heading>Your sealed bid</Heading>
        <Slider value={bid} min={0} max={top} step={1} onChange={setBid} label="Your bid" formatValue={(v) => (v === 0 ? 'Pass' : String(v))} />
        <Hint>The highest bid wins and pays it. Profit = true value − bid. With {plural(g.players.length, 'bidder')}, the winner is usually whoever guessed highest.</Hint>
        <Button label={bid === 0 ? 'Pass on this lot' : `Bid ${bid}`} onPress={() => act({ kind: 'pick', choice: bid })} />
      </Secret>
    </View>
  );
}

export function AuctionTable({ state: g, names, act }: BoardProps<Auction, SecretAction<number>>) {
  const i = g.history.length - 1;
  const r = g.history[i];
  const lot = g.x[i];
  return (
    <View style={{ gap: space.md }}>
      <Public>
        <Kicker>
          Lot {i + 1} · {lot.name}
        </Kicker>
        <Heading>True value: {lot.value}</Heading>
        <Body>{r.winner === null ? 'Nobody bid. The lot goes unsold.' : `${names[r.winner]} wins for ${r.paid}: ${r.profit >= 0 ? `a profit of ${r.profit}` : `a loss of ${-r.profit}`}.`}</Body>
        {names
          .map((_, s) => s)
          .sort((a, b) => r.bids[b] - r.bids[a])
          .map((s) => (
            <Line key={s} seat={s} name={names[s]} value={`bid ${r.bids[s] || '—'} · est. ${lot.estimates[s]}`} tone={s === r.winner ? colors.insight : undefined} />
          ))}
      </Public>
      <Tally names={names} scores={auctionScores(names.length, g.history)} unit="profit" />
      <NextButton act={act} last={g.history.length >= g.total} label={g.history.length >= g.total ? 'See the results' : 'Next lot'} />
    </View>
  );
}

// ── The Commons ──────────────────────────────────────────────────────────────

type Commons = SecretGame<number, CommonsRound, CommonsSetup>;

export function CommonsPrivate({ state: g, act }: BoardProps<Commons, SecretAction<number>>) {
  const [take, setTake] = useState(3);
  const lake = lakeNow(g);
  const fair = (regrowth(g.x.cap, g.x.cap / 2) / g.players.length).toFixed(1);
  return (
    <Secret tone={colors.accent}>
      <Kicker color={colors.accent}>
        {plural(g.players.length, 'boat')} on the lake
      </Kicker>
      <Heading>
        The lake holds {lake} of {g.x.cap} fish
      </Heading>
      <Body>
        Below {collapseBelow(g.x.cap)} after the catch, it collapses for good. About {fair} fish per boat per round can be taken forever.
      </Body>
      <Stepper value={take} min={0} max={MAX_TAKE} onChange={setTake} label="Fish to take" />
      <Button label={`Take ${take}`} onPress={() => act({ kind: 'pick', choice: take })} />
    </Secret>
  );
}

export function CommonsTable({ state: g, names, act }: BoardProps<Commons, SecretAction<number>>) {
  const r = g.history[g.history.length - 1];
  const s = commonsScores(names.length, g);
  const total = r.caught.reduce((a, b) => a + b, 0);
  return (
    <View style={{ gap: space.md }}>
      <Public>
        <Kicker>The reveal</Kicker>
        <Heading>
          {total} fish caught · lake {r.before} → {r.collapsed ? r.after : `${r.before - total}, regrows to ${r.after}`}
        </Heading>
        {r.collapsed ? (
          <AppText variant="bodyStrong" color={colors.rivalText}>
            The lake has collapsed. The season is over — for everyone.
          </AppText>
        ) : null}
        {names.map((n, i) => (
          <Line key={i} seat={i} name={n} value={r.caught[i] < r.asked[i] ? `${r.caught[i]} (asked ${r.asked[i]})` : String(r.caught[i])} />
        ))}
      </Public>
      <Tally names={names} scores={s.caught} unit="fish" />
      <NextButton act={act} last={r.collapsed || g.history.length >= g.total} />
    </View>
  );
}

// ── The Traveler's Dilemma ───────────────────────────────────────────────────

type Travel = SecretGame<number, TravelRound, null>;

export function TravelersPrivate({ state: g, act }: BoardProps<Travel, SecretAction<number>>) {
  const [claim, setClaim] = useState(CLAIM_MAX);
  return (
    <Secret>
      <Kicker>Your secret claim</Kicker>
      <Heading>Claim for your lost bag</Heading>
      <Body>
        Everyone is paid the lowest claim. The lowest claimers get +{TRAVEL_BONUS}; everyone above them −{TRAVEL_BONUS}.
      </Body>
      <AppText variant="number" align="center" color={colors.primaryText} tabular>
        ${claim}
      </AppText>
      <Slider value={claim} min={CLAIM_MIN} max={CLAIM_MAX} step={1} onChange={setClaim} label="Your claim" hideLabel showValue={false} />
      <Button label={`Claim $${claim}`} onPress={() => act({ kind: 'pick', choice: claim })} />
    </Secret>
  );
}

export function TravelersTable({ state: g, names, act }: BoardProps<Travel, SecretAction<number>>) {
  const r = g.history[g.history.length - 1];
  return (
    <View style={{ gap: space.md }}>
      <Public>
        <Kicker>The reveal</Kicker>
        <Heading>Lowest claim: ${r.low}</Heading>
        {names
          .map((_, i) => i)
          .sort((a, b) => r.claims[a] - r.claims[b])
          .map((i) => (
            <Line key={i} seat={i} name={names[i]} value={`claimed ${r.claims[i]} → paid ${r.payout[i]}`} tone={r.claims[i] === r.low ? colors.insight : undefined} />
          ))}
        <Hint>Everyone claiming {CLAIM_MAX} would have paid {CLAIM_MAX} each.</Hint>
      </Public>
      <Tally names={names} scores={totalsOf(names.length, g.history.map((h) => h.payout))} unit="$" />
      <NextButton act={act} last={g.history.length >= g.total} />
    </View>
  );
}

// ── The Cooperation Game ─────────────────────────────────────────────────────

type Coop = SecretGame<boolean, CoopRound, [number, number][][]>;

export function CooperationPrivate({ state: g, seat, names, act }: BoardProps<Coop, SecretAction<boolean>>) {
  const s = seat!;
  const p = partnerOf(g.x[g.history.length], s)!;
  const past = g.history.filter((r) => partnerOf(r.pairs, s) === p);
  return (
    <Secret>
      <Kicker>Your secret choice</Kicker>
      <Heading>This round you’re paired with {names[p]}</Heading>
      <Body>
        Both cooperate: {PAY.R} each. Both betray: {PAY.P} each. Betray a cooperator: you {PAY.T}, them {PAY.S}.
      </Body>
      {past.length ? <Hint>Before: {past.map((r) => `you ${r.choice[s] ? 'cooperated' : 'betrayed'}, ${names[p]} ${r.choice[p] ? 'cooperated' : 'betrayed'}`).join(' · ')}</Hint> : <Hint>You haven’t met {names[p]} yet.</Hint>}
      <OptionButton label="Cooperate" onPress={() => act({ kind: 'pick', choice: true })} />
      <OptionButton label="Betray" onPress={() => act({ kind: 'pick', choice: false })} />
    </Secret>
  );
}

export function CooperationTable({ state: g, names, act }: BoardProps<Coop, SecretAction<boolean>>) {
  const r = g.history[g.history.length - 1];
  const out = names.map((_, i) => i).filter((i) => partnerOf(r.pairs, i) === null);
  const word = (c: boolean | undefined) => (c ? 'cooperated' : 'betrayed');
  return (
    <View style={{ gap: space.md }}>
      <Public>
        <Kicker>The reveal</Kicker>
        {r.pairs.map(([a, b]) => (
          <View key={`${a}-${b}`} style={{ gap: 2 }}>
            <AppText variant="bodyStrong">
              {names[a]} & {names[b]}
            </AppText>
            <AppText variant="small" color={r.choice[a] && r.choice[b] ? colors.success : !r.choice[a] && !r.choice[b] ? colors.textMuted : colors.rivalText}>
              {names[a]} {word(r.choice[a])} (+{r.payout[a]}), {names[b]} {word(r.choice[b])} (+{r.payout[b]})
            </AppText>
          </View>
        ))}
        {out.length ? <Hint>{out.map((i) => names[i]).join(', ')} sat this round out.</Hint> : null}
      </Public>
      <Tally names={names} scores={totalsOf(names.length, g.history.map((h) => h.payout))} unit="pts" />
      <NextButton act={act} last={g.history.length >= g.total} />
    </View>
  );
}
