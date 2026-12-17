# Product decisions log

Ideas we have already weighed, so nobody proposes them again without new evidence.

**For agents and contributors:** read this file before suggesting any new feature, mode, game or product change.

- If an idea is listed as **Rejected**, don't suggest it again. The exception is when the "Revisit if" condition has clearly come true; then say so and quote the entry.
- If it's **Postponed**, suggest it only when its trigger has been met.
- When the user rejects, postpones or reshapes an idea, add a row here in the same turn.
- Keep each row to one line. Dates are absolute (YYYY-MM-DD).

Status words: **Rejected** (not doing it) · **Accepted** (agreed, not built yet) · **Postponed** (maybe later, after a trigger) · **Reshaped** (done, but differently from how it was first pitched) · **Open** (waiting for the user to decide).

---

## Rejected

| Idea | Why not | Date | Revisit if |
|---|---|---|---|
| Share cards / image cards of results | The audience shares little; not worth the build | 2026-11-08 | Analytics show players already share text results often |
| "Call your shot" (predict your own next move) | Too much for players; adds friction to every match | 2026-11-08 | — |
| Real-time multiplayer, chat, friends lists | Moderation and infrastructure cost, unproven demand. Party mode and The Crowd cover the social need | 2026-11-05 | Strong retention plus repeated requests for online play |
| LLM-generated feedback, content or opponents | Cost and accuracy risk; deterministic, tested reflections are a strength | 2026-11-05 | — |
| "Brain score", IQ-style or cognitive-benefit claims | Legal risk (FTC vs Lumosity) and off-thesis. Profiles describe habits, never ability | 2026-11-05 | — |
| Email/password or OTP sign-in | Google plus guest mode covers it; one less attack surface | 2026-11-05 | A real market without Google accounts |
| Ads | The monetization model is a freemium subscription with no ads. Re-confirmed 2026-11-17 on premium feel alone | 2026-11-07 | — |
| Lifetime as a standing paywall option (~₹2,499) | Replaced by a launch-only Founder pass (see Postponed: Paywall) that includes all current and future Pro features, except any feature with ongoing per-use cost, which would be a separate add-on | 2026-11-17 | — |
| A separate "Read Rush" mode | Folded into Daily as a third format instead (see Reshaped) | 2026-11-09 | — |
| The Gauntlet as its own top-level mode | Lives inside the Tournament instead (see Reshaped) | 2026-11-09 | — |
| Copying scripts, characters or scenes from films, games or Nicky Case's work | Copyright. Stories and modes are original works that are only inspired by those sources | 2026-10-30 | — |
| Mixkit stock music | Its licence excludes video games; Story music is composed in code | 2026-10-30 | — |
| "Ghost" opponents built from real players' recorded play | Too much for what it adds; the bots and The Crowd are enough | 2026-11-09 | — |
| Story Three "The Market Square" (rule-maker story from McAdams' *Game-Changer*) | The user wants the book in lessons only, with no new story | 2026-12-15 | — |
| Game-Changer game variants (Commons "Harbour rules", Market "Posted prices", "what rule would change this game?" debrief lines) | No game changes needed for the book; it goes into lessons only | 2026-12-15 | — |
| Improving the current one-screen Host onboarding step by step | The user wants it thrown out and rebuilt from scratch as the best possible first session, not patched | 2026-11-09 | — |

## Accepted (agreed, not built yet)

| Idea | What was agreed | Date |
|---|---|---|
| Spaced review through Daily (was Postponed until Daily usage data) | Brought forward by the user: past mistakes come back in Daily so players can see and fix them; part of the core-loop rethink. Built 2026-12-17 (uncommitted, web-checked, not on a device): insights missed in a match come back as step 1 of the Daily Five (1 → 3 → 7 → 21 days) | 2026-12-17 |
| Strategy Puzzles ("find the best move" from engine positions) | Accepted as a Daily format, as the log already planned; part of the core-loop rethink. Built 2026-12-17 (uncommitted, web-checked, not on a device): generated from Read Rush kinds and each insight's check question, inside the Daily Five | 2026-12-17 |
| Puzzle rating (one number that moves after every puzzle, chess-style) | Accepted by the user; also sets puzzle difficulty. It shows progress in the app, never intelligence, ability, IQ or brain claims. Built 2026-12-17 (uncommitted, web-checked, not on a device): Elo, starts at 1000, no leaderboard | 2026-12-17 |
| Daily Five (a 5-minute daily set: a past mistake, predict, best move, trap, Crowd question) | Accepted as a combination, not a replacement: the Five lives inside Daily alongside Read Rush, Challenge and Crowd, and connects them to past mistakes, traps and visible improvement. Content must not need hand-making every day. Built 2026-12-17 (uncommitted, web-checked, not on a device): app/daily/five.tsx; today's Challenge/Crowd/Rush is step 5; counts for the Daily streak | 2026-12-17 |
| Short weekly report (about 3 lines on Sunday) | Accepted instead of the monthly report for now (the Monthly decision report stays postponed). Built 2026-12-17 (uncommitted, web-checked, not on a device): a "Your week" card on Home on Sundays | 2026-12-17 |
| Games first, lessons parallel (replaces the earlier "one path" idea of mixing lessons into the Tournament) | Reshaped by the user: games plus their after-game review are the main way to learn; the Tournament stays the roadmap of which games to play; lessons stay a separate, secondary course and are not mixed into the game loop, because lesson ideas do not map evenly onto games (some lessons would be recommended again and again, others never) | 2026-12-17 |
| Lesson notes on the lesson card (next to Start/Replay): a one-line description, the final takeaway and the key points to remember | Built 2026-12-17 (uncommitted): finished lessons show a Notes button that opens "The big idea" and "Remember"; hidden before finishing so it doesn't give the lesson away | 2026-12-17 |
| Tournament key card earned by playing, not by lessons | Built 2026-12-17 (uncommitted): the key card and the 3-question check screen are gone; the duel opens once the stage's other matches are cleared; the stage shows its lessons as optional ("Want the theory?") | 2026-12-17 |
| A full after-game loop for every game (lose → review: where it turned and what would have worked → rematch), like chess game analysis | Accepted by the user for all games, inside and outside the Tournament. Builds on the existing Game Review (key decision plus a real replayed "what if"). The user notes it does not by itself connect lessons and games. Built 2026-12-17 (uncommitted, web-checked, not on a device): an insight card on every result screen, the turning point free in Game Review, and "Replay from move N" (practice, nothing recorded) in practice matches | 2026-12-17 |
| Learning loop build (Phases 2–4): the 17 decisions in docs/LEARNING_LOOP_PLAN.md section 4 | The user accepted every recommendation and asked for it built in one go, with as little wording as possible. Built 2026-12-17 (uncommitted, web-checked, not on a device): see the plan's status line | 2026-12-17 |
| Guided first match (one shared engine plus a script for each game) | Chosen over a passive demo. Covers all 23 games, not just a pilot. Starts the first time a player opens each game, not during onboarding, and can be skipped or replayed. Teaches how to play, never the winning strategy. Setup is scripted. 3–5 pauses in 60–90 s, where only the move being taught can be tapped, then the player finishes freely against the easiest bot. Practice only: it doesn't count toward stats, rating, mastery or rewards. Free and offline. Starts on its own only for games a player has never played. In Daily, Tournament and Party it is offered first, with a Skip button. Records whether it was finished or skipped. Build order changed by the user: all 23 games built at once on a consistent style, to be tuned after testing (built 2026-12-17, not yet tested on a device) | 2026-12-17 |
| Match screens that feel like a game, not a form: a full-screen "game table" (opponent face and score bar on top, the table filling the middle, controls at the thumb), history moved into a pull-up panel, fewer words, light animation + sound + vibration, an end-of-match banner | Accepted by the user with all five parts and built in one go, with RPS/Split or Steal/Liar's Dice rebuilt as pilots (then every other board and the Cooperation screen the same day; RPS gets a "Rock… Paper… Scissors… Shoot!" hand-shake). Must not crowd the guided first match. Built 2026-12-17 (uncommitted, not on a device) | 2026-12-17 |
| Each game's own look: "one house, many rooms". The frame (top bar, score bar, buttons, type, results) and the meaning colours (blue you, orange rival, green good, red bad) stay the same in every game; each game gets its own table surface, rim and quiet motif, never used for meaning | Accepted over fully separate styles per game (brand blur, 23 looks to maintain) and one identical look (monotonous). Piloted on RPS (chalkboard), Split or Steal (game-show stage with chasing bulbs), Liar's Dice (tavern table); rooms live in src/components/game/stage/rooms.tsx. 2026-12-18: the user tried the pilots and rejected them: separate surface colours (slate, purple, wood) made it look like a different app. Replaced by the row below | 2026-12-17 |
| Each game's own look, take 2: "same table, different props". Every game keeps the app's navy table; a game adds only its colour as the table light and rim, a marked-out board, and its own objects drawn faintly at the edges in the app's icon style | Agreed 2026-12-18 after the user rejected the separate-surface rooms. Piloted on RPS (fists, hands, scissors), Split or Steal (handshakes, coins, swords), Liar's Dice (dice); src/components/game/stage/rooms.tsx. The user approved the pilots and it was extended to all 23 games the same day (Cooperation included) | 2026-12-18 |

## Postponed

| Idea | Why not now | Date | Trigger to revisit |
|---|---|---|---|
| Guided match: "Learn by playing" in the in-match rules sheet, and a per-step analytics event to see where players drop out | The user chose to do the spotlight, "What happened" line and auto-scroll first | 2026-12-17 | The user has tested the spotlight pass on a device |
| "Seen on screen" movie moments in lessons (Dark Knight ferries, A Beautiful Mind, Dr. Strangelove…) | Few players would engage with it yet | 2026-11-09 | Lesson completion data shows the abstract lessons losing players |
| Paywall / billing (RevenueCat; prices revised 2026-11-17: India ₹249/mo + ₹1,499/yr, US/UK/EU $7.99/mo + $49.99/yr, mid tier ~$2.99/mo + $19.99/yr; 7-day trial on yearly only; time-limited Founder lifetime ₹3,999 / $99.99 at launch). 2026-11-17 build plan accepted: build now behind a server on/off switch (Supabase, default off, tester allowlist); Google sign-in required to buy; test ladder ending in Play internal track + license testers; RevenueCat = revenue truth, PostHog = consented behaviour (no RevenueCat→PostHog integration); 7-day no-questions refund once per account, refund-and-revoke; no grandfather pass (no existing players). Also accepted 2026-11-17: Party mode, Daily, Crowd, GOTW free; Tournament first 2 stages free; Game Review 1/day free; paywall only on locked tap, after lesson 5 win, or from Settings/badge, max once/day unprompted; switch remembers last value, off if never fetched; set up Play merchant profile first; override prices for India, mid tier, low tier; Founder pass sold 60 days from public launch with visible end date, never again; 7-day trial once per Google account ("never had any subscription" eligibility in Play), no extra device tracking (second Google accounts accepted). Also accepted 2026-11-17: lapsed Pro keeps all progress and finished lessons stay replayable, only new Pro play locks; monthly→yearly immediate with time credit, yearly→monthly at renewal; Play pause off; win-back offers postponed; support email on own domain shown in Settings | Decided but not built: public switch-on waits for retention evidence | 2026-11-07 | D7 retention around 15% or more (see memory: monetization decision) |
| Online play: private rooms (invite code) and public matchmaking | New, unfamiliar games and shy, low-chat players; public queues need many players online at once plus moderation; Party mode, bots and The Crowd cover playing with others. A cheap async "challenge a friend" link (same seed, compare results) is the first step if wanted | 2026-12-15 | Party mode is used a lot, players keep asking for online play, and day-30 retention is healthy. Then private rooms first; public matchmaking only once there are enough players online at once |
| Billing setup and testing (Play products, RevenueCat key, billing migration + webhook deploy, APK purchase test) | Still in closed testing with more features coming; billing code (built 2026-11-17) stays in the app with the switch off, so the app is tested as fully free | 2026-12-15 | Feature work for launch is done (expected January 2027) |
| Merging the Weekly screens (Past weeks into the leaderboard; Hall of Fame vs Champions overlap) | Small cleanup; the area already feels like one place | 2026-11-09 | Next time the Games tab or leaderboards are touched |
| Illustrated rival portraits | Code-drawn cast portraits are good enough for launch | 2026-11-08 | Budget for an illustrator |
| Hindi localization | Wire i18n only when the content pipeline is stable | 2026-11-05 | Content stops changing weekly |
| Decision journal (log a real-life decision, revisit it later) | Unknown value; needs user interviews first | 2026-11-05 | Interviews show demand |
| Monthly decision report | Belongs with Pro; needs retention cohorts first | 2026-11-05 | Billing is live |
| Seeded lesson replays (re-rolled payoffs) | Needs a solver per lab; medium maintenance | 2026-11-05 | Lesson replay events show demand |
| Sign in with Apple and an iOS launch | Android first | 2026-11-05 | Android launch is stable |
| Crash reporting SDK (Sentry) | Privacy policy must change first | 2026-11-04 | Policy updated |
| Stag Hunt variant / Split or Steal horizon change | Classic games have SQL ports for Game of the Week; rule changes ripple into the server | 2026-11-04 | A server rules-version bump is planned anyway |
| Read Rush leaderboard | Questions are generated on the device, so scores can't be verified by the server | 2026-11-09 | Server-side question generation |
| Tournament Season 2 | Mid-match resume, balance and rival mastery come first | 2026-11-09 | Those three are done |
| New classic games (Colonel Blotto, Dollar Auction) | Library size isn't the bottleneck; later, likely with Season 2 | 2026-11-09 | Season 2 planning |

## Reshaped (done, but not as first pitched)

| Pitched as | What we did instead | Why | Date |
|---|---|---|---|
| Play with friends online and offline (2026-12-15) | Party mode v2 first: one seat-based contract and runtime, 15 pass-the-phone games (Liar's Dice, Traitors, Codebreaker, Bluff, Saboteur, Power Play, Coalition, Two-Thirds, Ultimatum, Auction House, Pot, Commons, Traveler's Dilemma, Cooperation, Gambit), a results screen with per-player recaps and tonight's wins. Defaults chosen without asking: no bot seats, nothing saved if the app closes, no timer | Real people add the most to bluffing, negotiation and hidden-role games; one phone needs no servers or moderation. Online rooms stay postponed (see Postponed) | 2026-12-15 |
| The Crowd as its own daily game | One Daily slot that rotates: a published Challenge wins; otherwise Wed/Sun are Crowd days and other days are Read Rush | Avoids running out of questions and avoids monotony; the day is never empty | 2026-11-09 |
| A full "How you play" profile | A small card on the existing Strategic Thinking Profile: one sentence and chips, with the evidence folded | The profile was already good; the default view stays glanceable | 2026-11-09 |
| The Gauntlet as a separate mode | Inside the Tournament, opening when the season is cleared | Fewer modes; it gives finished players a reason to return | 2026-11-09 |
| Merging Practice and Checkpoints into lessons | Left as is: lesson completion already offers that lesson's practice and checkpoint | Already merged in effect | 2026-11-09 |
| Locking most games for newcomers | 8 starter games shown first; the full library opens after a Tournament win or with "Show all". Nothing is locked | No dead ends from lessons, links or the Tournament | 2026-11-09 |
| Two Ultimatum games in the library | One listed (The Ultimatum Game); the quick classic is reached from its setup screen and still used by Game of the Week and the Tournament | Less clutter, no broken records or server rules | 2026-11-09 |
| Anonymous accounts | Google sign-in plus guest mode | Real accounts for Daily, the weekly game and progress sync | 2026-11-04 |
| Rebalance Market (~1 % scripted win rate) and Power Play (~7 %) | Rules kept: the low numbers come from scripted players who ignore the board. A player who reads each round wins Market 86–95 % at every level; a card-counter wins Power Play 41–47 %. A difficulty test (src/arena/__tests__/difficulty.test.ts) now guards every game | The real problems were elsewhere | 2026-11-09 |
| Mole: weaker evidence on Hard | Hard already had it (since 2026-11-04); Easy now gets clearer evidence (camera +8 points, nervous 85 %), so the levels go 90 / 79 / 62 % for exact reasoning | Easy and Normal were identical | 2026-11-09 |
| Difficulty inversions found by the new test | Ultimatum Game: Hard Investor/Banker offers capped at Normal's. Coalition: Easy bots invite you when they can. Saboteur: no loyal slips on Easy, Easy Planner/Investigator jam like Normal | For the same player, Hard was easier than Normal (or Normal than Easy) | 2026-11-09 |
| Persona mastery (audit idea) | Three stars per rival per game (beat, beat on Hard, name it in a mystery match), each opening one dossier page; device-only, nothing locked, no paywall | Simple replay goals without new games | 2026-11-09 |
| Mid-game resume | Every device match is saved after each move (seed + moves, replayed on return) for 24 h, one per game and context; Continue/Discard on the game screen; no prompt | The OS closing the app lost the match | 2026-11-09 |

## Open (waiting for the user)

| Question | Options | Raised |
|---|---|---|
| Analytics consent default | On with a disclosed opt-out (current code) or off until asked | 2026-11-05 |
| PostHog data on account deletion | Keep pseudonymous data, or delete it through an Edge Function and queue (built, not deployed) | 2026-11-05 |

---

The full Tournament spec, with its 44 decisions, is in the Tournament artifact linked from memory (`tournament-mode-decisions`). Big audits live in `docs/MASTER_PRODUCT_AUDIT_V2.md` (section O lists what to defer).
