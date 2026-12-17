# Lesson 5 · The Predictability Trap

**Module 2: Coordination, Competition, and Unpredictability** · **Concept:** Mixed strategies · **~9 min** · id `predictability-trap`

> Patterns can be read. Sometimes unpredictability is the strategy.

← [Lesson 4: The Coordination Problem](04-coordination-problem.md) · [Index](../README.md) · [Lesson 6: Competing for Advantage](06-market-competition.md) →

**My rating:** ☐1 ☐2 ☐3 ☐4 ☐5   **Overall feeling:**

> 

---

*A hand-built lesson (its own screens, then the three paired scenarios). Lines that depend on your choices are shown with their variants.*

### Screen 1 · Intro — "The penalty shootout"
*Button: **Step up to the spot***

**Kicker:** Lesson 5 **Title:** The penalty shootout
**Body:** You shoot left or right. Maya, in goal, dives left or right at the same moment.

Stats: **Goal** — She dives the other way (you score 1). **Save** — She guesses your side (you score 0).

> **Maya:** I don't know where you'll shoot. But I'll be watching every shot you take.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 2 · Shot 1 — "Pick your side"
*Button: **Shoot***

**Body:** In this model both sides are equally good for you, and equally easy for her to reach.
Options: **Shoot left** / **Shoot right**

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 3 · The series — "Keep shooting" (8 shots)

**Kicker:** Shot 2 of 8 … **Body:** Each tap is one shot. Maya only sees your past shots — never the one you are taking.

After each shot: "Goal — you went left, she dived right" / "Saved — …", plus **Maya's read**:
- You kept repeating your side, so she expected the same again.
- You kept switching sides, so she expected a switch.
- You favoured one side recently, so she covered it.
- No clear pattern to read, so she guessed.

Maya reacts out loud after each shot: "Read that one." (save from a read) · "Lucky guess. I'll take it." (save from a guess) · "Hm. You broke the pattern." (goal against a read) · "Good shot." (goal against a guess)

A row of 8 chips shows your history (L/R, goal/save). At the end: **You scored X of 8** — Continue to see what Maya was looking for.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 4 · The keeper's notebook — "What Maya was watching"

**Card — Maya's stated policy:** She looks at your last 6 shots. If you've repeated (or switched) at least 2 more times than the opposite, she bets you'll continue. Otherwise, if you favoured one side by 2+, she covers it. Otherwise she guesses.

Stats: Shots she read a pattern · Saves from those reads · Your goals X/8

- 3+ saves from reads: > **Maya:** People think they're being random. Most of them have a rhythm.
- Fewer: > **Maya:** You didn't give me much to work with. Annoying.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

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

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 6 · The idea — "Mixed strategies"

> **Meera:** Choosing each side with a fixed probability is called a mixed strategy. Mixing 50/50 here means your chance of scoring doesn't depend on what she does.

**Card — Expected goals per shot at 50/50:** If she always dives left 0.50 · If she always dives right 0.50
*Expected value = chance you shoot left × chance she dives right + chance you shoot right × chance she dives left.*

**Panel — Equilibrium:** If you mix 50/50, she can't do better than 50/50 either, and vice versa. Neither can gain by changing alone — this is the game's mixed-strategy equilibrium.

*A mix describes how often you pick each side — not a rule for which side comes next. Switching every time is the "Alternate" striker Maya just punished.*

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 7 · Simulation lab — "Tune your mix"

**Body:** Set how often you shoot left. Assume Maya has studied you long enough to know this number, and always dives to the side that hurts you most.

**Prediction:** You shoot left 80% of the time, and Maya knows it. How many goals a shot can you count on?
- About 0.8 goals a shot ❌ — "…Leaning on your favourite side hands her the read."
- About 0.5 goals a shot ❌ — "…0.5 is what an even mix guarantees — this mix is lopsided."
- About 0.2 goals a shot ✅
- Shared explanation: At 80% left, a keeper who knows your mix dives left every time. You only score on the 20% you shoot right: 0.20 goals a shot.

Then: slider **Chance you shoot left** (0–100%, marker at 50/50), **Simulate 40 shots** button, stats (expected if she dives left / right; "What you can count on (she picks the worse one for you)"; observed vs expected), a running chart.
*Short runs wander around the expected value; longer runs settle closer. Run it again to see a different sequence.*

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 8 · Caveat — "When does unpredictability help?"

**Body:** 50/50 is right only in this model, where both sides are equally good for you and equally easy for her to reach.

