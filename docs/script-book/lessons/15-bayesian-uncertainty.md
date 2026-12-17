# Lesson 15 · Decisions Under Uncertainty

**Module 5: Information, Beliefs, and Strategic Choice** · **Concept:** Bayesian reasoning · **~8 min** · id `bayesian-uncertainty`

> Hidden types, priors, evidence — and when information is worth buying.

← [Lesson 14: Reasoning from Beliefs](14-strategy-detective.md) · [Index](../README.md) · [Lesson 16: Signals and Secrets](16-signaling.md) →

**My rating:** ☐1 ☐2 ☐3 ☐4 ☐5   **Overall feeling:**

> 

---

*Built on the shared lesson runner: Intro → Scenario A → The idea (lab) → Scenario B → Scenario C → Check your reasoning → Completion.*

### Screen 1 · Intro — "You can’t see who they are"
*Button: **Start***

**Kicker:** Lesson 15 **Title:** You can’t see who they are
**Body:** Competitors, suppliers and partners come in types — tough or soft, reliable or not — and only they know which.

> **Meera:** You can’t see the type. But you can put a probability on it, and update it when evidence arrives.
>
> **Aarav:** And decide on the average, weighted by those chances?

**Panel — The strategic question:** How should you decide when the other side’s type is hidden?

**In this lesson you will:**
- Compute expected payoffs over hidden types.
- Update beliefs with Bayes’ rule.
- Judge whether information is worth its cost.

*Three games: learn the mechanism, change an assumption, then use it somewhere new.*

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 2 · Scenario A (Learn the mechanism) — "Who are you up against?"
*Purpose (internal): The competitor’s type is private: decide on expected payoffs.*

**Setup:** You’re considering entering a new city. The local competitor is either tough (it always fights newcomers) or soft (it always accommodates). From industry data, 40% of such competitors are tough. Only they know their type.

**The rules:**
- Enter against a tough competitor: −4. Enter against a soft one: +6.
- Stay out: 0.
- The competitor’s type is drawn: tough with probability 40%.

**Predict first:** What is the expected payoff of entering?
- ✅ **+2** — 40% of the time you lose 4, 60% of the time you gain 6: −1.6 + 3.6 = 2.
- ❌ **+1 — the average of −4 and 6** — A simple average treats both types as equally likely. Weight each by its probability.
- ❌ **+6** — That’s the payoff only against the soft type.
*Model answer (shown after play):* +2: 0.4 × (−4) + 0.6 × 6.

**What you decide in the game:**
1. Do you enter? — options: **Enter** / **Stay out**

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *The competitor was soft. It accommodated.*
- Stats: Your payoff: 6 · Expected (enter): +2
- A good decision can have a bad outcome: entering was right on average even when the draw went against you.

**The reasoning (shown after play):**
- With a hidden type, you can’t condition on what the other side is — only on what you believe. Weight each possibility by its probability and compare expected payoffs.
- This is uncertainty about who someone is (a hidden type), not about what they secretly did (a hidden action, Lesson 10).

**Takeaway:** When you can’t see the other side’s type, decide on the probability-weighted payoff — and judge the decision, not the draw.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You and the competitor.
- **Actions:** You: enter or stay out. Competitor: fight or accommodate.
- **Timing:** You decide; the competitor responds according to its type.
- **Information:** Hidden type: you know only the prior (40% tough).
- **Payoffs:** You: −4 / +6 / 0. Tough types prefer fighting (3 vs 1); soft types accommodating (4 vs 1).
- **Simulated players (revealed after play):** Each type plays its own best response: tough fights, soft accommodates.
- **Chance:** Nature draws the type: tough 0.4, soft 0.6.
- **Solution concept (revealed after play):** Bayesian decision: expected payoff of entering = 0.4 × (−4) + 0.6 × 6 = 2 > 0.
- **Source:** original — A minimal Bayesian game designed for this app.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 3 · The idea — "Bayesian reasoning"
*Must try the lab to continue.*

> **Sen:** Start with a prior. When evidence arrives, ask how likely it is under each possibility. The posterior weighs both — and decisions use the posterior.

