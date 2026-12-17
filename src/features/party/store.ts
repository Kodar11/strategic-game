import { create } from 'zustand';

/**
 * Party mode's memory, for tonight only: the names typed in (so a second game doesn't need them typed again) and the
 * wins so far. Held in memory while the app is open — nothing about a party is stored on the device or sent anywhere.
 */
interface PartyState {
  players: string[];
  /** Wins tonight, by name. */
  wins: Record<string, number>;
  /** Games finished tonight (ids already counted, so a results screen counts once). */
  counted: string[];
  setPlayers: (players: string[]) => void;
  recordWin: (gameKey: string, winners: string[]) => void;
  resetWins: () => void;
}

export const useParty = create<PartyState>()((set, get) => ({
  players: [],
  wins: {},
  counted: [],
  setPlayers: (players) => set({ players }),
  recordWin: (gameKey, winners) => {
    if (get().counted.includes(gameKey)) return;
    const wins = { ...get().wins };
    for (const w of winners) wins[w] = (wins[w] ?? 0) + 1;
    set({ wins, counted: [...get().counted, gameKey] });
  },
  resetWins: () => set({ wins: {}, counted: [] }),
}));
