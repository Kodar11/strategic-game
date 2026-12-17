import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';

import { isArenaId } from '@/src/arena/core';
import { type GuideId, isGuideId } from '@/src/guide/ids';
import { played, useArenaRecords } from '@/src/features/arena/records';
import { useSeenRules } from '@/src/features/games/seen';

/**
 * Which guided first matches the player has finished or skipped on this device. A device preference like the rules
 * already read (src/features/games/seen.ts): losing it only means being offered a guide again.
 */

const KEY = 'tactiqo/guides/v1';

export type GuideStatus = 'done' | 'skipped';

interface GuidesState {
  status: Partial<Record<GuideId, GuideStatus>>;
  loaded: boolean;
  load: () => Promise<void>;
  /** A finished guide stays finished: skipping it later (from an offer) doesn't overwrite that. */
  mark: (id: GuideId, status: GuideStatus) => void;
  reset: () => Promise<void>;
}

function sanitize(raw: unknown): GuidesState['status'] {
  if (!raw || typeof raw !== 'object') return {};
  const out: GuidesState['status'] = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) if (isGuideId(k) && (v === 'done' || v === 'skipped')) out[k] = v;
  return out;
}

export const useGuides = create<GuidesState>()((set, get) => ({
  status: {},
  loaded: false,
  load: async () => {
    if (get().loaded) return;
    try {
      const raw = await AsyncStorage.getItem(KEY);
      set({ status: { ...sanitize(raw ? JSON.parse(raw) : {}), ...get().status }, loaded: true });
    } catch {
      set({ loaded: true });
    }
  },
  mark: (id, status) => {
    if (get().status[id] === 'done') return;
    const next = { ...get().status, [id]: status };
    set({ status: next });
    AsyncStorage.setItem(KEY, JSON.stringify(next)).catch(() => undefined);
  },
  reset: async () => {
    set({ status: {}, loaded: true });
    await AsyncStorage.removeItem(KEY).catch(() => undefined);
  },
}));

export const GUIDES_KEY = KEY;

/** Loads everything `useGuideNeeded` reads. Safe to call often. */
export function loadGuideInputs() {
  void useGuides.getState().load();
  void useArenaRecords.getState().load();
  void useSeenRules.getState().load();
}

/**
 * Whether this game's guided first match should start on its own: the player has never finished or skipped it, and
 * has never played the game on this device (players from before guides existed aren't sent back to a tutorial).
 * `ready` is false until every store it reads has loaded — decide nothing before then.
 */
export function useGuideNeeded(id: GuideId | null): { ready: boolean; needed: boolean } {
  const g = useGuides((s) => (id ? s.status[id] : undefined));
  const gLoaded = useGuides((s) => s.loaded);
  const arenaPlayed = useArenaRecords((s) => (id && isArenaId(id) ? played(s.games[id]) > 0 || !!s.coached[id] : false));
  const aLoaded = useArenaRecords((s) => s.loaded);
  const seen = useSeenRules((s) => (id && !isArenaId(id) ? !!s.seen[id as keyof typeof s.seen] : false));
  const sLoaded = useSeenRules((s) => s.loaded);
  if (!id) return { ready: true, needed: false };
  const ready = gLoaded && aLoaded && sLoaded;
  return { ready, needed: ready && !g && !arenaPlayed && !seen };
}
