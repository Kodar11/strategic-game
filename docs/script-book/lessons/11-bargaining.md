# Lesson 11 · Bargaining and Fairness

**Module 4: Bargaining, Waiting, and Repeated Interaction** · **Concept:** Ultimatum & alternating offers · **~8 min** · id `bargaining`

> Who gets what depends on what happens if talks fail.

← [Lesson 10: Incentives and Hidden Actions](10-incentive-shift.md) · [Index](../README.md) · [Lesson 12: The Cost of Waiting](12-war-of-attrition.md) →

**My rating:** ☐1 ☐2 ☐3 ☐4 ☐5   **Overall feeling:**

> 

---

*Built on the shared lesson runner: Intro → Scenario A → The idea (lab) → Scenario B → Scenario C → Check your reasoning → Completion.*

### Screen 1 · Intro — "Who gets what?"
*Button: **Start***

**Kicker:** Lesson 11 **Title:** Who gets what?
**Body:** Bargaining divides a surplus. What each side gets depends less on fairness speeches and more on what happens if they say no.

> **Kavya:** Offer me too little and I’ll walk — even if it costs me.
>
> **Meera:** Then the question is whether walking away is credible, and what it costs.

**Panel — The strategic question:** What gives a negotiator power over the split?

**In this lesson you will:**
- Compare Ultimatum and Dictator Games, and money-only predictions with observed fairness.
- Solve alternating offers with delay costs by backward induction.
- Recognise the hold-up problem.

*Three games: learn the mechanism, change an assumption, then use it somewhere new.*

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 2 · Scenario A (Learn the mechanism) — "Take it or leave it"
*Purpose (internal): Compare a split the other side can’t refuse with one they can.*

**Setup:** Two splits of 10 coins with Kavya. In the first, she must take whatever you give (a Dictator Game). In the second, she can reject your offer — and then neither of you gets anything (an Ultimatum Game).

> **Kavya:** I have a line I won’t go below. I’ll tell you afterwards.

**The rules:**
- Part 1: you decide how many coins Kavya gets. She can’t refuse.
- Part 2: you offer a split. Kavya accepts (that split happens) or rejects (both get 0).

**Predict first:** If players care only about money, what does the model predict you offer in part 2?
- ✅ **The smallest possible amount** — A responder who only cares about coins prefers something to nothing, so accepts any offer. Knowing that, a money-only proposer offers as little as possible.
- 🔵 **Half — anything less gets rejected** — In experiments, low offers often are rejected and many offers are near half. But that comes from people caring about fairness — outside the money-only model the question asks about.
- 🔵 **Around 3** — That would be right if you knew the responder rejects below 3 — a fairness preference the money-only model leaves out.
*Model answer (shown after play):* The smallest amount (0): a money-only responder accepts anything.

**What you decide in the game:**
1. Part 1 · How many of 10 coins do you give Kavya? She can’t refuse. — slider 0–10 coins (step 1, starts at 5)
2. Part 2 · A new 10 coins. How many do you offer? If Kavya rejects, you both get 0. — slider 0–10 coins (step 1, starts at 5)

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *Kavya accepted your offer of 5.*
- Stats: You (both parts): 10 · Kavya (both parts): 10
- Kavya’s rule (now revealed — a stated assumption about this character): accept 3 or more, reject anything less.
- A purely money-motivated responder would accept any offer, so the money-only prediction is to offer 0 (or the smallest unit).
- In part 1 you gave 5 although Kavya had no way to refuse — any gift there reflects your own preferences, not bargaining power.

**The reasoning (shown after play):**
- The money-only model predicts tiny offers and acceptance of anything. Experiments consistently find something else: in many studies the most common ultimatum offers are 40–50% of the pie, and offers below about 20% are often rejected (see Camerer, 2003, for a review).
- Dictator-game giving is usually lower than ultimatum offers. The gap suggests part of a generous ultimatum offer is strategic — fear of rejection — rather than pure generosity. Kavya’s threshold here is a stated assumption that stands in for those preferences.

