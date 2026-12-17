# Lesson 14 · Reasoning from Beliefs

**Module 5: Information, Beliefs, and Strategic Choice** · **Concept:** Rationalizability · **~10 min** · id `strategy-detective`

> Your best move depends on how deeply others think.

← [Lesson 13: Cooperation Over Time](13-repeated-cooperation.md) · [Index](../README.md) · [Lesson 15: Decisions Under Uncertainty](15-bayesian-uncertainty.md) →

**My rating:** ☐1 ☐2 ☐3 ☐4 ☐5   **Overall feeling:**

> 

---

*A hand-built lesson (its own screens, then the three paired scenarios). Lines that depend on your choices are shown with their variants.*

### Screen 1 · Intro — "Guess two-thirds of the average"
*Button: **Join the game***

**Kicker:** Lesson 14
**Body:** You and ten other players each secretly pick a whole number from 0 to 100.

> **Sen:** The target is two-thirds of everyone's average pick — yours included. Closest to the target wins.
>
> **Maya:** I'm in. The question is what the rest of you will do.

*The ten others are simulated players. Each follows a fixed rule of thumb — you'll see their rules after two rounds.*

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 2 · Rules — "A quick example"

**Body:** Suppose the average of all picks turns out to be 60.
Stats: **Average 60** · **Target = ⅔ × 60 → 40**
*Whoever picked closest to 40 wins. If several are equally close, they share the win.*

> **Aarav:** So I'm not guessing a number — I'm guessing what everyone else will guess.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 3 · Round 1 — "Read the crowd, then pick"
*Button: **Submit my number** (locks the prediction too)*

**Body:** Ten others are choosing right now. Start with them, not with your number.

**Prediction:** What do you think the other ten will average?
- Around 50 — most pick without much thought
- Around 33 — most think one step ahead
- Around 22 — most think two steps ahead
- Close to 0 — most reason it all the way down

Then: number picker 0–100.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 4 · Round 1 results

Title: "You won this round" / "You shared the win" / "You placed 4th of 11".
> **Meera:** Your 30 landed 1.2 from the target. You read this crowd well. — *or* — You picked 45. The closest pick was 27, just 0.4 away. Your number was above (below) the target this crowd produced.

**Your read of the crowd** (computed):
- Close (match): The other ten averaged 38.2, close to what you expected. You modelled this crowd, not just the rules.
- "Close to 0" (misconception): …Expecting everyone to reason all the way down to 0 assumes every player is a perfect theorist — real crowds rarely are, and that gap is what this lesson is about.
- Other misses (reasonable): …lower/higher than you expected. More/Fewer of them were thinking ahead than you assumed. You couldn't see their rules yet, so this miss isn't a reasoning mistake — forecasting a crowd is uncertain.
- Extra if your pick didn't follow your forecast: "One gap: your own forecast pointed to a pick near 25, but you chose 40."

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 5 · Round 2 — "Same crowd, one step wiser"

**Body:** Everyone saw that last target of 25.5. In this simulation, each player now reasons exactly one step deeper than before.

> **Maya:** If they all expect a lower target, the target itself moves lower. Where does it stop?

Number picker again.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 6 · Round 2 results

Same result layout as round 1, plus:
**Panel — The target fell from 25.5 to 17.0:** Nobody changed the rules. The other players only changed how deeply they reasoned — and that alone moved the right answer.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 7 · Meet the players — "Five ways to reason"

**Body:** Here are the stated rules the simulated players were following.
- **0 · Instinctive** — Picks without modelling anyone. Picks are spread across 0–100 (seeded), averaging about 50.
- **1 · One step** — Assumes others are instinctive (avg 50) and picks ⅔ × 50 ≈ 33.
- **2 · Two steps** — Assumes others think one step (≈33) and picks ⅔ × 33 ≈ 22.
- **3 · Three steps** — Assumes others think two steps (≈22) and picks ⅔ × 22 ≈ 15.
- **∞ · Theorist** — Follows the reasoning all the way down and picks 0.

> **Meera:** Each extra step multiplies the previous guess by ⅔: 50 → 33 → 22 → 15. This is called level-k reasoning.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 8 · Crowd lab — "Change the crowd, not the rules"