**Interactive lab (param):** Change the base rate and how strongly the evidence points each way. Watch the posterior.

- Slider **Base rate (prior)**: 1–90, starts at 10
- Slider **Chance of the evidence if it’s true**: 5–100, starts at 70
- Slider **Chance of the evidence if it’s false**: 5–100, starts at 20
*(The result readout under the sliders is computed live in the app.)*

**Panel (insight) — Base rates matter:** A late delivery is 3.5 times as likely from an unreliable supplier, yet only 28% of late suppliers are unreliable — because most suppliers are reliable.

**Panel (info) — Information has a price:** Information is worth buying only if it’s likely to change your decision by more than it costs. An 80%-accurate report was worth 0.56 — less than its price of 1.

**Panel (caution) — Models can fail:** Isaac Newton lost a fortune in the South Sea Bubble, and in 1998 a hedge fund run by Nobel-winning economists collapsed when markets stopped behaving like its models. A model is only as good as its assumptions: check them.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 4 · Scenario B (Change an assumption) — "The market report"
*Purpose (internal): Same decision — but now you can pay for a noisy signal before acting.*

**Setup:** Same city, same 40% chance of a tough competitor. A consultancy offers a report for 1. It’s right 80% of the time: it says “tough” for 80% of tough competitors and “soft” for 80% of soft ones.

**The rules:**
- Decide whether to buy the report (cost 1).
- If you buy it, you see what it says, then decide whether to enter.
- Payoffs as before: −4, +6 or 0, minus the report’s cost.

**Predict first:** Is the 80%-accurate report worth its cost of 1?
- ✅ **No — it’s worth less than it costs** — With the report you’d stay out after “tough” and enter after “soft”: expected 2.56. Without it, entering is worth 2. The report adds 0.56 — less than 1.
- ❌ **Yes — more information is always better** — Free information never hurts. Costly information is worth buying only if it’s likely to change your decision by enough.
- 🟡 **Yes — 80% is very accurate** — Accuracy matters, but so do the stakes and the prior. Here, even a perfect report would be worth only 1.6.
*Model answer (shown after play):* No — it adds about 0.56 in expected value.

**What you decide in the game:**
1. Buy the market report for 1? — options: **Buy the report (cost 1)** / **Decide without it**
2. The report says: “tough competitor”. Do you enter the market? — options: **Enter** / **Stay out**

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *The competitor was soft — it accommodated. You entered.*
- Stats: Your payoff: 5 · Value without report: 2 · Value with report: 1.56
- After a “tough” report, the chance of a tough competitor was 73%.
- The report is worth 0.56 before its cost — less than the 1 it costs.

**The reasoning (shown after play):**
- Information has value only through the decisions it changes. Here the report changes your choice only when it says “tough” — and even then it’s wrong 27% of the time.
- Compute the value of the decision with and without the information. If the difference is smaller than the price, skip it — even though the information is “good”.

**Takeaway:** Buy information when it’s likely to change your decision by more than it costs — not merely because it’s accurate.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You and the competitor.
- **Actions:** Buy the report or not; then enter or stay out.
- **Timing:** Information purchase → signal → entry decision.
- **Information:** Hidden type; a signal with P(“tough” | tough) = P(“soft” | soft) = 0.8.
- **Payoffs:** As in scenario A, minus 1 if you bought the report.
- **Simulated players (revealed after play):** Types behave as before.
- **Chance:** Type (0.4 tough) and report (80% accurate).
- **Solution concept (revealed after play):** Value of the report: with it, 2.56 (stay out after “tough”, enter after “soft”); without, 2. Worth 0.56 < cost 1.
- **Source:** original — Value of imperfect information, designed for this app.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 5 · Scenario C (Transfer the reasoning) — "The late delivery"
*Purpose (internal): Evidence arrives: update your belief, and see whether your best decision flips.*

**Setup:** You’re about to sign a big contract with a new supplier. 10% of new suppliers turn out unreliable. Unreliable suppliers deliver trial orders late 70% of the time; reliable ones are late 20% of the time. Signing pays +5 with a reliable supplier and −20 with an unreliable one.

