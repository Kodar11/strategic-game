import { type ReactNode, createContext, useContext, useId } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';

import { colors, radius, space } from '@/src/theme/tokens';

const Live = createContext(false);

/**
 * True inside a match being played (the table, the guided match): round reveals there play their sound and vibration.
 * A board shown again elsewhere (the final board in the results, a history panel) stays silent.
 */
export const useStageLive = () => useContext(Live);

export function StageLive({ children }: { children: ReactNode }) {
  return <Live.Provider value>{children}</Live.Provider>;
}

/**
 * The surface a match is played on: a softly lit felt in the game's colour that grows to fill the screen, so a short
 * board sits in the middle of a table instead of at the top of an empty page. A board that wants its controls at the
 * bottom uses `flexGrow: 1` on its root and spaces its parts itself.
 */
export function GameTable({ tint = colors.accent, children, style }: { tint?: string; children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const id = useId().replace(/:/g, '');
  return (
    <View style={[styles.table, { borderColor: `${tint}40` }, style]}>
      <Svg style={StyleSheet.absoluteFill} pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        <Defs>
          <RadialGradient id={`felt${id}`} cx="50%" cy="42%" rx="75%" ry="60%">
            <Stop offset="0" stopColor={tint} stopOpacity={0.16} />
            <Stop offset="0.6" stopColor={tint} stopOpacity={0.05} />
            <Stop offset="1" stopColor={colors.bg} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill={`url(#felt${id})`} />
      </Svg>
      <View style={styles.inner}>
        <Live.Provider value>{children}</Live.Provider>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  table: { flexGrow: 1, borderRadius: radius.xl, borderWidth: 1, backgroundColor: colors.bgRaised, overflow: 'hidden' },
  inner: { flexGrow: 1, justifyContent: 'center', padding: space.md },
});
