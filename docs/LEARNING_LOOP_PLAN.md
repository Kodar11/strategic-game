# Learning loop plan: Phases 2–4 in one build

Status: **built 2026-12-17, uncommitted.** The user accepted all 17 recommendations in section 4. Checked: typecheck,
lint, the full test suite, and a web build (Daily Five, Home, Profile, an insight card and a replay from a move).
Not yet checked: a real device, an arena game's replay in the browser, and the Sunday report on a Sunday.

Where it lives: `src/insights/` (catalogue of 69 insights, detection, states and schedule, puzzles and rating),
`src/features/insights/` (store `tactiqo/insights/v1`, the result-screen card, Profile/Home/game-screen parts),
`app/daily/five.tsx`, and the replay-from-move wiring in `app/games/play.tsx`, `app/arena/play.tsx` and
`src/features/arena/ui/CooperationMatch.tsx`. Device-only for now: not synced to the account.

## 1. The goal in one paragraph

Players should learn something real every time they open the app, whether they have 5, 10 or 20 minutes, see that
they are improving, and have a reason to come back tomorrow. Games (with the Tournament as the roadmap) are the main
way to learn; lessons stay an optional, parallel course (see `DECISIONS.md`, 2026-12-17). This build adds the missing
loop on top of what exists: **play → see where it turned → name the idea → try again → prove it later**.

## 2. What we reuse (most of the foundation exists)

| Need | Already in the app | Where |
|---|---|---|
| "Where did it turn, and what would have happened instead" | Game Review: exact replays with real "what if" results, 13 games (5 classic + 8 Arena) | `src/review/review.ts`, `src/features/review/GameReview.tsx` |
| Spotting a specific moment or habit in a match | Post-game reflections: 4–6 rules per game, all 23 games | `src/reflections/` |
| Rebuilding any position of a match | Mid-match resume: seed + moves, replayed | resume feature (`src/features/resume`) |
| Generated, one-right-answer puzzles | Read Rush: 6 puzzle kinds from a date seed, checked by tests | `src/daily-mix/rush.ts` |
| A daily place, a streak, reminders | Daily (Challenge / Crowd / Read Rush), streak, local reminders | `src/features/daily*`, `src/features/reminders` |
| Elo maths | The Tournament's Strategist rating | `src/tournament/progress.ts` |
| Profile cards | Tournament card, play style, learning progress, game record | `app/(tabs)/profile.tsx` |
| Teaching a new game | Guided first match (committed, v2) | `docs/DECISIONS.md` |

What's new is one shared idea, the **insight**, and the screens that use it.

## 3. The design

### 3.1 The spine: insights

An **insight** is one game-specific lesson in one sentence, such as *"Bluff: confidence isn't evidence."* Each game
gets 3–4 of them (about 80 across 23 games), written by us and stored as data.

```
Insight { id, game, title, line, why, lesson?: { id, step? } }
```

- **Detected in play:** each insight names the reflection rules (and, for reviewable games, the review's key-step
  pattern) that show it was **missed** or **used** in a match. Detection is deterministic, read from the match record,
  and tested per game, as reflections are today.
- **Its state is derived, never stored:** an append-only log of `{ insight, kind: 'missed' | 'used', at, source }`
  events. A pure function turns the log into a state:
  - **Spotted:** missed at least once, not proven yet.
  - **Proven:** used correctly after it was spotted (in a match or a puzzle).
  - **Mastered:** proven on 3 different days.
  - **Rusty:** proven or mastered, but not used for longer than its review interval (section 3.4).

### 3.2 The after-game loop (every game)

The result screen gets one new card above the existing review and debrief, **Your turning point**:

1. **What happened:** "Round 6: you trusted a cheap signal."
2. **The insight:** its title and one line, marked *new* the first time it's spotted.
3. **Buttons:** **Rematch** (same opponent, new seed) · **Replay from round 6** (reviewable games only, practice,
   counts for nothing) · **Learn why** (only when the insight maps to a lesson section).
4. After a **win**, the card turns into **Insight proven** when a spotted insight was used.

Games without Game Review (Mole, Codebreaker, Gambit, Bluff, Saboteur and others) still get the card from reflection
rules, with Rematch but no Replay from a moment.

