import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/src/components/ui/AppText';
import { COLS, DASH_P, type GMove, type GambitAction, type GambitGame, HOME_TO_WIN, ROWS, STRIKE_P, TURN_LIMIT, legalMoves, pieceAt, seatOfSide } from '@/src/party/games/gambit';
import { colors, radius, space } from '@/src/theme/tokens';
import { type BoardProps, Hint, Public } from '../kit';

const SIDE_COLOR = [colors.primary, colors.rival];
const KIND_LABEL = { step: 'Step', dash: `Dash ${Math.round(DASH_P * 100)} %`, strike: `Strike ${Math.round(STRIKE_P * 100)} %` };

/** The Gambit has no secrets: both players use this board, passing the phone. */
export function GambitBoard({ state: g, names, act }: BoardProps<GambitGame, GambitAction>) {
  const [sel, setSel] = useState<[number, number] | null>(null);
  const moves = legalMoves(g);
  const fromSel = sel ? moves.filter((m) => m.from[0] === sel[0] && m.from[1] === sel[1]) : [];
  const moveTo = (r: number, c: number): GMove | undefined => fromSel.find((m) => m.to[0] === r && m.to[1] === c);
  const last = g.log[g.log.length - 1];
  const who = (side: 0 | 1) => names[seatOfSide(g, side)];

  const tap = (r: number, c: number) => {
    const m = moveTo(r, c);
    if (m) {
      setSel(null);
      act({ kind: 'move', move: m });
      return;
    }
    const p = pieceAt(g, r, c);
    setSel(p && p.side === g.turn ? [r, c] : null);
  };

  const rows = Array.from({ length: ROWS }, (_, i) => ROWS - 1 - i);
  return (
    <View style={{ gap: space.md }}>
      <Public>
        <View style={styles.scoreRow}>
          {([0, 1] as const).map((s) => (
            <View key={s} style={[styles.side, g.turn === s && { borderColor: SIDE_COLOR[s] }]}>
              <View style={[styles.dot, { backgroundColor: SIDE_COLOR[s] }]} />
              <AppText variant="small" weight={g.turn === s ? 'semibold' : 'regular'} numberOfLines={1} style={{ flex: 1 }}>
                {who(s)}
              </AppText>
              <AppText variant="small" tabular>
                {g.home[s]}/{HOME_TO_WIN} home
              </AppText>
            </View>
          ))}
        </View>
        <Hint>
          {last ? `${who(last.side)}: ${KIND_LABEL[last.move.kind]} — ${last.ok ? 'it worked' : 'it failed'}. ` : ''}Move {g.log.length + 1} of {TURN_LIMIT}. {who(0)} moves up, {who(1)} down.
        </Hint>
      </Public>

      <View style={styles.board} accessibilityLabel="Game board">
        {rows.map((r) => (
          <View key={r} style={styles.row}>
            {Array.from({ length: COLS }, (_, c) => {
              const p = pieceAt(g, r, c);
              const m = moveTo(r, c);
              const picked = sel && sel[0] === r && sel[1] === c;
              const goal = r === ROWS - 1 || r === 0;
              return (
                <Pressable key={c} onPress={() => tap(r, c)} accessibilityRole="button" accessibilityLabel={`Row ${r + 1}, column ${c + 1}${p ? `, ${who(p.side)}’s piece` : ''}${m ? `, ${KIND_LABEL[m.kind]}` : ''}`} style={[styles.cell, goal && styles.goal, picked && styles.picked, m && { borderColor: m.kind === 'step' ? colors.success : colors.insight, borderWidth: 2 }]}>
                  {p ? <View style={[styles.piece, { backgroundColor: SIDE_COLOR[p.side] }]} /> : null}
                  {m ? (
                    <AppText variant="caption" color={m.kind === 'step' ? colors.success : colors.insight} style={styles.tag}>
                      {m.kind === 'step' ? '✓' : `${Math.round((m.kind === 'dash' ? DASH_P : STRIKE_P) * 100)}%`}
                    </AppText>
                  ) : null}
                </Pressable>
              );
            })}
          </View>
        ))}
      </View>
      <Hint>
        {sel ? 'Tap a highlighted square: green is a sure step; amber is a gamble (a failed strike knocks you back).' : `${who(g.turn)}: tap one of your pieces. ${moves.length ? '' : 'No moves left.'}`}
      </Hint>
    </View>
  );
}

const styles = StyleSheet.create({
  scoreRow: { flexDirection: 'row', gap: space.sm },
  side: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 6, padding: space.sm, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border },
  dot: { width: 12, height: 12, borderRadius: 6 },
  board: { gap: 4, alignSelf: 'center', width: '100%', maxWidth: 360 },
  row: { flexDirection: 'row', gap: 4 },
  cell: { flex: 1, aspectRatio: 1, borderRadius: radius.md, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  goal: { backgroundColor: colors.bgRaised },
  picked: { borderColor: colors.text, borderWidth: 2 },
  piece: { width: '58%', height: '58%', borderRadius: 999 },
  tag: { position: 'absolute', bottom: 2 },
});
