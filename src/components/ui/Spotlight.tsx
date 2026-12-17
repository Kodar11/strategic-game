import { type ReactNode, createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, type PressableProps, StyleSheet, type View } from 'react-native';
import Animated, { cancelAnimation, useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';

import { type FocusGroup, focusGroup } from '@/src/guide/core';
import { useMotionReduced } from '@/src/utils/feedback';
import { colors } from '@/src/theme/tokens';

/**
 * The guide's spotlight: during an action step, the control that makes the move glows on the real board, so the
 * player never has to match the coach's words to a button.
 *
 * Boards don't know about it. Shared controls (Button, ChoiceTile, Chip) and the few custom targets on boards call
 * `useSpotlight(label, disabled)` with their accessibility label. Outside a guided match there is no provider, so
 * nothing lights up and nothing is measured.
 *
 * A step lists focus groups in order (src/guide/core.ts). The controls that match register here; the first group
 * with a usable (enabled) control is the one that glows — the move's button once it can be pressed, the things to
 * pick before that. Lit controls hand over their view so the guided match can scroll them into sight.
 */

interface Candidate {
  group: number;
  enabled: boolean;
  node: View | null;
}

interface SpotlightValue {
  focus: readonly FocusGroup[];
  active: number;
  set: (key: object, c: Candidate | null) => void;
}

const SpotlightContext = createContext<SpotlightValue | null>(null);

/** Read by the guided match: the views of the controls glowing now. */
export interface SpotlightHandle {
  nodes: () => View[];
}

/** `bind` receives the handle while the provider is mounted (and null after). */
export function SpotlightProvider({ focus, bind, children }: { focus: readonly FocusGroup[] | undefined; bind: (handle: SpotlightHandle | null) => void; children: ReactNode }) {
  const [candidates] = useState(() => new Map<object, Candidate>());
  const [active, setActive] = useState(-1);
  const activeRef = useRef(active);

  const recompute = useCallback(() => {
    let usable = Infinity;
    let any = Infinity;
    for (const c of candidates.values()) {
      any = Math.min(any, c.group);
      if (c.enabled) usable = Math.min(usable, c.group);
    }
    const next = usable !== Infinity ? usable : any !== Infinity ? any : -1;
    if (next !== activeRef.current) {
      activeRef.current = next;
      setActive(next);
    }
  }, [candidates]);

  const set = useCallback(
    (key: object, c: Candidate | null) => {
      if (c) candidates.set(key, c);
      else candidates.delete(key);
      recompute();
    },
    [candidates, recompute],
  );

  useEffect(() => {
    bind({ nodes: () => [...candidates.values()].filter((c) => c.group === activeRef.current && c.node).map((c) => c.node!) });
    return () => bind(null);
  }, [bind, candidates]);

  const value = useMemo<SpotlightValue | null>(() => (focus?.length ? { focus, active, set } : null), [focus, active, set]);
  return <SpotlightContext.Provider value={value}>{children}</SpotlightContext.Provider>;
}

/**
 * For a control: whether it glows now, and `attach` to pass as its outer view's ref. Pass its accessibility label
 * and whether it is disabled.
 */
export function useSpotlight(label: string | undefined, disabled?: boolean): { lit: boolean; attach: (node: View | null) => void } {
  const ctx = useContext(SpotlightContext);
  const group = ctx ? focusGroup(ctx.focus, label) : -1;
  const [key] = useState(() => ({}));
  const [node, attach] = useState<View | null>(null);
  const set = ctx?.set;
  const enabled = !disabled;

  useEffect(() => {
    if (!set || group < 0) return;
    set(key, { group, enabled, node });
    return () => set(key, null);
  }, [set, group, enabled, key, node]);

  return { lit: !!ctx && group >= 0 && group === ctx.active, attach };
}

/**
 * A soft pulsing ring around a lit control. Put it inside the control's outer view (which must not clip), after the
 * control. It never takes touches.
 */
export function SpotlightRing({ lit, radius, inset = -4 }: { lit: boolean; radius: number; inset?: number }) {
  const reduced = useMotionReduced();
  const pulse = useSharedValue(1);
  useEffect(() => {
    if (!lit || reduced) {
      cancelAnimation(pulse);
      pulse.set(1);
      return;
    }
    pulse.set(withRepeat(withSequence(withTiming(0.3, { duration: 750 }), withTiming(1, { duration: 750 })), -1));
    return () => cancelAnimation(pulse);
  }, [lit, reduced, pulse]);
  const style = useAnimatedStyle(() => ({ opacity: pulse.get() }));
  if (!lit) return null;
  return <Animated.View pointerEvents="none" style={[styles.ring, { borderRadius: radius - inset, top: inset, left: inset, right: inset, bottom: inset }, style]} />;
}

const styles = StyleSheet.create({
  ring: {
    position: 'absolute',
    borderWidth: 2,
    borderColor: colors.insight,
    shadowColor: colors.insight,
    shadowOpacity: 0.7,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 0 },
  },
});

/**
 * A Pressable that takes part in the spotlight: a drop-in for the custom targets on boards (a suspect, a wire, a
 * square). It reads its own accessibility label and disabled state. `spotRadius`: its corner radius; `spotInset`: 0
 * for a target that clips its content or sits flush against its neighbours (the ring is drawn inside it).
 */
export function SpotlightPressable({ spotRadius, spotInset = -4, children, ...props }: PressableProps & { spotRadius: number; spotInset?: number }) {
  const { lit: spotLit, attach: spotAttach } = useSpotlight(props.accessibilityLabel, !!props.disabled);
  const ring = <SpotlightRing lit={spotLit} radius={spotRadius} inset={spotInset} />;
  return (
    <Pressable ref={spotAttach} {...props}>
      {typeof children === 'function'
        ? (state) => (
            <>
              {children(state)}
              {ring}
            </>
          )
        : (
            <>
              {children}
              {ring}
            </>
          )}
    </Pressable>
  );
}