**Body:** Your best number is the one that lands exactly on the target, given what everyone else picks.

**Prediction:** Swap the round-1 mix for ten Theorists. What happens to your best pick?
- It goes up ❌ — "…Theorists pick 0, which drags the average — and the target — down, not up."
- It goes down ✅ — "…Deeper-thinking opponents pull the target down, so your best number follows."
- It stays the same — the rules didn't change ❌ — "…The rules stayed the same, but the right answer didn't: it depends on who you're playing."
- All start with: "Against the round-1 mix the best pick is X; against ten Theorists it is Y."

Then: preset buttons and +/− counters for each player type; stat **Best pick for you** ("lands on target …").

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 9 · The theory — "What if everyone is perfectly rational?"
*Must run at least three rounds of elimination.*

**Body:** Assume every player is rational, and everyone knows that everyone is rational, and so on.
Button **Eliminate numbers that can never win** → **Eliminate again**; bars shrink: Any number is possible 0–100 → Round 1 0–66.7 → Round 2 0–44.4 …

*The target can be at most ⅔ × 100 ≈ 66.7, so no rational player picks above it. If everyone knows that, the target is at most ⅔ × 66.7 ≈ 44.4 — and so on.*

**Panel — Theory predicts 0. Real crowds don't play 0.:** Repeating the elimination forever leaves only 0. But that requires everyone to reason all the way down and to trust that everyone else does too. In the rounds you played, the winning number came from modelling the actual crowd.

*Strictly, that is for any number from 0 to 100. With whole-number guesses only, everyone picking 1 is stable too: a lone 0 would land further from the target.*

**Card — With real people:** When groups play this for the first time, the average usually lands well above 0 — often somewhere in the 20s or 30s — and 0 rarely wins. Played again and again, groups tend to drift lower.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 10 · Transfer — "Leaving the festival"

**Kicker:** New situation
**Body:** A festival ends at 10 pm. Last year everyone left at 10 and the car park was jammed for an hour. This year a popular post says: "Leave at 9:30 to beat the rush." Lots of people have read it.

**Question:** How should you decide when to leave?
- ✅ **First estimate how many people will follow that advice** — The advice only works if few people follow it. If most do, 9:30 becomes the new jam. The best time depends on how many steps ahead the rest of the crowd is thinking.
- ❌ **Leave at 9:30, as the advice says** — That is one step of reasoning — beating last year's crowd. But everyone read the same advice, so you may be joining this year's crowd instead.
- 🟡 **Stay until 10 — everyone else will have left at 9:30** — One step further, and it can work — but only if most people really do leave early. If the advice didn't spread widely, 10 pm is the old jam again.
- ❌ **Leave as early as possible to out-think everyone** — You would beat the traffic and miss the festival. Reasoning further than the crowd costs you something — like picking 0 in the number game.

**Where the comparison holds:** Like the number game, your best choice depends on what others choose — and they are guessing what everyone else will do, including you.
**Where it differs:** There is no single target and no fixed number of players, people care about more than the traffic, and some will leave early for reasons that have nothing to do with reasoning about others.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 11 · Scenario A (Learn the mechanism) — "Two-thirds of the average, five players"
*Purpose (internal): A smaller crowd with stated rules: reason about what four others will pick.*

**Setup:** You and four simulated players each pick a whole number from 0 to 100. The winner is whoever is closest to two-thirds of the average of all five numbers (yours included).

**The rules:**
- Allowed guesses: whole numbers 0–100.
- Target = ⅔ × the average of all five guesses.
- Closest to the target wins 10 points; exact ties split the 10.
- The four others think 0, 1, 2 and 3 steps ahead (revealed afterwards).

