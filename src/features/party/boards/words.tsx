import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/src/components/ui/AppText';
import { Button } from '@/src/components/ui/Button';
import { type CodeAction, type CodeGame, TARGETS, TRAP, codeScores, giverOf } from '@/src/party/games/codebreaker';
import { colors, radius, space } from '@/src/theme/tokens';
import { Body, type BoardProps, Chip, Heading, Hint, Kicker, Public, Secret, Tally, Wrap } from '../kit';
import { NextButton } from './classic';

type Mark = 'target' | 'trap' | 'neutral' | null;

function Grid({ words, mark, onPick, disabled }: { words: string[]; mark: (i: number) => Mark; onPick?: (i: number) => void; disabled?: (i: number) => boolean }) {
  return (
    <View style={styles.grid}>
      {words.map((w, i) => {
        const m = mark(i);
        const tone = m === 'target' ? { bg: 'rgba(37, 99, 235, 0.55)', border: colors.primaryText, fg: colors.text } : m === 'trap' ? { bg: 'rgba(248, 113, 113, 0.28)', border: colors.danger, fg: colors.text } : m === 'neutral' ? { bg: colors.bgRaised, border: colors.border, fg: colors.textFaint } : { bg: colors.surface, border: colors.borderStrong, fg: colors.text };
        const off = !onPick || disabled?.(i);
        return (
          <Pressable key={w} onPress={() => onPick?.(i)} disabled={off} accessibilityRole={onPick ? 'button' : 'text'} accessibilityLabel={`${w}${m ? `, ${m}` : ''}`} style={({ pressed }) => [styles.tile, { backgroundColor: tone.bg, borderColor: tone.border }, pressed && !off && { opacity: 0.8 }]}>
            <AppText variant="small" weight="semibold" color={tone.fg} align="center" numberOfLines={1} adjustsFontSizeToFit>
              {w}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const keyMark = (g: CodeGame) => (i: number): Mark => (g.targets.includes(i) ? 'target' : g.trap === i ? 'trap' : null);

export function CodebreakerPrivate({ state: g, act }: BoardProps<CodeGame, CodeAction>) {
  const [n, setN] = useState(2);
  return (
    <Secret tone={colors.primary}>
      <Kicker color={colors.primaryText}>
        You’re the clue-giver
      </Kicker>
      <Heading>Your {TARGETS} targets are blue</Heading>
      <Grid words={g.board} mark={keyMark(g)} />
      <Body>Think of one word that links some of your targets — and steers clear of the red trap. No names of words on the board, no other hints.</Body>
      <Hint>How many targets does your clue fit?</Hint>
      <Wrap>
        {[1, 2, 3].map((k) => (
          <Chip key={k} label={`${k}`} on={n === k} onPress={() => setN(k)} />
        ))}
      </Wrap>
      <Button label={`Ready — my clue is for ${n}`} onPress={() => act({ kind: 'clue', number: n })} />
      <Hint>Then put the phone down for everyone and say your clue out loud.</Hint>
    </Secret>
  );
}

export function CodebreakerTable({ state: g, names, act }: BoardProps<CodeGame, CodeAction>) {
  const giver = giverOf(g, g.history.length - (g.stage === 'reveal' ? 1 : 0));
  if (g.stage === 'guess') {
    const left = g.number + 1 - g.picks.length;
    const mark = (i: number): Mark => (!g.picks.includes(i) ? null : g.targets.includes(i) ? 'target' : g.trap === i ? 'trap' : 'neutral');
    return (
      <View style={{ gap: space.md }}>
        <Public>
          <Kicker>{names[giver]}’s clue</Kicker>
          <Heading>A clue for {g.number}</Heading>
          <Body>{names[giver]}, say your one-word clue out loud. Everyone else: agree on a word and tap it. Up to {left} more guess{left === 1 ? '' : 'es'}. A wrong word ends the turn; the trap costs {TRAP}.</Body>
        </Public>
        <Grid words={g.board} mark={mark} onPick={(i) => act({ kind: 'guess', word: i })} disabled={(i) => g.picks.includes(i)} />
        {g.picks.length ? <Button label="Stop guessing" variant="secondary" onPress={() => act({ kind: 'stop' })} /> : null}
      </View>
    );
  }
  const r = g.history[g.history.length - 1];
  const mark = (i: number): Mark => (r.targets.includes(i) ? 'target' : r.trap === i ? 'trap' : r.picks.includes(i) ? 'neutral' : null);
  return (
    <View style={{ gap: space.md }}>
      <Public>
        <Kicker>The key</Kicker>
        <Heading>
          {r.found} of {TARGETS} found{r.trapped ? ' — and the trap!' : ''}
        </Heading>
        <Body>
          {names[r.giver]} scores {r.found - (r.trapped ? TRAP : 0)}. Blue were the targets, red the trap.
        </Body>
      </Public>
      <Grid words={r.board} mark={mark} />
      <Tally names={names} scores={codeScores(g)} unit="pts" />
      <NextButton act={act} last={g.history.length >= g.total} label={g.history.length >= g.total ? 'See the results' : `${names[giverOf(g, g.history.length)]} gives the next clue`} />
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: space.xs },
  tile: { width: '31.5%', minHeight: 48, borderRadius: radius.md, borderWidth: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4 },
});
