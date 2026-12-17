# Party mode v2: plan

> **Status (2026-12-15): built in one pass, all phases.** 15 games (the 3 originals plus 12). Code: rules in
> `src/party/` (`contract.ts`, `catalog.ts` with the display order, `rules.ts`, `games/*`), screens in
> `src/features/party/` (`PartyTable.tsx` runtime, `Results.tsx`, `registry.tsx`, `boards/*`), routes `app/party/*`.
> Tests: `src/party/__tests__/party-games.test.ts` plays every game to the end at every table size. Decisions taken
> by default: no bot seats, nothing saved if the app closes, no timer. Changes from the table below: Ultimatum is
> 2–8, Liar's Dice 2–6 with 5 dice (2–3 players) or 4, Codebreaker 3–10 with every player giving clues (no teams),
> Gambit is 2 players only. Not yet tested by real people on a phone.

2026-12-15. Goal: Party mode (one phone, passed around) becomes the home of every game worth playing with friends.
Adding a game later means one rules file, one board file and one line in a list. Online rooms come later, in a separate
piece of work, and will reuse the same rules files.

## Where we start

- `app/party/index.tsx`: names (3–10), game picker, start. `app/party/play.tsx`: the three games, hard-coded
  (`isGame`, an if/else per game, one component per game). `src/party/party.ts`: pure rules, tested.
- Reusable already: the hand-off screen (`Turn`), `PassAround`, `Scoreboard`, `End`, the in-memory player list
  (`useParty`). Nothing is stored or sent.
- The arena engines (`src/arena/*`) are **1 player against bots** (`'player' | 'bot'`) and are also used by the
  Tournament, Game of the Week (server replays + SQL ports) and the difficulty tests.

## Key decisions

1. **Don't change the arena engines.** Party games are new seat-based rules modules in `src/party/games/`. They
   reuse the arena's maths and ideas (e.g. `pAtLeast`, `isRaise` from Liar's Dice), the board art and the `kit.tsx`
   parts (`Panel`, `Stepper`). The Tournament, Game of the Week and the bots aren't touched.
2. **One contract, one registry, one table runtime.** The setup screen, play screen, Games-tab card and analytics all
   read the registry. No screen names a game.
3. **Pure rules, seeded randomness, tested with `node --test`.** Each game is tested for every seat, the end
   condition, and **no leaks**: what a public screen gets never contains a seat's secret.

## The contract (`src/party/contract.ts`)

```ts
type Seat = number; // index into the player list

type Step =
  | { kind: 'private'; seats: Seat[] }   // pass the phone: each listed seat acts in secret, in order
  | { kind: 'turn'; seat: Seat }         // one seat acts; its screen is private (hand-off first)
  | { kind: 'table' }                    // everyone looks: a reveal, a discussion, a public vote
  | { kind: 'over' };

interface PartyRules<S, A, O = {}> {
  id: string;
  players: [min: number, max: number];
  options?: O;                           // e.g. length: short | standard
  start(players: string[], options: O, seed: number): S;
  step(s: S): Step;
  validate(s: S, seat: Seat | null, a: A): string | null;
  apply(s: S, seat: Seat | null, a: A): S;   // seat null = a table action
  result(s: S): { standings: { seat: Seat; score: number }[]; headline: string; unit: string };
  recap(s: S, seat: Seat): string[];     // "how you played": 1–3 lines per player
}

interface PartyGameDef {
  rules: PartyRules<any, any, any>;
  title: string; line: string; minutes: string; icon: LucideIcon;
  kind: 'bluff' | 'negotiate' | 'trust' | 'guess' | 'race';
  lesson?: string;                       // "The idea behind it"
  howTo: [string, string, string];       // three-line rules card shown before the first round
  Private: ComponentType<{ state; seat; act }>;  // one seat's secret screen
  Table: ComponentType<{ state; act }>;          // what everyone may see
}
```

`src/party/registry.ts` lists every `PartyGameDef` in display order.

## The table runtime (`src/features/party/PartyTable.tsx`)

Moves the hand-off code out of `play.tsx` and runs any game:

- Reads `step(state)`. `private`/`turn` → "Pass the phone to Asha / everyone else look away / I'm Asha" → the game's
  `Private` screen → blank hand-off again. `table` → the game's `Table` screen. `over` → the shared end screen.