**Predict first:** If every player were fully rational, and everyone knew it, which “everyone guesses the same” outcomes would be stable?
- ✅ **Everyone at 0 or everyone at 1** — At any common guess above 1, guessing a little lower gets closer to ⅔ of the average. At 1, moving to 0 overshoots: the target is only about 0.53, and 1 is closer. So 0 and 1 both survive.
- 🟡 **Only everyone at 0** — That’s the answer with any real number allowed. With whole numbers only, “everyone at 1” is stable too: a lone 0 would land further from the target.
- ❌ **Everyone at 33** — 33 is a good guess if others pick about 50. If everyone picks 33, the target is 22.
*Model answer (shown after play):* Everyone at 0, or everyone at 1 (with whole numbers).

**What you decide in the game:**
1. Your number — slider 0–100 (step 1, starts at 33)

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *Target 20.4. Someone else was closer.*
- Stats: Your points: 0 · Target: 20.4 · Your distance: 12.6
- The others (now revealed): 50, 33, 22, 15 — thinking 0, 1, 2 and 3 steps ahead of an instinctive 50.
- Against exactly these guesses, a guess of about 18.5 would have hit the target.

**The reasoning (shown after play):**
- Each step of “they’ll think that I’ll think…” multiplies the guess by ⅔. If everyone took every step, the guesses would collapse to the bottom of the range. Real people stop after a step or two, so the best guess depends on how far you expect others to go.
- This is reasoning from beliefs: the winning number isn’t fixed by the rules alone, but by what you believe about how others reason — and what they believe about you.

**Takeaway:** The theoretically stable answer and the winning answer can differ. Win by modelling the depth of reasoning you actually face.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You and four simulated players.
- **Actions:** A whole number 0–100.
- **Timing:** Simultaneous, one shot.
- **Information:** Everyone knows the rules; you don’t know the others’ numbers.
- **Payoffs:** 10 to the closest guess; ties split equally.
- **Simulated players (revealed after play):** Level-k players anchored on 50: they guess 50, 33, 22 and 15.
- **Ties:** Exact ties split the prize.
- **Solution concept (revealed after play):** Iterated reasoning pushes guesses down; with whole numbers, “everyone guesses 0” and “everyone guesses 1” are the only symmetric equilibria. Against these players, about 18 is best.
- **Source:** adapted — The p-beauty contest (Moulin, 1986; Nagel, 1995) with p = ⅔ and five players; the level-k crowd is this app’s.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 12 · Scenario B (Change an assumption) — "The option nobody rational picks"
*Purpose (internal): An option that no single alternative beats — but that is never the best reply to any belief.*

**Setup:** You choose L or R. Your counterpart chooses T, M or B. B looks “safe” to them — it pays 1 whatever you do — and if they chose it, your R would pay 4. Payoffs: theirs first, yours second.

**The rules:**
- Payoffs are exactly as in the table (row player first).
- Your counterpart is rational and believes you are too.

*Them (rows) vs You (columns); payoffs are (Them, You).*

|  | You: L | You: R |
|---|---|---|
| **T** | 3, 2 | 0, 1 |
| **M** | 0, 2 | 3, 1 |
| **B (safe)** | 1, 0 | 1, 4 |

**Predict first:** Could a rational counterpart ever choose B?
- ✅ **No — whatever they believe, T or M does better** — If they think L has probability p, T pays 3p and M pays 3 − 3p. The better of the two is at least 1.5 — always above B’s 1.
- ❌ **Yes — it’s the safe option** — Safe, but never best. A rational player picks a best reply to some belief, and no belief makes B best.
- 🟡 **Yes — neither T nor M beats it in every column** — True: B isn’t dominated by T or by M alone. But a 50/50 mix of T and M pays 1.5 in each column, and no belief makes B a best reply.
*Model answer (shown after play):* No: whatever they believe about you, T or M pays them at least 1.5.

**What you decide in the game:**
1. Do you choose L or R? — options: **L** / **R**

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *You: L. Your counterpart: T.*
- Stats: You: 2 · Your counterpart: 3
- Your counterpart chose T. Their rule (now revealed): rule out options that are never a best reply, assume you do the same, and play what’s left — T.
- Against T, L was a best reply (2).
- Neither side could have done better by changing only its own choice: this cell is a Nash equilibrium.
- Pure dominance alone removes nothing at the start: no row or column is beaten by another in every case.