> **Sen:** Real strikers have a stronger side, and keepers reach some corners better. Then the equilibrium mix shifts away from 50/50 — the principle stays the same: leave no exploitable pattern.

**Panel — Random isn't careless:** Mixing is a deliberate choice of probabilities. Being unpredictable only matters when someone is watching and can react to your pattern.

**Card — When consistency wins:** If the other person is on your side — like Nina trying to find you in Lesson 4 — being predictable is exactly what helps. Unpredictability pays only against someone who gains by reading you.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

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

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 10 · Scenario A (Learn the mechanism) — "Matching pennies"
*Purpose (internal): The purest version of the trap: whatever you lean towards, an adaptive opponent can exploit.*

**Setup:** Ten rounds against Maya. Each round you both show heads or tails. If they match, you win a point; if they differ, Maya does. Maya watches what you do.

> **Maya:** I have a rule for reading you. You’ll see it at the end.

**The rules:**
- Match: you +1. Differ: Maya +1.
- 10 rounds. Maya chooses using only your previous rounds.

*You (rows) vs Maya (columns); payoffs are (You, Maya).*

|  | Maya: H | Maya: T |
|---|---|---|
| **Heads** | 1, -1 | -1, 1 |
| **Tails** | -1, 1 | 1, -1 |

**Predict first:** What mix of heads and tails leaves an opponent nothing to exploit?
- ✅ **Heads half the time, in no pattern** — At ½, Maya’s heads and tails win equally often against you, so no reading rule gains on average.
- ❌ **Alternate heads and tails** — That’s half heads overall, but in a pattern. A rule that looks at your last move would beat it every round.
- ❌ **Stick to one side** — The easiest pattern of all: once Maya sees it, she shows the opposite every time.
*Model answer (shown after play):* Heads half the time, unpredictably.

**What you decide in the game:**
1. Round 1 of 10: heads or tails? — options: **Heads** / **Tails**
2. Round 2 of 10: heads or tails? — options: **Heads** / **Tails**
3. Round 3 of 10: heads or tails? — options: **Heads** / **Tails**
- …and 7 more decisions like these

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *Final score: Maya +10 over 10 rounds.*
- Stats: Your net score: -10 · Heads played: 10/10 · Fair-coin average: 0
- Maya’s rule (now revealed): predict your more frequent choice so far (on a tie, your last one) and play the opposite.
- In equilibrium each side plays heads with probability 50%. Against that, every strategy — including Maya’s — averages 0.
- You leaned heavily on one side, which is exactly what her rule feeds on.

**The reasoning (shown after play):**
- Matching Pennies has no pure equilibrium: whatever you are known to favour, the other side plays the opposite. The only stable plan is to make each side equally likely, so your opponent’s choice can’t matter.
- A mixed strategy is a probability, not a pattern. “Alternate” has the right proportions but is perfectly predictable round by round.
- Real case: male side-blotched lizards play rock-paper-scissors. Orange-throated males beat blue-throated ones, blue beat yellow, and yellow beat orange. No type wins for good, so their shares cycle from year to year.

**Takeaway:** Against someone who profits from reading you, make your choice genuinely unpredictable — in the right proportions.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You and Maya.
- **Actions:** Heads or tails, each round.
- **Timing:** 10 rounds of simultaneous moves.
- **Information:** Each round you both see the previous rounds.
- **Payoffs:** +1 to you on a match, −1 otherwise (zero-sum).
- **Simulated players (revealed after play):** Maya predicts your more frequent choice so far (tie: your last choice; round 1: a fair coin) and shows the opposite.
- **Chance:** Round 1 only: Maya’s fair coin.
- **Solution concept (revealed after play):** Unique mixed equilibrium: each plays heads with probability ½; expected score 0.
- **Source:** canonical — Matching Pennies, the textbook zero-sum game. Maya’s reading rule is this app’s.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 11 · Scenario B (Change an assumption) — "Your stronger side"
*Purpose (internal): The payoffs are no longer symmetric — so the best mix isn’t 50/50.*

**Setup:** You have a stronger side. Choose how often you kick left; the keeper knows your mix and dives wherever it hurts you most. Twenty kicks are then taken.

**The rules:**
- Kick left: 60% if the keeper dives left, 90% if right.
- Kick right: 90% if the keeper dives left, 30% if right.
- The keeper knows your mix and dives to the side that minimises your expected scoring.
- 20 kicks, each drawn from your mix and the cell’s scoring chance.

*You (rows) vs Keeper (columns); payoffs are (You, Keeper).*

|  | Dive left | Dive right |
|---|---|---|
| **Kick left** | 0.6, -0.6 | 0.9, -0.9 |
| **Kick right** | 0.9, -0.9 | 0.3, -0.3 |

