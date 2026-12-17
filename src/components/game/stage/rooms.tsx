import { useEffect, useState } from 'react';
import { StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';

import {
  Anchor,
  Banknote,
  Binoculars,
  Bomb,
  ChessKnight,
  ChessPawn,
  ClipboardCheck,
  Coins,
  Compass,
  Crosshair,
  Crown,
  Dice1,
  Dice2,
  Dice3,
  Dice4,
  Dice5,
  Dice6,
  Drama,
  Droplets,
  Eye,
  Fish,
  Flag,
  Flame,
  Footprints,
  Gavel,
  Gem,
  Hand,
  HandCoins,
  HandFist,
  Handshake,
  Hash,
  KeyRound,
  Landmark,
  Link2,
  Lock,
  Luggage,
  type LucideIcon,
  Megaphone,
  Package,
  Plane,
  Rabbit,
  Radio,
  Rocket,
  Scale,
  ScanSearch,
  Scissors,
  Shield,
  ShieldAlert,
  Store,
  Sword,
  Swords,
  Tag,
  Target,
  TreePine,
  TrendingUp,
  Unlink,
  UserSearch,
  VenetianMask,
  Vote,
  Wrench,
  Zap,
} from '@/src/components/ui/icons';
import { radius } from '@/src/theme/tokens';
import { useMotionReduced } from '@/src/utils/feedback';

/**
 * Same table, different props. Every game is played on the app's own navy table; a game with a room adds only its
 * props: its colour as the light on the table, a marked-out board, and its own objects drawn faintly around the edge in
 * the app's icon style. No new surface colours (a trial of separate slate, purple and wood tables read as another app,
 * see docs/DECISIONS.md), and nothing here carries meaning, so the blue-you, orange-rival colours stay untouched.
 */
export type Room = { props: readonly LucideIcon[] };

const ROOMS: Record<string, Room> = {
  rps: { props: [HandFist, Hand, Scissors] },
  'split-steal': { props: [Handshake, Coins, Swords] },
  'liars-dice': { props: [Dice5, Dice2, Dice6, Dice3, Dice1, Dice4] },
  // Classic games
  'two-thirds': { props: [Target, Hash, Crosshair] },
  ultimatum: { props: [Coins, Scale, HandCoins] },
  'stag-hunt': { props: [Footprints, TreePine, Rabbit] },
  // Arena games
  cooperation: { props: [Handshake, Link2, Unlink] },
  'ultimatum-game': { props: [Banknote, Scale, HandCoins] },
  auction: { props: [Gavel, Package, Tag] },
  market: { props: [Store, Tag, TrendingUp] },
  signal: { props: [Radio, Rocket, Megaphone] },
  mole: { props: [VenetianMask, UserSearch, Binoculars] },
  commons: { props: [Fish, Droplets, Anchor] },
  coalition: { props: [Vote, Landmark, Handshake] },
  inspector: { props: [ClipboardCheck, ScanSearch, Eye] },
  travelers: { props: [Luggage, Plane, Compass] },
  saboteur: { props: [Wrench, ShieldAlert, Flag] },
  bluff: { props: [Drama, Gem, Megaphone] },
  defusal: { props: [Bomb, Scissors, Zap] },
  'power-play': { props: [Crown, Shield, Sword] },
  'last-stand': { props: [Flame, TreePine, Droplets] },
  codebreaker: { props: [KeyRound, Lock, Hash] },
  gambit: { props: [ChessKnight, ChessPawn, Flag] },
};

export const roomFor = (game: string | undefined): Room | null => (game ? (ROOMS[game] ?? null) : null);

/** Where the props lie: down the two edges, clear of the middle where the board's own objects sit. x, y as fractions. */
const SPOTS = [
  { x: 0.08, y: 0.1, size: 26, rotate: -14 },
  { x: 0.92, y: 0.16, size: 22, rotate: 12 },
  { x: 0.06, y: 0.36, size: 20, rotate: 10 },
  { x: 0.93, y: 0.4, size: 26, rotate: -10 },
  { x: 0.09, y: 0.62, size: 24, rotate: 16 },
  { x: 0.91, y: 0.64, size: 20, rotate: -6 },
  { x: 0.07, y: 0.88, size: 20, rotate: -18 },
  { x: 0.93, y: 0.9, size: 24, rotate: 8 },
] as const;

/** The props layer: a marked-out board and the game's objects, drifting very slowly. Behind the board, no touches. */
export function RoomProps({ room, tint }: { room: Room; tint: string }) {
  const [size, setSize] = useState({ w: 0, h: 0 });
  const reduced = useMotionReduced();
  const drift = useSharedValue(0);
  useEffect(() => {
    if (reduced) return;
    drift.set(withRepeat(withTiming(1, { duration: 6000, easing: Easing.inOut(Easing.sin) }), -1, true));
  }, [reduced, drift]);
  const float = useAnimatedStyle(() => ({ transform: [{ translateY: -3 + 6 * drift.get() }] }));
  const onLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    if (Math.abs(width - size.w) > 1 || Math.abs(height - size.h) > 1) setSize({ w: width, h: height });
  };
  return (
    <View onLayout={onLayout} style={StyleSheet.absoluteFill} pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      <View style={[styles.board, { borderColor: `${tint}26` }]} />
      {size.w > 0 ? (
        <Animated.View style={[StyleSheet.absoluteFill, float]}>
          {SPOTS.map((s, i) => {
            const Icon = room.props[i % room.props.length];
            return (
              <View key={i} style={{ position: 'absolute', left: s.x * size.w - s.size / 2, top: s.y * size.h - s.size / 2, transform: [{ rotate: `${s.rotate}deg` }], opacity: 0.13 }}>
                <Icon size={s.size} color={tint} strokeWidth={1.5} />
              </View>
            );
          })}
        </Animated.View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  board: { position: 'absolute', top: 6, left: 6, right: 6, bottom: 6, borderRadius: radius.lg, borderWidth: 1 },
});
