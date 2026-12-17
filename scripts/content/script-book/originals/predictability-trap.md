### Screen 1 · Intro — "The penalty shootout"
*Button: **Step up to the spot***

**Kicker:** Lesson 5 **Title:** The penalty shootout
**Body:** You shoot left or right. Maya, in goal, dives left or right at the same moment.

Stats: **Goal** — She dives the other way (you score 1). **Save** — She guesses your side (you score 0).

> **Maya:** I don't know where you'll shoot. But I'll be watching every shot you take.

{{NOTES}}

### Screen 2 · Shot 1 — "Pick your side"
*Button: **Shoot***

**Body:** In this model both sides are equally good for you, and equally easy for her to reach.
Options: **Shoot left** / **Shoot right**

{{NOTES}}

### Screen 3 · The series — "Keep shooting" (8 shots)

**Kicker:** Shot 2 of 8 … **Body:** Each tap is one shot. Maya only sees your past shots — never the one you are taking.

After each shot: "Goal — you went left, she dived right" / "Saved — …", plus **Maya's read**:
- You kept repeating your side, so she expected the same again.
- You kept switching sides, so she expected a switch.
- You favoured one side recently, so she covered it.
- No clear pattern to read, so she guessed.

Maya reacts out loud after each shot: "Read that one." (save from a read) · "Lucky guess. I'll take it." (save from a guess) · "Hm. You broke the pattern." (goal against a read) · "Good shot." (goal against a guess)

A row of 8 chips shows your history (L/R, goal/save). At the end: **You scored X of 8** — Continue to see what Maya was looking for.

{{NOTES}}

### Screen 4 · The keeper's notebook — "What Maya was watching"

**Card — Maya's stated policy:** She looks at your last 6 shots. If you've repeated (or switched) at least 2 more times than the opposite, she bets you'll continue. Otherwise, if you favoured one side by 2+, she covers it. Otherwise she guesses.

Stats: Shots she read a pattern · Saves from those reads · Your goals X/8

- 3+ saves from reads: > **Maya:** People think they're being random. Most of them have a rhythm.
- Fewer: > **Maya:** You didn't give me much to work with. Annoying.

{{NOTES}}

### Screen 5 · Experiment — "Three strikers, same keeper"
*Predict, then **Run the comparison** (can re-run "with new coin flips").*

**Body:** Each strategy takes 40 shots against Maya's stated policy. Her policy never changes — only the striker does.

**Prediction:** Which striker will score the most?
- **Always left** — Commit to one side and make it count (L, L, L, L…)
- **Alternate** — Never shoot the same side twice in a row (L, R, L, R…)
- **Random 50/50** — Flip a coin before every shot (seeded coin flip each shot)

Bars show goals out of 40 for each. Feedback:
- ✅ Random: The coin-flipper gave Maya no habit to read, so her reads were no better than guesses.
- ❌ Alternate: Alternating feels unpredictable, but "always switch" is a habit too. After a few shots Maya expects the switch and dives for it.
- ❌ Always left: Always shooting left is the easiest pattern of all: once Maya has two shots of history, she dives left every time.

**Panel — Patterns get punished:** Always-left and alternating are both perfectly predictable once Maya has a few shots of history. The random striker gives her nothing reliable to read: her reads are no better than guesses, so it scores around half — more or less, depending on the run.

{{NOTES}}

### Screen 6 · The idea — "Mixed strategies"

> **Meera:** Choosing each side with a fixed probability is called a mixed strategy. Mixing 50/50 here means your chance of scoring doesn't depend on what she does.

**Card — Expected goals per shot at 50/50:** If she always dives left 0.50 · If she always dives right 0.50
*Expected value = chance you shoot left × chance she dives right + chance you shoot right × chance she dives left.*

**Panel — Equilibrium:** If you mix 50/50, she can't do better than 50/50 either, and vice versa. Neither can gain by changing alone — this is the game's mixed-strategy equilibrium.

*A mix describes how often you pick each side — not a rule for which side comes next. Switching every time is the "Alternate" striker Maya just punished.*