**The reasoning (shown after play):**
- Rationalizability asks which actions are a best reply to some belief about the other player — and then repeats the question, assuming everyone knows everyone does this. B is never a best reply, so it goes; then your R (attractive only if B were possible) loses to L; then T is their only sensible reply to L.
- This is different from Lesson 2’s dominance: no single option beat B. And different from Nash equilibrium: rationalizability says what beliefs can justify, not that beliefs must be correct. (Here they agree on (T, L).)

**Takeaway:** Ask not only “is it beaten?” but “is there any belief that would make it the best choice?” If not, a rational player won’t pick it.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** Your counterpart (rows) and you (columns).
- **Actions:** Counterpart: T, M, B. You: L, R.
- **Timing:** Simultaneous, one shot.
- **Information:** Complete information.
- **Payoffs:** In the table.
- **Simulated players (revealed after play):** Your counterpart plays a rationalizable action: T.
- **Solution concept (revealed after play):** Rationalizability: B is never a best response to any belief (its 1 is below max(3p, 3 − 3p) ≥ 1.5), so it goes; then L beats R; then T. The unique Nash equilibrium is (T, L).
- **Source:** original — Designed for this app to separate rationalizability from pure-strategy dominance.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 13 · Scenario C (Transfer the reasoning) — "Ask for 11 to 20"
*Purpose (internal): Not sure how deeply your opponent thinks? Turn that uncertainty into a decision.*

**Setup:** You and a stranger each ask for a whole number of coins from 11 to 20 and receive it. If your request is exactly one less than theirs, you get a 20-coin bonus. Your belief about them: they ask for 20 (no reasoning) with 30%, 19 with 40%, 18 with 30%.

**The rules:**
- You receive what you ask for (11–20).
- Bonus 20 if your request is exactly 1 below theirs.
- Their request: 20 (30%), 19 (40%), 18 (30%) — drawn at random.

**Predict first:** Given your belief about how deeply they think, which request has the highest expected payoff?
- ✅ **18** — 18 earns the bonus if they ask 19 (40%): 18 + 8 = 26. 19 earns 19 + 20 × 30% = 25. 17 earns 17 + 6 = 23.
- 🟡 **19 — one below the obvious 20** — A good one-step answer: 25. But you believe 19 is their most likely request, so going one step further pays more.
- ❌ **20 — the most coins guaranteed** — 20 guarantees 20 but can never earn the bonus. Two of the alternatives beat it in expectation.
- ❌ **11 — they’ll never expect it** — Only pays the bonus if they ask 12, which your belief rules out: 11 in total.
*Model answer (shown after play):* 18: 18 + 20 × 40% = 26.

**What you decide in the game:**
1. How many coins do you ask for? — slider 11–20 (step 1, starts at 20)

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *They asked for 19. No bonus this time.*
- Stats: You get: 20 · Expected for your request: 20
- Expected payoffs under your belief: 20 → 20, 19 → 25, 18 → 26, 17 → 23.

**The reasoning (shown after play):**
- You can’t know how many steps your opponent takes, but you can hold a belief about it and best-reply to that belief. Higher-order beliefs — what they think you think — are what create the levels in the first place.
- The best request depends on the belief: if most people asked 20, then 19 would be best. The rules don’t settle the answer; beliefs do.

**Takeaway:** When you’re unsure how deeply others reason, put probabilities on the possibilities and best-reply to that mix.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You and a stranger.
- **Actions:** Request 11–20.
- **Timing:** Simultaneous, one shot.
- **Information:** Uncertainty about the opponent’s reasoning depth, stated as a belief.
- **Payoffs:** Request + 20 if exactly one below the other’s.
- **Simulated players (revealed after play):** Requests 20, 19 or 18 with probabilities 0.3, 0.4, 0.3 (level 0, 1, 2).
- **Chance:** The opponent’s request is drawn from that belief.
- **Solution concept (revealed after play):** Best reply to the belief: 18 (expected 26).
- **Source:** adapted — The 11–20 money request game (Arad & Rubinstein, 2012); the opponent distribution is this app’s.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---



### Final screen · Completion

**Takeaway:** Your best move depends on how deeply others think — not on how deeply you can think.

