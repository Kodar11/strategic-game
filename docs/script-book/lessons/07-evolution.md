# Lesson 7 · Rules of Evolution

**Module 2: Coordination, Competition, and Unpredictability** · **Concept:** Evolutionary stability · **~8 min** · id `evolution`

> Strategies that spread, strategies that fade, and the mixes that last.

← [Lesson 6: Competing for Advantage](06-market-competition.md) · [Index](../README.md) · [Lesson 8: Move First, Win More](08-sequential-moves.md) →

**My rating:** ☐1 ☐2 ☐3 ☐4 ☐5   **Overall feeling:**

> 

---

*Built on the shared lesson runner: Intro → Scenario A → The idea (lab) → Scenario B → Scenario C → Check your reasoning → Completion.*

### Screen 1 · Intro — "Nobody chooses. Strategies spread."
*Button: **Start***

**Kicker:** Lesson 7 **Title:** Nobody chooses. Strategies spread.
**Body:** Sometimes behaviour isn’t chosen in the moment: habits, conventions and instincts spread when they do well and fade when they don’t.

> **Meera:** Instead of asking “what should I do?”, ask “which behaviours survive in a population?”
>
> **Aarav:** So the score depends on who else is out there.

**Panel — The strategic question:** Which mixes of strategies last, and which can be invaded?

**In this lesson you will:**
- Track how strategy shares change when better-earning strategies grow.
- Identify evolutionarily stable strategies and mixes.
- Tell mixed-strategy equilibrium apart from evolutionary stability.

*Three games: learn the mechanism, change an assumption, then use it somewhere new.*

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 2 · Scenario A (Learn the mechanism) — "Hawks and doves"
*Purpose (internal): Nobody chooses: strategies spread or shrink according to how well they do against the population.*

**Setup:** Animals compete for food worth 4. Hawks always fight; doves back off. Two hawks fight and each loses 6 half the time on average; a hawk takes everything from a dove; two doves share. You set the starting share of hawks and watch 40 generations.

**The rules:**
- Hawk vs hawk: −1 each (share 4, risk injury 6). Hawk vs dove: 4 vs 0. Dove vs dove: 2 each.
- Each animal meets a random member of the population.
- Strategies that earn more than average grow in share next generation.

**Predict first:** Starting from any mix that has both types, where does the hawk share settle?
- ✅ **About two-thirds hawks** — When hawks are common, they mostly fight each other and do worse than doves; when rare, they do better. The balance is V/C = 2/3.
- ❌ **All hawks — aggression wins** — Among hawks, fights cost more than they win (−1 each), and a dove earns 0 — more than −1. Doves invade.
- ❌ **Half and half** — At 50% hawks, hawks still earn more than doves (1.5 vs 1). The rest point comes from the payoffs.
- ❌ **Wherever it starts** — Unless both types earn the same, the better-earning one grows. Only at 2/3 do they earn the same.
*Model answer (shown after play):* About two-thirds hawks (V/C = 4/6).

**What you decide in the game:**
1. Starting share of hawks — slider 5–95 % (step 5, starts at 10)

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *After 40 generations, hawks are 66.7% of the population.*
- Stats: Start: 10% · After 40: 66.7% · Stable share: 66.7%
- At the start, hawks earned 3.5 on average and doves 1.8.
- The share moves until hawks and doves earn exactly the same: 2/3 hawks.

**The reasoning (shown after play):**
- A strategy’s success depends on who it meets. Hawks thrive among doves and suffer among hawks. The population settles where both earn the same — 2/3 hawks — and any drift away is pushed back. That makes it evolutionarily stable.
- Here 2/3 also equals the probability in the game’s mixed Nash equilibrium. But the interpretation differs: no animal randomises; the population’s proportions do the work.

**Takeaway:** In a population, what spreads is what earns more against the current mix — and the mix moves until nothing earns more.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** A large population of individuals, each born a hawk or a dove.
- **Actions:** None chosen by individuals: they play their inherited strategy.
- **Timing:** Random pairwise matching each generation.
- **Information:** Not applicable: no individual reasons.
- **Payoffs:** Hawk–Dove with V = 4, C = 6 (fitness = 2 + average payoff).
- **Solution concept (revealed after play):** Evolutionarily stable mixed population: hawk share V/C = 2/3.
- **Source:** canonical — Hawk–Dove game, Maynard Smith & Price (1973); discrete replicator dynamics.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 3 · The idea — "Evolutionary stability"
*Must try the lab to continue.*

