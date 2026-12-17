# Lesson 18 · Signals, Imitation and Market Quality

**Module 5: Information, Beliefs, and Strategic Choice** · **Concept:** Pooling & adverse selection · **~8 min** · id `market-quality`

> When signals stop meaning anything, markets change shape.

← [Lesson 17: Winning the Auction](17-auctions.md) · [Index](../README.md) · [Lesson 19: Coalitions and Power](19-coalitions.md) →

**My rating:** ☐1 ☐2 ☐3 ☐4 ☐5   **Overall feeling:**

> 

---

*Built on the shared lesson runner: Intro → Scenario A → The idea (lab) → Scenario B → Scenario C → Check your reasoning → Completion.*

### Screen 1 · Intro — "When signals stop meaning anything"
*Button: **Start***

**Kicker:** Lesson 18 **Title:** When signals stop meaning anything
**Body:** Lesson 16 showed how a signal can reveal quality. Here we follow what happens to a market when imitation and hidden quality take over.

> **Arjun:** Buyers can’t tell good cars from bad. So they offer less. So the good cars leave.
>
> **Sen:** And every step is individually rational.

**Panel — The strategic question:** How do imitation and hidden quality change who trades — and what signals mean?

**In this lesson you will:**
- Compare pooling and separating outcomes as signal costs change.
- See how imitation (cascades) removes information from actions.
- Explain adverse selection and market unravelling.

*Three games: learn the mechanism, change an assumption, then use it somewhere new.*

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 2 · Scenario A (Learn the mechanism) — "How hard should the exam be?"
*Purpose (internal): Building on Lesson 16: vary the signal’s cost and see when separating gives way to pooling.*

**Setup:** You run a professional exam. High-skill candidates (half of them, worth 10 to employers) find it easy: cost 2. You choose how hard it is for low-skill candidates (worth 4). Employers pay expected productivity given what the exam shows.

**The rules:**
- You set the exam’s cost for low-skill candidates: 3, 5, 7 or 9.
- Separating holds if high types pass and low types don’t want to: 10 − 2 ≥ 4 and 4 ≥ 10 − cost.
- If separating doesn’t hold, the market pools on no exam: everyone is paid the average, 7.
- An unexpected choice is read as coming from a low-skill candidate.

**Predict first:** What is the easiest exam (lowest cost for low types) at which the exam separates the types?
- ✅ **7** — Separation needs 10 − cost ≤ 4, i.e. cost ≥ 6. Of the options, 7 is the easiest that works.
- ❌ **5** — At 5, a low-skill candidate who passes nets 10 − 5 = 5 > 4. They’d imitate, and the exam would stop meaning anything.
- 🟡 **9 — the harder the better** — It separates, but 7 already does. A harder exam adds no information here; it just makes failure more expensive to attempt.
- ❌ **3** — At 3, passing nets low types 7 — far above 4. Everyone takes it.
*Model answer (shown after play):* Cost 7: low types would net only 3 from passing, below their 4.

**What you decide in the game:**
1. How hard is the exam for low-skill candidates? — options: **Cost 3** / **Cost 5** / **Cost 7** / **Cost 9**

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *The exam can’t separate: the market pools.*
- Stats: High-skill payoff: 7 · Low-skill payoff: 7
- Separating: fails (a low type would gain 3 by imitating).
- Pooling on no exam: holds. Pooling on the exam: holds.
- With imitation cheap, everyone is paid the average 7: high types lose 1, low types gain 3, compared with separation.

**The reasoning (shown after play):**
- A signal separates only when imitation is too expensive for the wrong type. Make it cheap to fake and the low types copy, the signal stops carrying information, and the market falls back to paying everyone the average.
- Separating and pooling distribute value differently: high types prefer separation (8 vs 7), low types prefer pooling (7 vs 4).