**Predict first:** Which mix guarantees the most against a keeper who knows it?
- ✅ **About two-thirds to my stronger side (left)** — At 2/3, a left dive and a right dive leave you the same 70% chance, so knowing your mix doesn’t help the keeper.
- ❌ **50/50 — unpredictability means half and half** — At 50/50 the keeper dives right and holds you to 60%. The right mix depends on the payoffs.
- ❌ **Always kick to my stronger side** — A known “always left” lets the keeper dive left every time: 60%.
- ❌ **About one-third left** — At one-third left, a right dive holds you to 50%: you kick to your weak side too often.
*Model answer (shown after play):* About two-thirds left, guaranteeing 70%.

**What you decide in the game:**
1. How often do you kick left? — slider 0–100 % (step 1, starts at 50)

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *The keeper dived right every time. You scored 13 of 20.*
- Stats: Guaranteed chance: 60.0% · Goals (this run): 13/20 · Best possible guarantee: 70%
- Against your 50% mix, a left dive allows 75.0% and a right dive 60.0%; the keeper takes the lower.
- The goals in this run are random draws; the guaranteed chance is what your mix secures on average.

**The reasoning (shown after play):**
- Mix so the keeper is indifferent: p × 0.6 + (1 − p) × 0.9 = p × 0.9 + (1 − p) × 0.3 gives p = 2/3. At that mix every dive leaves you 70%.
- Strikingly, the keeper’s equilibrium mix also leans 2/3 towards your strong side. The proportions come from the payoffs — not from a rule of “randomise evenly”.

**Takeaway:** Randomise in the proportions that make your opponent indifferent. Those proportions depend on the stakes.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You (kicker) and the keeper.
- **Actions:** You choose a probability of kicking left (0–100%).
- **Timing:** Your mix is known before the keeper chooses a dive (a worst-case keeper).
- **Information:** The keeper knows your mix but not each individual kick.
- **Payoffs:** Kicker: chance of scoring; keeper: minus that.
- **Simulated players (revealed after play):** The keeper dives to the side with the lower expected scoring against your mix.
- **Chance:** Each kick’s side and its goal are drawn at random.
- **Solution concept (revealed after play):** Mixed equilibrium from indifference: kick left with probability 2/3, guaranteeing a 70% scoring chance.
- **Source:** adapted — Stylised asymmetric penalty game; numbers chosen so the equilibrium mix is 2/3.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 12 · Scenario C (Transfer the reasoning) — "The tax inspector"
*Purpose (internal): Inspection, not sport: auditing is costly, and evaders respond to how often you audit.*

**Setup:** You run tax inspections for 100 small businesses. Tax due is 10 each. An audit costs you 4. An audited evader pays the tax plus a fine of 15. You choose an audit rate; businesses know it and respond.

**The rules:**
- Each business pays 10 (complies) or evades.
- An audited evader pays 25; an unaudited evader pays 0.
- Every audit costs you 4.
- Businesses evade when the expected payment (25 × audit rate) is below 10, and comply when it’s above. At exactly 40%, 16% of them evade (the equilibrium share).

**Predict first:** At what audit rate is a business exactly indifferent between paying and evading?
- ✅ **40%** — Evading costs 25 when audited, so the expected payment is 25 × rate. It equals the tax of 10 at a 40% rate.
- ❌ **50% — half the time** — At 50% the expected payment from evading is 12.5, so everyone pays. The indifference point comes from the numbers, not from ½.
- ❌ **16%** — 16% is the equilibrium share of evaders — what makes you indifferent about auditing — not the audit rate.
- 🟡 **100% — audit everyone** — That stops evasion, but you pay 4 per business to do it. The question is where businesses become indifferent.
*Model answer (shown after play):* 40%: 25 × 0.4 = 10.

**What you decide in the game:**
1. What audit rate do you announce? — slider 0–100 % (step 5, starts at 20)

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *100 of 100 businesses evaded at a 20% audit rate.*
- Stats: Net revenue / business: 4.2 · Evaders: 100% · At 40%: 8.4
- Expected cost of evading at 20%: 5 vs 10 for paying.
- Below 40%, evading is cheaper on average, so everyone evades.

**The reasoning (shown after play):**
- In the simultaneous game, the inspector audits with the probability that makes businesses indifferent (40%), and businesses evade with the probability that makes the inspector indifferent (16%). Neither is 50%.
- Being unpredictable about who is audited is essential: a business that knew it wouldn’t be checked would always evade.