> **Sen:** A strategy — or mix — is evolutionarily stable if a small group doing something else earns less and fades away.

**Interactive lab (param):** Change the value of the resource, the cost of a fight and the starting mix. Where does the population settle?

- Slider **Value of the resource (V)**: 1–10, starts at 4
- Slider **Cost of losing a fight (C)**: 1–12, starts at 6
- Slider **Starting share of hawks**: 5–95, starts at 20
*(The result readout under the sliders is computed live in the app.)*

**Panel (insight) — Population, not person:** In Hawk–Dove no animal randomises. The population’s proportions settle at 2/3 hawks because that’s where both types earn the same.

**Panel (caution) — Not every equilibrium is stable:** In the driving game, 50/50 is a mixed Nash equilibrium, but any tilt tips the whole population to one side. Mixed equilibrium (Lesson 5) and evolutionary stability are different tests.

**Panel (info) — Change the environment, change the winner:** In the resistant-strain scenario no strain chose anything. The treatment policy decided which one earned more, so it decided which one spread.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 4 · Scenario B (Change an assumption) — "Which side of the road?"
*Purpose (internal): Change the payoffs to reward matching, and the mixed rest point stops being stable.*

**Setup:** Drivers in a new town each keep to the left or the right. Matching the oncoming driver is safe; mismatching is costly. You set the starting share of right-side drivers.

**The rules:**
- Same side as the other driver: +2 each. Opposite sides: −4 each.
- Drivers meet at random; the better-earning habit spreads.

**Predict first:** If 55% start on the right, what happens?
- ✅ **Everyone ends up on the right** — With slightly more right-drivers, a right-driver meets a match more often and earns more. That advantage grows until no left-drivers remain.
- ❌ **It settles at 50/50** — 50/50 is a rest point, but an unstable one: any tilt makes the majority habit earn more and grow.
- ❌ **It stays at 55%** — At 55%, right-drivers earn more than left-drivers, so their share keeps growing.
*Model answer (shown after play):* Everyone ends up driving on the right.

**What you decide in the game:**
1. Starting share of right-side drivers — slider 5–95 % (step 5, starts at 45)

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *After 40 generations, 0.0% drive on the right.*
- Stats: Start: 45% · After 40: 0.0%
- Both conventions are stable: all-right is an ESS (yes), all-left is an ESS (yes). The 50/50 mix is not.

**The reasoning (shown after play):**
- When matching pays, the majority habit always earns more, so the population tips towards whichever side starts ahead. Either convention, once established, resists a few drivers doing the opposite.
- The 50/50 mix is still a mixed Nash equilibrium of the two-driver game — but it isn’t evolutionarily stable. Mixed equilibrium and evolutionary stability are different tests.

**Takeaway:** Conventions get locked in by history: the payoffs say a convention will form, not which one.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** A large population of drivers.
- **Actions:** Inherited habit: keep right or keep left.
- **Timing:** Random pairwise encounters each generation.
- **Information:** Not applicable.
- **Payoffs:** Coordination game: match +2, mismatch −4 (fitness = 5 + average payoff).
- **Solution concept (revealed after play):** Two ESS (all right, all left). The 50/50 mix is a Nash equilibrium of the game but not evolutionarily stable.
- **Source:** adapted — Driving-convention coordination game (cf. Young, 1993); numbers are this app’s.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 5 · Scenario C (Transfer the reasoning) — "The resistant strain"
*Purpose (internal): Same population model, but you control the environment: change the game and watch a different strategy win.*

**Setup:** An infection comes in two strains. The resistant strain shrugs off the usual first-line drug but pays a small price for it: it spreads a little less. Today 10% of cases are resistant. You set the treatment policy. The strains don’t choose anything: whichever spreads more grows.

> **Meera:** The bacteria aren’t trying anything. The rules we set decide which one wins.