**Takeaway:** The power to refuse changes offers. Whether refusal is credible depends on what the responder cares about — money alone, or fairness too.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You (proposer) and Kavya (responder).
- **Actions:** You: coins offered 0–10. Kavya (part 2): accept or reject.
- **Timing:** Sequential: offer, then response.
- **Information:** Complete information about the rules.
- **Payoffs:** Money-only model: coins received.
- **Simulated players (revealed after play):** Kavya (simulated) accepts any part-2 offer of 3 or more — an assumption about this character, not empirical evidence.
- **Ties:** A money-only responder who gets 0 either way is assumed to accept.
- **Solution concept (revealed after play):** Money-only backward induction: offer 0 in both parts; the responder accepts.
- **Source:** canonical — Ultimatum Game (Güth, Schmittberger & Schwarze, 1982) and Dictator Game (Kahneman, Knetsch & Thaler, 1986; Forsythe et al., 1994).

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 3 · The idea — "Bargaining power: outside options, delay and credible rejection"
*Must try the lab to continue.*

> **Sen:** Each side accepts any deal at least as good as what it gets by refusing. Change the cost of delay or the outside option, and the split changes with it.

**Interactive lab (param):** How much of the pie survives each round, and how many rounds are there? See what the first proposer can keep.

- Slider **Share of the pie left after each rejection**: 10–90, starts at 60
- Slider **Rounds of offers**: 1–6, starts at 3
*(The result readout under the sliders is computed live in the app.)*

**Panel (insight) — Delay costs create first-mover power:** When the pie shrinks a lot after each rejection, the first proposer can keep most of it. With many rounds and cheap delay, the split moves towards equal — but in a short game, the last proposer gains power too.

**Panel (info) — Model vs people:** A money-only model predicts tiny ultimatum offers. Real responders often reject offers they see as unfair, and proposers anticipate it. Kavya’s threshold was an assumption standing in for that.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 4 · Scenario B (Change an assumption) — "The shrinking deal"
*Purpose (internal): Rejection no longer ends the game — but every round of delay shrinks the pie.*

**Setup:** You and Kavya are negotiating a joint contract worth 100 if signed today. If you can’t agree, the opportunity shrinks: 60 next round, 30 in the last round, then nothing. You propose first, then Kavya, then you.

**The rules:**
- Round 1: you propose a split of 100. Kavya accepts or rejects.
- Round 2: Kavya proposes a split of 60. You accept or reject.
- Round 3: you propose a split of 30. If rejected, both get 0.
- A responder who is exactly indifferent accepts.

**Predict first:** What is the smallest round-1 offer Kavya will accept?
- ✅ **30** — In round 3 you’d offer her 0. So in round 2 she must give you 30 of 60 and keeps 30. Rejecting round 1 is worth 30 to her — so 30 is enough.
- ❌ **50 — an even split** — She’d accept 50, but she’d also accept 30: rejecting only gets her 30 next round.
- ❌ **60 — next round’s pie** — The pie next round is 60, but she has to give you 30 of it to stop you rejecting.
*Model answer (shown after play):* 30 — what she could get by rejecting.

**What you decide in the game:**
1. Round 1 (pie 100): how much do you offer Kavya? — slider 0–100 (step 5, starts at 50)

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *Deal in round 1: you 50, Kavya 50.*
- Stats: You: 50 · Kavya: 50 · Lost to delay: 0
- Kavya’s rule: the subgame-perfect one — accept any offer at least what she would get by waiting (30, 30, 0 in rounds 1–3), and offer you exactly your minimum in round 2.
- The backward-induction deal is immediate: offer 30 in round 1 and keep 70.

**The reasoning (shown after play):**
- Bargaining power comes from what happens if you say no. Here, delay is costly for both, so each side’s alternative is worth less than the current pie — and the first proposer can capture the difference.
- Change the delay costs and the split changes. In a short game like this, whoever makes the last offer has power too: if the pie barely shrank, you (proposing in round 3) could keep almost everything. Only with many rounds and cheap delay — Rubinstein’s infinite-horizon model — does the split approach half each.

**Takeaway:** In a negotiation with delay, work backwards: what each side would get by waiting decides what they accept today.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You and Kavya.
- **Actions:** Offers in multiples of 5; accept or reject.
- **Timing:** Alternating offers, three rounds.
- **Information:** Complete and perfect information.
- **Payoffs:** Share of the pie in the round of agreement.
- **Simulated players (revealed after play):** Kavya plays the subgame-perfect strategy.
- **Ties:** Indifferent responders accept.
- **Solution concept (revealed after play):** Backward induction: round 3 you keep 30; so in round 2 Kavya must offer you 30; so in round 1 you offer her 30 and keep 70.
- **Source:** adapted — Finite alternating-offers bargaining (Ståhl, 1972; Rubinstein, 1982 for the infinite version).

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 5 · Scenario C (Transfer the reasoning) — "The custom tooling"
*Purpose (internal): An investment made before the negotiation changes who has power in it.*

