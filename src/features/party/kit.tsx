import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/src/components/ui/AppText';
import { Button } from '@/src/components/ui/Button';
import { EyeOff } from '@/src/components/ui/icons';
import { Avatar, Chip } from '@/src/features/arena/ui/library/kit';
import type { Seat } from '@/src/party/contract';
import { colors, radius, space } from '@/src/theme/tokens';

export { Avatar, Chip, Die, Panel, Stepper } from '@/src/features/arena/ui/library/kit';

/** Props every Party board gets. `seat` is the player holding the phone (null on a table screen). */
export interface BoardProps<S, A> {
  state: S;
  names: string[];
  seat: Seat | null;
  act: (a: A) => void;
}

/** One player's private screen. */
export function Secret({ children, tone = colors.border }: { children: ReactNode; tone?: string }) {
  return <View style={[styles.secret, { borderColor: tone }]}>{children}</View>;
}

/** What the whole table may see. */
export function Public({ children }: { children: ReactNode }) {
  return <View style={styles.public}>{children}</View>;
}

export function Kicker({ children, color = colors.insight }: { children: ReactNode; color?: string }) {
  return (
    <AppText variant="overline" color={color}>
      {children}
    </AppText>
  );
}

export function Heading({ children, color }: { children: ReactNode; color?: string }) {
  return (
    <AppText variant="heading" color={color} accessibilityRole="header">
      {children}
    </AppText>
  );
}

export function Body({ children, color = colors.textBody }: { children: ReactNode; color?: string }) {
  return (
    <AppText variant="small" color={color}>
      {children}
    </AppText>
  );
}

export function Hint({ children }: { children: ReactNode }) {
  return (
    <AppText variant="caption" color={colors.textFaint}>
      {children}
    </AppText>
  );
}

/** "Hide and pass on": the end of every private screen that only shows something. */
export function HideButton({ onPress, label = 'Hide and pass on' }: { onPress: () => void; label?: string }) {
  return <Button label={label} icon={EyeOff} iconPosition="left" onPress={onPress} />;
}

/** A row of names to pick one from. */
export function PlayerChoice({ names, options, onPick, selected, tint }: { names: string[]; options: Seat[]; onPick: (s: Seat) => void; selected?: Seat | null; tint?: string }) {
  return (
    <View style={styles.wrap}>
      {options.map((s) => (
        <Chip key={s} label={names[s]} on={selected === s} onPress={() => onPick(s)} tint={tint} />
      ))}
    </View>
  );
}

/** Running totals, best first. */
export function Tally({ names, scores, unit, highlight }: { names: string[]; scores: number[]; unit: string; highlight?: Seat[] }) {
  const order = names.map((_, i) => i).sort((a, b) => scores[b] - scores[a]);
  return (
    <View style={{ gap: 2 }}>
      {order.map((i) => (
        <View key={i} style={styles.row}>
          <Avatar name={names[i]} seat={i} size={26} />
          <AppText variant="small" style={{ flex: 1 }} color={highlight?.includes(i) ? colors.insight : colors.text}>
            {names[i]}
          </AppText>
          <AppText variant="small" weight="semibold" tabular>
            {scores[i]} {unit}
          </AppText>
        </View>
      ))}
    </View>
  );
}

/** A name with a value beside it, for reveal lists. */
export function Line({ seat, name, value, tone }: { seat: Seat; name: string; value: string; tone?: string }) {
  return (
    <View style={styles.row}>
      <Avatar name={name} seat={seat} size={26} />
      <AppText variant="small" style={{ flex: 1 }}>
        {name}
      </AppText>
      <AppText variant="small" weight="semibold" color={tone ?? colors.text} tabular>
        {value}
      </AppText>
    </View>
  );
}

export function Wrap({ children }: { children: ReactNode }) {
  return <View style={styles.wrap}>{children}</View>;
}

export const partyStyles = StyleSheet.create({
  gap: { gap: space.md },
});

const styles = StyleSheet.create({
  secret: { gap: space.md, padding: space.lg, borderRadius: radius.xl, backgroundColor: colors.surface, borderWidth: 1 },
  public: { gap: space.sm, padding: space.lg, borderRadius: radius.xl, backgroundColor: colors.surface, borderWidth: 1, borderColor: 'rgba(253,186,116,0.3)' },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: space.xs },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.sm, paddingVertical: 3 },
});