**The rules:**
- 60% of carriers see a doctor. An untreated carrier infects 10 people (susceptible strain) or 9 (resistant strain).
- A drug that works halves how many people a treated carrier infects.
- The usual drug works only on the susceptible strain. With a rapid test first, resistant cases get a second-line drug that works on them.
- Each generation, a strain’s share grows in proportion to how many people it infects (the population model from this lesson).

**Predict first:** Which policy makes the resistant strain fade while patients still get a drug that works?
- ✅ **Test first, then give the drug that works** — The resistant strain is treated too, so it infects 6.3 people against the susceptible strain’s 7 and fades. And 60% of patients get a drug that works.
- 🟡 **Stop prescribing antibiotics** — Resistance does fade (9 against 10), but no patient is treated. The question asks for a policy that still treats people.
- ❌ **Give everyone the usual first-line drug** — The usual drug slows only the susceptible strain: 7 against the resistant strain’s 9. Resistance takes over.
*Model answer (shown after play):* Test first, then give the drug that works.

**What you decide in the game:**
1. Which treatment policy does the health authority adopt? — options: **Give everyone the usual first-line drug** / **Stop prescribing antibiotics** / **Test first, then give the drug that works**

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *Resistance spreads: 99.5% of cases after 30 generations.*
- Stats: Resistant after 30: 99.5% · Patients given a working drug: 54%
- Each resistant carrier passes it on to 9 people; each susceptible carrier to 7. The strain that spreads more grows its share.
- The usual drug slows only the susceptible strain, so the policy itself hands the resistant strain its advantage.

**The reasoning (shown after play):**
- Nobody can persuade bacteria. But the treatment policy decides what each strain’s “strategy” earns. Give everyone the same drug and you hand the resistant strain its advantage.
- Testing first treats both strains, so resistance carries only its cost, and loses. Stopping antibiotics also makes it fade, but leaves every patient untreated.
- Real case: rapid genetic tests can now show within hours which drugs will work on an infection such as tuberculosis. Hospitals that test, isolate and trace resistant cases have pushed some superbugs back, a strategy that works best while resistance is still rare.

**Takeaway:** In an evolving population you can’t change the players, but you can change what each strategy earns. Change the environment, and you change who wins.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** Two strains in one population of cases. You set the policy.
- **Actions:** Your policy: the usual drug for everyone, no antibiotics, or test first.
- **Timing:** The policy is fixed; the strains’ shares then change over 30 generations.
- **Information:** You know how far each strain spreads under each policy.
- **Payoffs:** People infected per carrier (resistant, susceptible): usual drug 9, 7; no antibiotics 9, 10; test first 6.3, 7.
- **Solution concept (revealed after play):** Resistance fades whenever it spreads less than the susceptible strain: with no antibiotics or with test-first. Only test-first also treats patients (60% get a drug that works).
- **Source:** adapted — After the antibiotic-resistance case in D. McAdams, Game-Changer (2014), File 6. The spread rates are this app’s simplified model, not medical data.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 6 · Somewhere new — "Check your reasoning"
*Body: A different situation. No hints about which idea applies.*

**Question:** A new messaging app is used by 5% of a school. It’s better, but only useful if your friends use it too. What’s likely?
- ✅ **It probably fades unless a large enough group switches together** — A small group mostly meets people still on the old app. It needs a cluster large enough to pass the tipping point.
- ❌ **It wins, because it’s better** — Being better when everyone uses it doesn’t help much when almost nobody does.
- ❌ **It settles at half the school** — When matching pays, mixed shares are unstable: the population tips one way.

**Where the comparison holds:** Payoffs depend on what others use, and the majority habit earns more.
**Where it differs:** People can coordinate deliberately — a class switching together — which population models leave out.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 7 · Completion

**Takeaway:** What spreads is what earns more against the current mix. Stable mixes are the ones small invasions can’t break.

**Remember:**
- Success depends on the population you face.
- An ESS resists a small group of alternatives.
- A mixed equilibrium can be unstable as a population mix.
- Change the environment and you change which strategy wins.

*Your path (computed): one line per scenario on how your first prediction went, plus how the transfer check went.*

**Reflection:** Which convention around you is stable mainly because everyone else follows it?

**Up next:** Next module: timing. What changes when the other side sees your move before choosing theirs?

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