**Takeaway:** Whether a signal means anything depends on the cost of imitating it — and changing that cost changes which equilibrium the market can sustain.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** Candidates (two types), employers, and you as the designer of the signal’s cost.
- **Actions:** You: exam cost for low types. Candidates: take the exam or not. Employers: wages.
- **Timing:** Exam design → candidates choose → wages.
- **Information:** Hidden types; prior 50% high.
- **Payoffs:** Candidate: wage − exam cost. Employers pay expected productivity.
- **Simulated players (revealed after play):** Candidates best-respond to wages; employers’ beliefs are consistent on path and pessimistic off path.
- **Solution concept (revealed after play):** Separating requires low-type cost ≥ 6: at 7 or 9 it holds, and pooling fails the intuitive criterion. At 3 or 5 low types would imitate, so the only pure-strategy equilibrium is pooling (wage 7). (At 5 the intuitive criterion would also reject pooling, pointing to a partly separating mix that this model leaves out.)
- **Source:** adapted — Spence (1973) with pooling and separating equilibria; selection via the intuitive criterion (Cho & Kreps, 1987).

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 3 · The idea — "Pooling, cascades and adverse selection"
*Must try the lab to continue.*

> **Sen:** When everyone does the same thing — sends the same signal, copies the same choice — observing them tells you nothing new. When quality is hidden, the price attracts the worst first.

**Interactive lab (param):** Change how much more buyers value a car than its owner, and the price offered.

- Slider **Buyer’s value ÷ owner’s value**: 100–250, starts at 150
- Slider **Price offered**: 10–100, starts at 60
*(The result readout under the sliders is computed live in the app.)*

**Panel (insight) — Who wins, who loses:** High types prefer a separating outcome (8 vs 7); low types prefer pooling (7 vs 4). Changing a signal’s cost changes the distribution, not just the information.

**Panel (info) — Fixes for hidden quality:** Warranties, inspections, certification and reputation all exist largely to stop markets unravelling.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 4 · Scenario B (Change an assumption) — "Two full tables"
*Purpose (internal): When people imitate, their actions stop revealing what they know.*

**Setup:** Two new restaurants, A and B; one is better (equally likely either). Each diner gets a private hint that’s right 70% of the time, and sees which restaurant earlier diners chose. Two diners before you both chose A. Your own hint says B.

**The rules:**
- Your hint is right 70% of the time.
- Earlier diners followed their own hint unless earlier choices outweighed it; a diner exactly torn followed their own hint.
- So diner 1 chose by hint; diner 2 choosing A also reveals an A hint.

**Predict first:** Given two A choices and your B hint, what’s the chance A is better?
- ✅ **70%** — You can infer two A hints from the earlier choices. Two for A, one for B nets out to one A hint: 70%.
- ❌ **30% — trust my own hint** — Your hint is one piece of evidence; the two choices you saw reveal two more.
- ❌ **50%** — That ignores the earlier diners — whose choices carried their hints.
*Model answer (shown after play):* 70%: the two A hints outweigh your one B hint.

**What you decide in the game:**
1. Where do you eat? — options: **Restaurant A (two diners there)** / **Restaurant B (my hint)**

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *A was the better restaurant. You chose well.*
- Stats: P(A better): 70% · Your result: 1
- Choosing A was the rational choice — but notice what follows. Diner 4 sees A, A, A and can’t tell whether you had an A hint or a B hint, so your choice adds nothing. Everyone after you copies too: a cascade.
- One more piece of public information — a review, a contrary choice — can break it, because the cascade rests on just two hints.

**The reasoning (shown after play):**
- Once enough people imitate, their actions stop reflecting their private information. The crowd can look certain while resting on very little evidence — and can be wrong.
- This is the same problem as a pooling signal: when everyone does the same thing for the same reason, observing it tells you nothing new.

**Takeaway:** A crowd’s choice is only as informative as the private knowledge behind it. If everyone is copying, count the evidence, not the people.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** A sequence of diners (you are third).
- **Actions:** Choose A or B.
- **Timing:** Sequential; each sees earlier choices, not earlier hints.
- **Information:** Private signals of accuracy 0.7; prior 50/50.
- **Payoffs:** 1 if you pick the better restaurant, 0 otherwise.
- **Simulated players (revealed after play):** Earlier diners: Bayesian, following their own hint when indifferent.
- **Chance:** Which restaurant is better (drawn from your posterior).
- **Solution concept (revealed after play):** Two A hints and one B hint: P(A better) = 0.7. Choosing A is rational — and starts an information cascade.
- **Source:** adapted — Information cascades (Bikhchandani, Hirshleifer & Welch, 1992; Banerjee, 1992).

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 5 · Scenario C (Transfer the reasoning) — "The used-car lot"
*Purpose (internal): Hidden quality at market scale: who stays in the market when buyers can’t tell good from bad?*

