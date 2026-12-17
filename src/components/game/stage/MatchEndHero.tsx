import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';

import { Portrait } from '@/src/components/characters/Portrait';
import { AppText } from '@/src/components/ui/AppText';
import { CountUp } from '@/src/components/game/Reveal';
import { haptic } from '@/src/utils/feedback';
import { playCue } from '@/src/utils/sfx';
import { colors, space } from '@/src/theme/tokens';
import { BigStamp, CoinBurst } from './fx';
import type { Face } from './VsBar';

const WORD = { win: 'YOU WIN', loss: 'YOU LOSE', draw: 'DRAW' } as const;

/**
 * The moment a match ends: a stamp, the final score counting up, the opponent's face reacting and, on a win, coins.
 * Sits above the result's analysis. `silent`: the Tournament plays its own cue for this moment.
 */
export function MatchEndHero({ outcome, you, rival, face, unit, silent, team }: { outcome: 'win' | 'loss' | 'draw'; you: number; rival: number; face: Face | null; unit?: string; silent?: boolean; team?: boolean }) {
  useEffect(() => {
    if (silent) return;
    playCue(outcome === 'loss' ? 'loss' : 'win');
    if (outcome === 'loss') haptic.warn();
    else haptic.success();
  }, [outcome, silent]);
  const color = outcome === 'win' ? colors.success : outcome === 'loss' ? colors.rivalText : colors.insight;
  return (
    <View style={styles.hero} accessible accessibilityLabel={`${WORD[outcome].toLowerCase()}. ${team ? `Team ${you}` : `You ${you}, opponent ${rival}`}${unit ? ` ${unit}` : ''}.`}>
      {outcome === 'win' ? <CoinBurst trigger="end" count={10} to="both" /> : null}
      <View style={styles.row}>
        <View style={styles.youBadge}>
          <AppText variant="small" weight="bold" color={colors.text}>
            YOU
          </AppText>
        </View>
        <BigStamp text={WORD[outcome]} color={color} revealKey="end" rotate={-4} />
        {face && face !== 'mystery' && face !== 'field' ? (
          <Portrait character={face} expression={outcome === 'win' ? 'frustrated' : outcome === 'loss' ? 'satisfied' : 'skeptical'} size={56} ring={colors.rival} />
        ) : (
          <View style={{ width: 56 }} />
        )}
      </View>
      <AppText variant="display" tabular align="center">
        <CountUp to={you} revealKey="you" render={(n) => String(n)} />
        {team ? '' : '  –  '}
        {team ? null : <CountUp to={rival} revealKey="rival" render={(n) => String(n)} />}
      </AppText>
      {unit ? (
        <AppText variant="caption" color={colors.textMuted} align="center">
          {team ? `team ${unit}` : unit}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { gap: space.xs, paddingVertical: space.md },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  youBadge: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary },
});