**The rules:**
- You decide once before the trial order, then again after it arrives late.
- Only the second decision counts.
- Signing: +5 (reliable) or −20 (unreliable). Not signing: 0.

**Predict first:** After the late delivery, what is the chance the supplier is unreliable?
- ✅ **28%** — Of 100 suppliers, 7 unreliable ones and 18 reliable ones deliver late. Late suppliers: 25, of which 7 are unreliable: 28%.
- ❌ **70%** — 70% is how often unreliable suppliers are late — not how often late suppliers are unreliable. Most suppliers are reliable, so many late ones are too.
- ❌ **10% — one trial proves nothing** — Lateness is 3.5 times as likely from an unreliable supplier, so it should move your belief up from 10%.
*Model answer (shown after play):* 28%.

**What you decide in the game:**
1. Before the trial order: would you sign the big contract now? — options: **Sign** / **Don’t sign**
2. The trial order arrives late. Now: sign the big contract? — options: **Sign** / **Don’t sign**

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *The supplier turned out to be reliable. You signed.*
- Stats: Your payoff: 5 · P(unreliable) before: 10% · After a late trial: 28%
- Expected value of signing: 2.5 before the evidence, -2 after it.
- Out of 100 suppliers: 10 unreliable (7 of them late), 90 reliable (18 of them late). Of the 25 late ones, 7 are unreliable: 28%.

**The reasoning (shown after play):**
- Bayes’ rule combines how common unreliable suppliers are (10%) with how strongly lateness points to them (70% vs 20%). The posterior, 28%, is far below 70% because reliable suppliers are so much more common.
- Expected money isn’t the whole story: if a −20 loss would be ruinous for your firm, you might refuse even when the expected value is positive. Expected utility, not just expected money, should drive a decision with large downside risk.

**Takeaway:** Update beliefs by asking how likely the evidence is under each possibility — and check whether the update changes what you should do.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You (a single decision-maker facing a hidden type).
- **Actions:** Sign or don’t sign.
- **Timing:** Prior decision (recorded), evidence, final decision.
- **Information:** Prior P(unreliable) = 0.1; likelihoods P(late | unreliable) = 0.7, P(late | reliable) = 0.2.
- **Payoffs:** +5 / −20 / 0.
- **Chance:** The supplier’s type, conditional on the late trial (posterior 28% unreliable).
- **Solution concept (revealed after play):** Bayes: P(unreliable | late) = 0.07 / 0.25 = 0.28. Expected value of signing falls from +2.5 to −2: the decision flips.
- **Source:** original — Designed for this app.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 6 · Somewhere new — "Check your reasoning"
*Body: A different situation. No hints about which idea applies.*

**Question:** A screening test for a rare condition (1 in 1,000 people) is 99% accurate. Someone tests positive. What should they think?
- ✅ **The chance they have it is still well under 50%, because the condition is so rare** — Of 1,000 people, about 1 true positive and about 10 false positives: roughly 1 in 11.
- ❌ **There’s a 99% chance they have it** — 99% is how often the test is right, not how often a positive is right. The rarity matters.
- ❌ **Ignore it — rare conditions don’t happen** — The positive result raised the chance from 0.1% to about 9%. That’s worth following up.

**Where the comparison holds:** A base rate combined with how strongly the evidence points each way, exactly like the late supplier.
**Where it differs:** Medical decisions involve follow-up tests and very unequal costs of errors.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 7 · Completion

**Takeaway:** Put probabilities on what you can’t see, update them with evidence, and decide on expected value — while remembering that big losses can matter more than their average.

**Remember:**
- Hidden types are about who someone is; hidden actions are about what they did.
- Posterior ∝ prior × likelihood.
- Information is worth what it changes, not what it reveals.

*Your path (computed): one line per scenario on how your first prediction went, plus how the transfer check went.*

**Reflection:** When did evidence last change your mind — and by how much should it have?

**Up next:** Next: when the informed side acts to reveal what it knows.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