Every session ends with **Today you learned:** the insight from the most recent match, also shown on Home until midnight.

### 3.3 Progress you can see

- **Profile:** a new **Insights** card: *"14 proven · 3 mastered · 2 rusty"*, plus a per-game list (*"Bluff 2/4"*).
  Tapping an insight shows its line, why it works, your own moment ("Dec 3, Market Rivals"), and its state.
- **Game screens:** the setup screen shows that game's insights as dots (spotted / proven / mastered).

### 3.4 Spaced review

A pure scheduler over the insight log. After a miss, the insight is due the next day. After each correct use, the
interval grows: 1 → 3 → 7 → 21 days. Mastered insights come back every 21 days, and miss one and they're rusty again.
The Daily Five uses the scheduler; nothing else nags.

### 3.5 Puzzles and the puzzle rating

- **Generated only, so no daily writing:**
  1. the six Read Rush kinds (next, never, reply, stable, odds, guess) with a difficulty level added, and
  2. **insight puzzles:** a position cut from a seeded bot-vs-bot match where one insight decides the answer, with the
     right answer computed by the same rollouts Game Review uses. Each generator states which insight it tests and
     is checked by tests for one right answer.
- **Puzzle rating:** Elo against the puzzle's difficulty rating. It starts at 1000 and every puzzle moves it (+/−
  shown), which also picks the next puzzle's difficulty. It's separate from the Tournament's Strategist rating. Words
  in the app: "puzzle rating" and "your progress". Never intelligence or ability (see `DECISIONS.md`).

### 3.6 The Daily Five (inside Daily, next to what's there)

| # | Step | Source | Time |
|---|---|---|---|
| 0 | Yesterday's result (Crowd answer or yesterday's score) | existing Daily data | 10 s |
| 1 | **Fix a mistake:** a puzzle on your most overdue insight | spaced review + insight puzzles | 60 s |
| 2 | **Read:** what does this opponent do next? | Read Rush kinds | 45 s |
| 3 | **Best move** | insight puzzles | 60 s |
| 4 | **The trap:** a puzzle where the tempting answer is wrong | insight puzzles marked `trap` | 45 s |
| 5 | **Today's rotating item:** published Challenge, otherwise Crowd (Wed/Sun), otherwise a 3-question Read Rush | existing rotation | 30–60 s |
| ★ | Summary: rating change, insights proven, **Today you learned**, tomorrow's hook | — | 20 s |

New players with no mistakes yet get a beginner puzzle in step 1. Steps 2–4 come from the date's seed plus the
player's rating band, so each day is fixed for a given player (reopening shows the same set). The full Read Rush,
Challenge and Crowd screens stay as they are.

### 3.7 The weekly report

On Sundays, a three-line card on Home (and kept on the Profile): *insights proven this week · puzzle rating change ·
one habit fixed (an insight that went from spotted to proven)*. It's built from the logs above and replaces the idea
of a monthly report for now.

## 4. Decisions, with recommendations