**Remember:**
- Model the people you are actually playing with.
- Theory tells you where perfect reasoning leads; real players often stop earlier.
- Thinking one step beyond the crowd usually beats thinking ten steps beyond it.

**Your path, e.g.:** "You expected the crowd to average around 33; they averaged 38.2 (you read them right)." · "Round 1: you picked 30, the target was 25.5." · "You lowered your pick when the crowd thought deeper — adjusting to the players, not just the rules."

**Reflection:** Think of a recent choice that depended on what other people would do — a queue, a sale, a deadline. Did you assume they'd think one step ahead, or several? What would have told you which?

**Up next:** Here, you reasoned about how others think. Next, reason about who they are — when their type is hidden from you.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---


### Concept review card
**Reasoning about how others reason** — Your best move depends on what others will do, and they are guessing about you too. Model the people you actually face — usually a step or two ahead, rarely all the way — and treat clues as evidence of their thinking, not as facts.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Practice challenges (offered after the lesson: "Ready to try this idea somewhere new?")

#### The Crowded Café · level 1
*Concept: Other people learn from the same evidence you do*

A café gives a free pastry to its first 20 customers every Saturday from 9:00. Last week the queue started at 8:40 and the pastries were gone by 8:50. Most regulars saw how early the queue formed.

**When do you expect the queue to start this Saturday?**
- 🔵 **Earlier than 8:40 — regulars will try to beat last week’s queue** — A sensible read: the regulars learned what you learned, so some will come earlier. How much earlier depends on how many of them adjust — nothing here can tell you that for sure.
- 🟡 **About 8:40 again** — Habits are sticky, so it could happen. But it assumes nobody reacts to last week, when most of them saw the same early queue you did.
- ❌ **At 9:00, when the offer starts** — That ignores what everyone else is doing: last week the queue formed 20 minutes early and the pastries were gone before 9:00 — and people have only become more aware since.

**Takeaway:** When everyone saw the same thing you did, expect them to react to it too — and stay honest about how much you can actually know.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

#### The Second-Order Guess · level 2
*Concept: Think about what others pick when they are thinking about you*

Twenty coworkers each secretly write a whole number from 1 to 50. The lowest number that nobody else wrote wins a prize. Everyone knows the rule.

**Which kind of number gives you the best chance?**
- ❌ **1 — it’s the lowest possible** — 1 only wins if nobody else picks it, and it is the first number almost everyone considers. That reasoning stops one step short: others had the same thought.
- ✅ **A small number that others are likely to skip, like 4 to 8** — This goes one step further: many will crowd onto 1, 2 and 3, so a slightly higher number has a better chance of being unique while still being low. It’s a judgement about the crowd, not a guarantee.
- ❌ **A big number like 40, which nobody will pick** — It may well be unique, but it only wins if every lower number is picked more than once. With twenty players and fifty numbers, some lower number is almost certain to be unique.

**Takeaway:** The obvious choice is obvious to everyone. Ask which option others will avoid because they expect it to be crowded — but don’t go so far that you leave the winning range.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

#### The Misleading Clue · level 3
*Concept: Weigh a clue by what it tells you about other people’s thinking*

You’re guessing whether your coworkers will pick the taco truck or the noodle truck for lunch; usually it’s close to even. Today Sam, who picks tacos every single day, says loudly: “Everyone’s going for tacos today!”

**How much should this change your prediction?**
- ❌ **A lot — tacos is now almost certain** — Sam’s statement mostly reveals Sam’s own taste, which you already knew. One confident voice isn’t evidence about what everyone else prefers.
- ✅ **A little — lean slightly towards tacos at most** — Sam would say this on any day, so it adds little information. A small nudge makes sense only if others tend to follow Sam — which is worth checking rather than assuming.
- ❌ **Switch to noodles — Sam is probably bluffing** — Nothing suggests Sam is trying to mislead anyone; this is simply Sam’s usual preference. Reading a hidden motive into it is as unsupported as taking it at face value.

**Takeaway:** Ask what a clue really reveals. A loud opinion tells you about the speaker; it tells you about the group only if the group listens to them.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---