**Setup:** You supply parts to one buyer. Custom tooling (cost 30) would raise the value of your deal from 50 to 100 — but the tooling is useless for anyone else. Prices are negotiated after you invest, splitting the gains 50/50.

**The rules:**
- No tooling: the deal is worth 50, split 25/25.
- Tooling, then negotiate: the deal is worth 100, split 50/50; you’ve paid 30.
- Contract first: before investing, you can sign a contract giving you 65 of the 100. The buyer signs if it gets at least what it would without the contract (25).

**Predict first:** If you invest and negotiate the price afterwards, what is your net payoff?
- ✅ **20** — Once the tooling exists, its cost is sunk and the buyer bargains over the full 100: you get 50, minus 30 spent.
- ❌ **70 — 100 minus my cost** — That assumes you keep the whole gain. After you invest, the buyer can insist on half, because the tooling is worthless elsewhere.
- ❌ **35** — That’s what the contract gives you — but only if you sign it before investing.
*Model answer (shown after play):* 20: half of 100, minus the 30 you already spent.

**What you decide in the game:**
1. What do you do? — options: **Invest, then negotiate the price** / **Don’t invest** / **Sign a contract (65 for me), then invest**

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *You invested; the buyer negotiated half of the 100.*
- Stats: You (net): 20 · Buyer: 50 · Total value: 70
- Net payoffs — invest then negotiate: 20; don’t invest: 25; contract: 35.
- Investing creates 20 of extra value (100 − 30 vs 50), but without protection you capture too little of it to make it worth your while.

**The reasoning (shown after play):**
- After you invest, your cost is sunk and your tooling has no other use — so your outside option is weak and the buyer can capture half of the value you created. Anticipating that, you don’t invest, and a valuable deal is lost.
- Contracts, ownership or long-term relationships solve hold-up by fixing terms before the specific investment is made.

**Takeaway:** An investment that only pays off with one partner weakens your bargaining position. Agree terms before you invest.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You (supplier) and the buyer.
- **Actions:** Invest and negotiate later, don’t invest, or sign a contract and invest.
- **Timing:** Investment (and any contract) first; price negotiation after.
- **Information:** Complete information.
- **Payoffs:** Your share − investment cost; the buyer’s share.
- **Simulated players (revealed after play):** The buyer bargains to an equal split of whatever is on the table, and signs a contract that leaves it at least 25.
- **Solution concept (revealed after play):** Without a contract, investing nets you 20 < 25, so you don’t invest — the hold-up problem. A contract (35) solves it.
- **Source:** adapted — The hold-up problem (Williamson, 1985; Grout, 1984). Equal-split bargaining is a stated assumption.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 6 · Somewhere new — "Check your reasoning"
*Body: A different situation. No hints about which idea applies.*

**Question:** You’re negotiating a salary. You have a written offer from another firm for 50,000. The employer knows. What sets your bargaining position?
- ✅ **The 50,000 offer: any deal must beat it for you to accept** — Your outside option sets the minimum you accept — and the employer knows it.
- ❌ **How much I need the money** — Needing it doesn’t raise what you can demand; if anything, it weakens your willingness to walk.
- 🟡 **What would be fair** — Fairness norms can matter in practice, but the credible alternative is what anchors the bargain.

**Where the comparison holds:** Your alternative works like the colleague’s option to escalate: it sets the floor.
**Where it differs:** Real negotiations involve uncertainty about each other’s alternatives and relationships after the deal.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 7 · Completion

**Takeaway:** In bargaining, power comes from what you can do if talks fail — your outside option, your patience, and your credibility in saying no.

**Remember:**
- Money-only models predict small offers; real people often punish unfair ones.
- Backward induction solves alternating offers with delay.
- Agree terms before making investments that only pay off with one partner.

*Your path (computed): one line per scenario on how your first prediction went, plus how the transfer check went.*

**Reflection:** In your last negotiation, what was your alternative — and did the other side know it?

**Up next:** Next: when the bargaining turns into waiting, and both sides pay for every day.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

