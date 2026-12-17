import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FlipInYRight, ZoomIn } from 'react-native-reanimated';

import { CompactReveal, MatchLog } from '@/src/components/game/MatchLog';
import { BigStamp } from '@/src/components/game/stage/fx';
import { AppText } from '@/src/components/ui/AppText';
import { Button } from '@/src/components/ui/Button';
import { ArrowRight, Check, Hand, Megaphone, Plus } from '@/src/components/ui/icons';
import { type BluffAction, type BluffRound, type BluffState, CALL_COST, CATCH_BONUS, CRACK_P, EXPECTED_TOKEN, MAX_TOKENS, type Token, bluffPrompt, tokenValue } from '@/src/arena/bluff';
import { haptic, useMotionReduced } from '@/src/utils/feedback';
import { colors, space } from '@/src/theme/tokens';
import { type BoardProps, Row, signed } from '../parts';
import { Overline, Stepper } from './kit';

const LOOK: Record<string, { fill: string; ring: string; label: string; text: string }> = {
  '3': { fill: '#F5C451', ring: '#B8860B', label: '3', text: '#3B2A00' },
  '1': { fill: '#CBD5E1', ring: '#64748B', label: '1', text: '#0F172A' },
  '0': { fill: '#475569', ring: '#334155', label: '0', text: '#E2E8F0' },
  crack: { fill: '#7F1D1D', ring: '#F87171', label: '✕', text: '#FECACA' },
};

function TokenChip({ t, hidden, i, small }: { t: Token | null; hidden?: boolean; i: number; small?: boolean }) {
  const reduced = useMotionReduced();
  const look = hidden || t === null ? { fill: colors.surfaceHigh, ring: colors.borderStrong, label: '?', text: colors.textMuted } : LOOK[String(t)];
  const size = small ? 28 : 40;
  return (
    <Animated.View entering={reduced ? undefined : FlipInYRight.duration(220).delay(i * 60)} style={[styles.token, { width: size, height: size, borderRadius: size / 2, borderWidth: small ? 2 : 3, backgroundColor: look.fill, borderColor: look.ring }]}>
      <AppText variant={small ? 'caption' : 'bodyStrong'} color={look.text}>
        {look.label}
      </AppText>
    </Animated.View>
  );
}

const roundLine = (r: BluffRound, who: string) =>
  r.bust ? `${who} pressed and drew a Crack: bust.` : `${who} claimed ${r.claim}, really ${tokenValue(r.tokens)}. ${r.call ? (r.claim! > tokenValue(r.tokens) ? 'Called: caught bluffing!' : 'Called, but it was true.') : 'Believed.'}`;

/** One pair of bars per round: what was claimed, what was really held. Only rounds already shown to both sides. */
function ClaimHistory({ rounds, side, who }: { rounds: BluffRound[]; side: 'player' | 'bot'; who: string }) {
  const mine = rounds.filter((r) => r.claimant === side);
  if (!mine.length) return null;
  const bluffs = mine.filter((r) => !r.bust && r.claim! > tokenValue(r.tokens)).length;
  return (
    <View style={{ gap: 4 }}>
      <AppText variant="caption" color={side === 'player' ? colors.primaryText : colors.rivalText}>
        {who}: {bluffs} bluff{bluffs === 1 ? '' : 's'} in {mine.length} claim{mine.length === 1 ? '' : 's'}
      </AppText>
      {mine.map((r, i) => (
        <Row key={i} style={{ gap: 4, flexWrap: 'wrap' }}>
          <AppText variant="caption" color={colors.textMuted} tabular style={{ width: 92 }}>
            {r.bust ? 'bust' : `claimed ${r.claim}, had ${tokenValue(r.tokens)}`}
          </AppText>
          {r.tokens.map((t, k) => (
            <TokenChip key={k} t={t} i={0} small />
          ))}
          {r.call ? (
            <AppText variant="caption" color={colors.insight}>
              called
            </AppText>
          ) : null}
        </Row>
      ))}
    </View>
  );
}