| # | Decision | Recommendation | Why |
|---|---|---|---|
| 1 | What is the first screen? | **Keep Home as it is**, with the Tournament on top. Add a **Daily Five card** as the first item of the existing Daily section, and the **Today you learned** line under it. No tab or screen restructure. | The Tournament is the roadmap and it works; moving things around costs a lot and fixes nothing in the loop. |
| 2 | How the Five combines with today's Daily | The Five is a new entry in Daily. Its last step is **today's rotating item** (Challenge / Crowd / mini Read Rush). The full Read Rush and the other screens stay. | That's the "combination, not replacement" the user chose; one daily session covers everything. |
| 3 | How many insights per game, and who writes them | **3–4 per game (about 80),** written by us from the existing reflection rules, reviewed by the user before release. | Enough to feel like progress per game; few enough to write well. |
| 4 | Games without Game Review (about 10) | Turning point card from reflection rules, plus Rematch. **No** Replay from a moment. | Their decisions are deductions or boards, so there's no fair "other move". |
| 5 | Replay from a moment | Yes for the 13 reviewable games. **Practice only:** it never counts for Tournament, stats, rating or insights proven. | Fair records; a replay is for understanding. |
| 6 | Game Review's paywall (currently 1 free a day, behind the off billing switch) | **Make the turning point card and insights always free.** Keep the full move-by-move review as the Pro part. | The core loop can't be rationed; changes the 2026-11-17 paywall rule, so it needs the user's yes. |
| 7 | "Learn why" links to lessons | Only where an insight truly matches a lesson section; otherwise no link. Never required. | Consistent with games-first; avoids recommending the same lesson again and again. |
| 8 | Insight states shown to players | **Spotted → Proven → Mastered**, plus **Rusty**. | Three words anyone understands; "learned" is too vague to measure. |
| 9 | Review intervals | 1 → 3 → 7 → 21 days; **at most 1 review step per Five** (step 1). | Keeps the Five at 5 minutes; review never takes over. |
| 10 | Same puzzles for everyone, or personal? | **Personal:** date seed + rating band (3 bands). Step 5 (the rotating item) stays the same for everyone. | Adaptive difficulty needs personal sets; the Crowd and Challenge keep the shared moment. |
| 11 | Puzzle rating details | Start at 1000, Elo with K=32 (K=48 for the first 20 puzzles), puzzles from 600 to 2000. Shown as a number plus this week's change. **No leaderboard.** | Puzzles are generated on the device, so scores can't be verified (same reason the Read Rush leaderboard is postponed). |
| 12 | Where new data lives | **On the device first** (AsyncStorage, like Daily mix and the Tournament), included in guest → account handover. Server sync after the test. | Ships faster, works offline; no migration needed to test. Risk: reinstalling loses insights until sync exists. |
| 13 | Streak | Finishing the Five counts for the **existing** Daily streak. No second streak. | One habit to keep, not two. |
| 14 | Notifications | No new notification. Change the existing daily reminder's copy to the hook ("1 mistake ready for a rematch", "The Crowd answered"). | More relevant, not more frequent. |
| 15 | Free or Pro | **The whole loop is free:** turning point, insights, Five, rating, weekly report. Pro keeps the extras it already has. | The loop is the retention engine; billing waits for retention anyway. |
| 16 | Analytics | Add events now (off by default, like all PostHog): `turning_point_shown`, `rematch_started`, `replay_from_moment`, `insight_state_changed`, `daily_five_started/finished`, `puzzle_answered`, `weekly_report_viewed`. | The 5-person test and later cohorts need them. |
| 17 | The test | An EAS internal build for the user plus about 5 testers, for 7 days. Success: most finish 4+ Fives in the week, and can name one insight they learned. | It answers "is it fun and do they learn" before more is built. |

## 5. Build order (one build, in this order)

Each step leaves the app working, so the build can stop at any line and still ship.

1. **Insight model and log:** types, the pure state and scheduler functions, storage, tests. *(no UI)*
2. **Insight catalogue:** about 80 insights with detectors that reuse reflection rules and review steps; a test per
   game that each detector fires on a scripted match. **The user reviews the wording here.**
3. **Turning point card** on every result screen (classic, Arena, Cooperation): Rematch, Replay from a moment, Learn
   why; **Today you learned** on Home.
4. **Profile Insights card** and insight detail; insight dots on game setup screens.
5. **Puzzle engine:** difficulty for the Read Rush kinds, insight puzzle generators, a one-right-answer test for each.
6. **Puzzle rating:** Elo and puzzle selection by band; tests.
7. **Daily Five screen** and its card in Daily; streak hookup; reminder copy.
8. **Weekly report** card.
9. **Analytics events, docs** (this file becomes the reference), decisions log, full test pass and web check.
10. **Test build** for the 7-day test.

**Rough size:** steps 1–4 are the largest part of the value; step 2 (writing about 80 good insights) and step 5
(puzzle generators) are the most work.

## 6. Risks

- **Insight wording is the product.** Weak insights make the whole loop feel generic, so the user reviews them all before release.
- **Puzzle correctness:** a wrong "right answer" destroys trust. Every generator gets a test that proves a single
  right answer, as Read Rush does.
- **Detector noise:** an insight marked "used" by luck feels fake. Detectors mark a use only when the rule's evidence
  is clear; when in doubt, nothing is recorded.
- **Device-only data** can be lost on reinstall until sync exists (decision 12).
- **Scope:** if the build runs long, ship steps 1–4 first (the after-game loop) and test that alone.