**Takeaway:** Inspection only deters if it’s unpredictable — and the right rate comes from the costs and penalties involved.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You (inspector) and 100 businesses.
- **Actions:** You: audit rate 0–100%. Businesses: comply or evade.
- **Timing:** You announce the audit rate; businesses respond.
- **Information:** Businesses know the audit rate, not who will be audited.
- **Payoffs:** You: tax and fines collected minus audit costs. Business: minus its payment.
- **Simulated players (revealed after play):** Businesses minimise expected payment; indifferent businesses evade 16% of the time.
- **Solution concept (revealed after play):** Mixed equilibrium of the simultaneous inspection game: audit 40%, evade 16% (from indifference).
- **Source:** adapted — A standard inspection game (cf. Tsebelis, 1989); numbers chosen for this app.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---



### Final screen · Completion

**Takeaway:** If an opponent can learn your pattern, your pattern becomes their advantage.

**Remember:**
- Repeating and alternating are both patterns.
- A mixed strategy can make your result independent of the opponent's choice.
- Short-run results are noisy; judge a strategy by its expected value.

**Your path, e.g.:** "You scored 4 of 8. Maya found a pattern to bet on in 5 of your shots." · "Your shots had a readable rhythm for much of the series — most people's do." · "You expected 'Random 50/50' to score most against Maya." · "You worked out what a lopsided mix is worth before testing it."

**Reflection:** Where could someone exploit a routine of yours — and where does the same routine help the people on your side?

**Up next:** So far you have faced one opponent's guesses. Next, compete in a market, where every move you make shifts your rival's best reply.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---


### Concept review card
**Predictability and mixed strategies** — Against someone who gains by reading you, a pattern is a weakness, so mix your choices in proportions that leave nothing to exploit. When nobody is trying to read you, there is no reason to randomise.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Practice challenges (offered after the lesson: "Ready to try this idea somewhere new?")

#### The Repeated Defender · level 1
*Concept: A pattern an opponent has noticed gets exploited*

In a pickup basketball game, you have driven to your left on the last five plays and scored every time. Your defender has started shading to your left before you move.

**What’s your best approach for the next few plays?**
- ✅ **Mix in drives to the right so they can’t sit on your left** — Your defender is adjusting to your pattern, so varying it takes that advantage away. You don’t need 50/50 — if your left is stronger, lean left, just not every time.
- ❌ **Keep going left — it’s been working** — It worked while the defender hadn’t noticed. Now they are leaning left, so the same move is about to get much harder.
- ❌ **Switch to going right every time** — That just swaps one pattern for another. A defender who noticed the first one will notice this one too.

**Takeaway:** Once someone is reading you, success with a pattern is a reason to vary it — not to repeat it.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

#### The Pattern Hunter · level 2
*Concept: Leave no pattern for a pattern-reader*

You’re playing rock-paper-scissors, best of nine, for the last slice of pizza. Your friend is good at spotting habits, and you’ve noticed you usually play rock right after losing a round.

**What is your best plan?**
- ✅ **Play each option about equally, with no rule your friend could learn** — With no pattern to read, your friend’s guesses are no better than chance, and nothing about your play changes that. In this game every option is equally strong, so an even mix is right.
- ❌ **After losing, play paper instead of rock** — That replaces one habit with another. A friend watching for habits will spot “paper after a loss” just as quickly.
- ❌ **Play rock every time — they’ll expect you to change** — It might fool them once, but a constant choice is the easiest pattern of all to read. After a round or two they will just play paper.

**Takeaway:** Against someone who learns your habits, a rule for what to play next is itself a habit. Aim for a mix with no rule behind it.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

#### The Mixed Strategy · level 3
*Concept: Mixing only helps when someone can exploit your pattern*

You commute to work by one of two routes: route A takes 20 minutes, route B takes 25, every day. Nobody is watching your route or gains anything from predicting it. A friend says you should mix it up so you’re less predictable.

**Should you randomise your route?**
- ✅ **No — nobody exploits your pattern, so take the faster route** — Mixing protects you from someone who can react to your choices. Here nobody can, so every day on route B just costs you 5 minutes.
- ❌ **Yes — being unpredictable is always smart** — Unpredictability pays only against an opponent who gains by reading you. With none, mixing just means taking the slower route some days.
- ❌ **Split it 50/50 to keep things balanced** — A 50/50 mix is the answer when both options are equally good and someone is reading you. Here neither is true: one route is simply faster.

**Takeaway:** Unpredictability is a tool against someone who gains by reading you. Without such an opponent, just pick what works best.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---