**Setup:** Ten used cars of quality 10, 20, …, 100. Each owner values their car at its quality; any buyer would value it at 1.5 × quality. Buyers can’t see quality. You offer one price; owners whose car is worth no more than that price sell, and you get a random one of them.

**The rules:**
- Owners sell if your price ≥ their car’s quality.
- You get a random car from those offered; it’s worth 1.5 × its quality to you.
- Your surplus = value − price.

**Predict first:** What is the highest price at which buying doesn’t lose you money on average?
- ✅ **30** — At 30, the owners of cars 10–30 sell: average quality 20, worth 30 to you. Above that, each price rise brings in better cars, but their average value rises by only 0.75 per 1 of price.
- ❌ **100 — every car is worth more to buyers than to owners** — Every trade would create value with full information. But at 100, you get an average car of 55, worth 82.5 — less than 100.
- ❌ **60 — around the average car** — At 60, the cars offered average 35, worth 52.5 to you.
*Model answer (shown after play):* 30: the cars offered average 20, worth 30 to you.

**What you decide in the game:**
1. What price do you offer? — slider 10–100 (step 10, starts at 60)

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *6 of 10 owners offered their car. You got quality 40.*
- Stats: This car’s surplus: 0 · Expected surplus: -7.5 · Cars traded: 6/10
- Average quality offered at 60: 35, worth 52.5 to you.
- With full information, all ten cars would sell — each is worth more to a buyer than to its owner.

**The reasoning (shown after play):**
- Raising the price attracts better cars, but it attracts the worse ones first. Because owners know quality and buyers don’t, the average car on offer is always worse than the price suggests — so buyers offer little, and good cars leave the market.
- This is adverse selection: hidden information changes who participates. Signals, warranties, inspections and reputation exist largely to fight it.
- Real case: vehicle-history reports and maker-certified used cars are two answers to this market. One adds information; the other adds a guarantee.

**Takeaway:** When one side knows quality and the other doesn’t, ask who is still willing to trade at the price — the answer may be mostly lemons.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You (buyer) and ten owners.
- **Actions:** You: a price 10–100. Owners: sell or keep.
- **Timing:** You post a price; owners decide.
- **Information:** Hidden quality: owners know it, buyers don’t.
- **Payoffs:** You: 1.5 × quality − price. Owner who sells: price − quality.
- **Simulated players (revealed after play):** Owners sell exactly when the price covers their own value.
- **Chance:** Which offered car you receive.
- **Solution concept (revealed after play):** At price p, only cars ≤ p are offered; average quality (10 + p)/2, worth 0.75(10 + p) to you. Surplus is non-negative only up to p = 30.
- **Source:** adapted — Akerlof (1970), “The Market for Lemons”, in a discrete version.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 6 · Somewhere new — "Check your reasoning"
*Body: A different situation. No hints about which idea applies.*

**Question:** An insurer offers one health policy at one price to everyone. What happens over time if customers know their own health better than the insurer?
- ✅ **Healthier people drop out, costs per customer rise, and the price has to go up** — At an average price, healthy customers are overcharged and leave, raising the average cost — adverse selection.
- ❌ **Nothing — the price reflects the average** — The average changes as people decide whether to buy at that price.
- 🟡 **Competition between insurers fixes it** — Competition helps with prices, but every insurer faces the same hidden information.

**Where the comparison holds:** The informed side decides whether to participate at a pooled price, like car owners.
**Where it differs:** Insurance can be made compulsory or priced by observable risk factors — tools the car market lacks.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 7 · Completion

**Takeaway:** Signals lose meaning when they’re cheap to imitate, crowds lose information when they copy, and markets shrink when only the informed can see quality.

**Remember:**
- Separation needs imitation to be too costly.
- Cascades make choices uninformative.
- Adverse selection drives good quality out first.

*Your path (computed): one line per scenario on how your first prediction went, plus how the transfer check went.*

**Reflection:** Where have you seen a signal lose its meaning because everyone started sending it?

**Up next:** Final module: groups. First, coalitions — and why agreed deals still fall apart.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