{{NOTES}}

### Screen 7 · Simulation lab — "Tune your mix"

**Body:** Set how often you shoot left. Assume Maya has studied you long enough to know this number, and always dives to the side that hurts you most.

**Prediction:** You shoot left 80% of the time, and Maya knows it. How many goals a shot can you count on?
- About 0.8 goals a shot ❌ — "…Leaning on your favourite side hands her the read."
- About 0.5 goals a shot ❌ — "…0.5 is what an even mix guarantees — this mix is lopsided."
- About 0.2 goals a shot ✅
- Shared explanation: At 80% left, a keeper who knows your mix dives left every time. You only score on the 20% you shoot right: 0.20 goals a shot.

Then: slider **Chance you shoot left** (0–100%, marker at 50/50), **Simulate 40 shots** button, stats (expected if she dives left / right; "What you can count on (she picks the worse one for you)"; observed vs expected), a running chart.
*Short runs wander around the expected value; longer runs settle closer. Run it again to see a different sequence.*

{{NOTES}}

### Screen 8 · Caveat — "When does unpredictability help?"

**Body:** 50/50 is right only in this model, where both sides are equally good for you and equally easy for her to reach.

> **Sen:** Real strikers have a stronger side, and keepers reach some corners better. Then the equilibrium mix shifts away from 50/50 — the principle stays the same: leave no exploitable pattern.

**Panel — Random isn't careless:** Mixing is a deliberate choice of probabilities. Being unpredictable only matters when someone is watching and can react to your pattern.

**Card — When consistency wins:** If the other person is on your side — like Nina trying to find you in Lesson 4 — being predictable is exactly what helps. Unpredictability pays only against someone who gains by reading you.

{{NOTES}}

### Screen 9 · Transfer — "Ticket inspections"

**Kicker:** New situation
**Body:** A tram network can afford inspectors on only a few trams each day. Riders notice when and where checks happen. Fare-dodging is common on a few routes and rare on most.

**Question:** Which schedule discourages fare-dodging most?
- ✅ **Unpredictable days and times, with more checks where fare-dodging is most common** — Riders can't time their dodging, so skipping a ticket is risky on every trip — and the checks lean towards the routes where they matter most. Unpredictable doesn't have to mean evenly spread.
- 🟡 **Pick days and routes completely at random, each equally often** — Nothing for riders to learn, which is the key idea. But routes differ: an even spread wastes checks on routes where hardly anyone dodges. The right mix depends on the payoffs, like a striker with a stronger side.
- ❌ **Check the busiest route every Monday morning** — A fixed schedule is easy to learn. Fare-dodgers simply avoid Monday mornings on that route.
- ❌ **Rotate through routes in a fixed order** — Rotation feels varied, but a fixed cycle is still a pattern — once noticed, it is as exploitable as alternating shots.

**Where the comparison holds:** Inspectors and riders are like keeper and striker: whoever can read the other's pattern wins, so a learnable schedule gets exploited.
**Where it differs:** There are many routes rather than two sides, the stakes differ by route, and riders only see part of the schedule — so the best mix isn't 50/50 and depends on what each check is worth.

{{NOTES}}

<!-- SCENARIOS -->

### Final screen · Completion

**Takeaway:** If an opponent can learn your pattern, your pattern becomes their advantage.

**Remember:**
- Repeating and alternating are both patterns.
- A mixed strategy can make your result independent of the opponent's choice.
- Short-run results are noisy; judge a strategy by its expected value.

**Your path, e.g.:** "You scored 4 of 8. Maya found a pattern to bet on in 5 of your shots." · "Your shots had a readable rhythm for much of the series — most people's do." · "You expected 'Random 50/50' to score most against Maya." · "You worked out what a lopsided mix is worth before testing it."

**Reflection:** Where could someone exploit a routine of yours — and where does the same routine help the people on your side?

**Up next:** So far you have faced one opponent's guesses. Next, compete in a market, where every move you make shifts your rival's best reply.

{{NOTES}}