export function BluffBoard({ state, act, rivalName }: BoardProps<BluffState, BluffAction>) {
  const reduced = useMotionReduced();
  const p = bluffPrompt(state);
  const h = state.rounds;
  const last = h[h.length - 1];
  const [claim, setClaim] = useState<number | null>(null);
  const go = (a: BluffAction) => {
    haptic.commit();
    act(a);
    setClaim(null);
  };
  const who = (side: 'player' | 'bot') => (side === 'player' ? 'You' : rivalName);

  return (
    <View style={{ flexGrow: 1, justifyContent: 'space-between', gap: space.md }}>
      {last ? (
        <View style={{ alignItems: 'center' }}>
          <BigStamp revealKey={h.length} text={`${last.points[0] > last.points[1] ? 'YOUR ROUND' : last.points[0] < last.points[1] ? 'THEIR ROUND' : 'EVEN'}  ${signed(last.points[0])}`} color={last.points[0] > last.points[1] ? colors.success : last.points[0] < last.points[1] ? colors.rivalText : colors.insight} />
        </View>
      ) : null}
      {last ? (
        <CompactReveal revealKey={h.length} tone={last.points[0] > 0 ? 'good' : last.points[0] < 0 ? 'bad' : 'plain'} summary={`${roundLine(last, who(last.claimant))} You ${signed(last.points[0])} · them ${signed(last.points[1])}`}>
          <Row style={{ flexWrap: 'wrap' }}>
            {last.tokens.map((t, i) => (
              <TokenChip key={`${h.length}-${i}`} t={t} i={i} small />
            ))}
          </Row>
        </CompactReveal>
      ) : null}

      {p && p.role === 'claim' ? (
        <View style={{ gap: space.sm, flexGrow: 1, justifyContent: 'flex-end' }}>
          <View style={{ flexGrow: 1, justifyContent: 'center', alignItems: 'center', gap: space.sm }}>
          <Overline color={colors.insight}>Your hand · only you see it</Overline>
          <Row style={{ flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
            {p.hand.map((t, i) => (
              <TokenChip key={i} t={t} i={i} />
            ))}
            {Array.from({ length: MAX_TOKENS - p.hand.length }, (_, i) => (
              <View key={`e${i}`} style={[styles.token, styles.empty]} />
            ))}
          </Row>
          </View>
          <AppText variant="caption" color={colors.textBody}>
            Worth {p.value} · next draw: {Math.round(CRACK_P * 100)}% Crack risk
          </AppText>
          <Row style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
            <Stepper value={claim ?? p.value} min={0} max={p.maxClaim} onChange={setClaim} label="Your claim" />
            <Button label="Press" variant="secondary" icon={Plus} iconPosition="left" compact disabled={!p.canPress} onPress={() => go('press')} />
          </Row>
          <Button label={`Claim ${claim ?? p.value}${(claim ?? p.value) > p.value ? ' (a bluff)' : ''}`} icon={Megaphone} iconPosition="left" onPress={() => go({ claim: claim ?? p.value })} />
        </View>
      ) : null}

      {p && p.role === 'judge' ? (
        <View style={{ gap: space.sm, flexGrow: 1, justifyContent: 'flex-end' }}>
          <Overline color={colors.rivalText}>They claim</Overline>
          <Row style={{ justifyContent: 'center', gap: 6 }}>
            {Array.from({ length: p.count }, (_, i) => (
              <TokenChip key={i} t={null} hidden i={i} />
            ))}
          </Row>
          <Animated.View entering={reduced ? undefined : ZoomIn.duration(220)} style={{ alignItems: 'center' }}>
            <AppText variant="number" tabular style={{ fontSize: 56, lineHeight: 62 }}>
              {p.claim}
            </AppText>
            <AppText variant="caption" color={colors.textMuted}>
              on {p.count} tokens · avg {(EXPECTED_TOKEN * p.count).toFixed(1)} · max {3 * p.count}
            </AppText>
          </Animated.View>
          <Row>
            <Button label="Believe" variant="secondary" icon={Check} iconPosition="left" onPress={() => go('believe')} style={{ flex: 1 }} />
            <Button label="Call it" variant="secondary" icon={Hand} iconPosition="left" onPress={() => go('call')} style={{ flex: 1 }} />
          </Row>
          <AppText variant="caption" color={colors.textMuted}>
            Right call +{CATCH_BONUS} · wrong call −{CALL_COST}
          </AppText>
        </View>
      ) : null}

      {p && p.role === 'bust' ? (
        <View style={{ gap: space.sm, flexGrow: 1, justifyContent: 'flex-end' }}>
          <Overline color={colors.rivalText}>They pressed their luck</Overline>
          <Row style={{ flexWrap: 'wrap' }}>
            {p.tokens.map((t, i) => (
              <TokenChip key={i} t={t} i={i} />
            ))}
          </Row>
          <View style={{ alignItems: 'center' }}>
            <BigStamp revealKey={`bust${h.length}`} text="BUST!" color={colors.danger} />
          </View>
          <Button label="Continue" icon={ArrowRight} onPress={() => go('continue')} />
        </View>
      ) : null}

      {h.length ? (
        <MatchLog title="Claims against the truth" summary={`Tokens are shown after every round. ${h.length} so far`}>
          <ClaimHistory rounds={h} side="bot" who="Them" />
          <ClaimHistory rounds={h} side="player" who="You" />
        </MatchLog>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  token: { width: 46, height: 46, borderRadius: 23, borderWidth: 3, alignItems: 'center', justifyContent: 'center' },
  empty: { borderStyle: 'dashed', borderColor: colors.border, backgroundColor: 'transparent', borderWidth: 1.5 },
});