- **Peek**: during table steps, a player can check their own secret (their dice, their role) behind a hand-off.
- **Leave guard** (`src/components/game/LeaveGuard.tsx`) so a back swipe doesn't end a party by accident.
- **End screen**: standings, a "how you played" card per player (from `recap`), Play again (same players, starting
  seat rotates), Change game or players, The idea behind it (lesson link).
- `app/party/play.tsx` shrinks to: look up the game in the registry, render `PartyTable`.

## Setup screen changes (`app/party/index.tsx`)

- Players first, then games. Games that fit the current number of players are shown first; the rest say "needs 4+".
- Allow **2 players** for head-to-head games (Liar's Dice, Ultimatum, Traveler's Dilemma, Gambit).
- Games grouped by kind (Bluff, Negotiate, Trust, Guess, Race) once there are more than ~6.
- First time a game is chosen: the three-line rules card. Afterwards a "How to play" link.
- The Games-tab Party card lists the games from the registry instead of fixed text.

## Games and how each works with a group

| Wave | Game | Players | Group design |
|---|---|---|---|
| 0 | The Traitors, Two-Thirds, The Pot | as today | Moved to the contract with no rule changes; existing tests must pass unchanged |
| 1 | Liar's Dice | 2–6 | Each player rolls in secret (`private`), bids go round the table (`turn`; your screen shows your cup and the bid history), "Liar!" reveals all cups (`table`). Lose a die per lost call; last player with dice wins |
| 1 | Ultimatum | 2–8 | Proposer rotates; proposes a split of the pot to the next player (`turn`); the responder accepts or rejects in secret, then the split is revealed (`table`). Highest total wins |
| 2 | Bluff | 2–6 | Draw tokens and press your luck in secret, claim out loud on the table screen; any player may call |
| 2 | Commons | 3–8 | Everyone secretly chooses a catch (`private`), the lake and catches are revealed (`table`). Whole table loses if the lake collapses |
| 2 | Auction House | 3–6 | Each player sees a private estimate, bids in secret, the winner is revealed with the true value (winner's curse) |
| 2 | Coalition | 3–6 | Players negotiate out loud (`table`, with a timer), then propose and vote on splits in secret |
| 2 | Codebreaker | 4–8, teams | The clue giver sees the targets in secret, says one word out loud; the team picks on the table screen |
| 3 | Saboteur | 4–8 | Secret roles, team picks on the table, mission cards in secret; close to Traitors but with missions |
| 3 | Power Play | 3–6 | Secret roles, claims out loud, challenges on the table |
| 3 | Cooperation | 2–8 | Round-robin pairs choose cooperate/betray in secret; totals and a "who trusted whom" grid at the end |
| 3 | Traveler's Dilemma | 2–8 | Everyone claims in secret; paid by the lowest claim with bonus/penalty |
| 3 | Gambit | 2–4 | Open board: the phone goes round, no secrets, so no hand-off |

Not in Party: Mole, Market Rivals, Hidden Signal, Inspector, Defusal and Last Stand (their play depends on the bots).

## Build order

Each phase ends with `npx tsc --noEmit`, `npx expo lint`, `npm test` and a web check of the full flow.

1. **Phase 0, foundation:** contract, registry, `PartyTable`, Traitors/Two-Thirds/The Pot moved over, setup screen
   reads the registry. No visible change except the end-screen recap and Peek.
2. **Phase 1:** Liar's Dice and Ultimatum, 2-player support, rules cards, Games-tab card from the registry.
   **Test with real friends on a phone before going on.**
3. **Phase 2:** Bluff, Commons, Auction House, Coalition, Codebreaker.
4. **Phase 3:** Saboteur, Power Play, Cooperation, Traveler's Dilemma, Gambit.

## Also covered

- **Analytics**: `party_game_started` / `party_game_finished` with game id, player count and length only. Never
  names. Follows the consent rules in `src/observability`.
- **Monetization**: Party stays free (decided 2026-11-17).
- **Accessibility**: hand-off and secret screens use the existing text-scale cap and screen-reader labels; the secret
  isn't announced until "I'm Asha" is tapped.
- **Online later**: the same rules files run on a server; only the runtime changes (hand-off → network). Nothing in
  this plan blocks it.

## Decisions for the user

1. **Bot seats**: let a bot fill a seat (e.g. 2 friends + 1 bot for a 3-player game)? Adds work in phase 3.
2. **Resume**: if the app is closed mid-party, keep the game on the device (breaks "nothing is stored") or lose it?
3. **Timer** for out-loud phases (Coalition, Codebreaker): optional, off by default?
