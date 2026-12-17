# Lesson 9 · Threats and Credibility

**Module 3: Timing, Commitment, and Incentives** · **Concept:** Credible commitment · **~8 min** · id `credibility`

> A threat only works if carrying it out would make sense.

← [Lesson 8: Move First, Win More](08-sequential-moves.md) · [Index](../README.md) · [Lesson 10: Incentives and Hidden Actions](10-incentive-shift.md) →

**My rating:** ☐1 ☐2 ☐3 ☐4 ☐5   **Overall feeling:**

> 

---

*Built on the shared lesson runner: Intro → Scenario A → The idea (lab) → Scenario B → Scenario C → Check your reasoning → Change the game → Completion.*

### Screen 1 · Intro — "Words are cheap"
*Button: **Start***

**Kicker:** Lesson 9 **Title:** Words are cheap
**Body:** Threats and promises are about the future. Whether they work depends on what the speaker will want to do when the future arrives.

> **Rohan:** Enter my market and you’ll regret it.
>
> **Aarav:** Would he really hurt himself to hurt me?

**Panel — The strategic question:** When does a threat actually change what the other side does?

**In this lesson you will:**
- Test threats with backward induction.
- See how a real commitment changes future incentives.
- Tell credible threats from empty ones in new settings.

*Three games: learn the mechanism, change an assumption, then use it somewhere new.*

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 2 · Scenario A (Learn the mechanism) — "“Enter and I’ll crush you”"
*Purpose (internal): Test a threat with backward induction: would carrying it out make sense?*

**Setup:** You’re thinking of opening a shop in Rohan’s town. He has made his position clear.

> **Rohan:** Open here and I’ll start a price war. We’ll both bleed, but you’ll bleed more.

**The rules:**
- Stay out: you 0, Rohan 10.
- Enter and Rohan fights: you −2, Rohan 2.
- Enter and Rohan shares: you 4, Rohan 5.
- Rohan decides after seeing whether you entered.

- **You** decides: Do you open your shop in Rohan’s market?
  - *Stay out* → payoffs (You, Rohan): 0, 10
  - *Enter*
    - **Rohan** decides
      - *Rohan starts a price war* → payoffs (You, Rohan): -2, 2
      - *Rohan shares the market* → payoffs (You, Rohan): 4, 5

**Predict first:** If you enter, will Rohan really start a price war?
- ✅ **No — once I’m in, fighting costs him** — After entry, Rohan compares 2 (fight) with 5 (share). Carrying out the threat would hurt him, so a rational Rohan shares.
- ❌ **Yes — he said he would** — Saying it costs nothing. What matters is his payoff when the moment comes: 2 vs 5.
- 🔵 **Maybe, to look tough for the future** — Reputation for future entrants could change things — but that’s a bigger game than this one. In this one-off market, fighting simply loses him 3.
*Model answer (shown after play):* No: once you’re in, fighting pays him 2 and sharing 5.

**What you decide in the game:**
1. Do you open your shop in Rohan’s market? — options: **Stay out** / **Enter**

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *Stay out*
- Stats: You: 0 · Rohan: 10
- Rohan’s rule: once you’ve decided, he does whatever pays him more from that point on.
- Backward induction predicts Enter → Rohan shares the market, which pays you 4.

**The reasoning (shown after play):**
- A threat is credible only if carrying it out is in the threatener’s interest when the time comes. Rohan’s fight pays him 2; sharing pays 5. Once you’re in, he won’t fight.
- Backward induction exposes the empty threat: solve Rohan’s choice first, then yours. Entering earns 4 > 0.
- Real case: when Microsoft weighed launching the Xbox against Sony’s PlayStation 2, a Sony threat of a price war mattered only if fighting would really pay Sony once the Xbox was on the shelves.

**Takeaway:** Judge a threat by what it would cost the person to carry it out — not by how loudly it’s made.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You (entrant) and Rohan (incumbent).
- **Actions:** You: enter or stay out. Rohan, after entry: fight or accommodate.
- **Timing:** Sequential.
- **Information:** Perfect information; payoffs common knowledge.
- **Payoffs:** As listed (you first).
- **Simulated players (revealed after play):** After entry, Rohan does what pays him more at that point.
- **Solution concept (revealed after play):** Subgame-perfect equilibrium: enter, Rohan accommodates. The threat is not credible.
- **Source:** canonical — The standard entry-deterrence game (cf. Selten, 1978).

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 3 · The idea — "Credible threats and commitment"
*Must try the lab to continue.*

> **Sen:** A threat is credible when carrying it out is the threatener’s best choice at that point. A commitment makes it credible by changing those later payoffs — or removing the option to back down.

**Interactive lab (tree):** Solve the capacity game backwards. Watch how the investment changes your own later choice.

- **You** decides: Do you build extra capacity before the entrant decides?
  - *Don’t build extra capacity*
    - **Entrant** decides
      - *Entrant stays out* → payoffs (You, Entrant): 10, 0
      - *Entrant enters*
        - **You** decides: The entrant is in. Fight or share?
          - *Fight* → payoffs (You, Entrant): 2, -2
          - *Share the market* → payoffs (You, Entrant): 5, 4
  - *Build extra capacity (costs 3)*
    - **Entrant** decides
      - *Entrant stays out* → payoffs (You, Entrant): 7, 0
      - *Entrant enters*
        - **You** decides: The entrant is in. Fight or share?
          - *Fight* → payoffs (You, Entrant): 4, -2
          - *Share the market* → payoffs (You, Entrant): 2, 4

*Button: "Solve the last decision" → "Solve the next step back".*

**Panel (insight) — What made the capacity threat work:** Spare capacity made a price war pay you 4 instead of 2, more than sharing. The entrant could see it, so stayed out.

**Panel (caution) — Irreversible isn’t enough:** Spending money only helps if it changes the comparison you’ll face later. Sunk spending that leaves “fight vs share” unchanged is just a loss.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 4 · Scenario B (Change an assumption) — "Making the threat real"
*Purpose (internal): Now you’re the incumbent — and you can change your own future incentives before the entrant decides.*

**Setup:** You run the only shop in town and a newcomer is deciding whether to enter. Before they decide, you can build extra capacity (cost 3). Spare capacity makes a price war cheaper for you and sharing worse.

**The rules:**
- Without capacity: entrant stays out → you 10; enters → you fight (2) or share (5); entrant gets −2 if you fight, 4 if you share.
- With capacity (cost 3 already counted): stays out → you 7; enters → fight 4 or share 2; entrant gets −2 or 4.
- The entrant sees whether you built capacity, then decides.

- **You** decides: Do you build extra capacity before the entrant decides?
  - *Don’t build extra capacity*
    - **Entrant** decides
      - *Entrant stays out* → payoffs (You, Entrant): 10, 0
      - *Entrant enters*
        - **You** decides: The entrant is in. Fight or share?
          - *Fight* → payoffs (You, Entrant): 2, -2
          - *Share the market* → payoffs (You, Entrant): 5, 4
  - *Build extra capacity (costs 3)*
    - **Entrant** decides
      - *Entrant stays out* → payoffs (You, Entrant): 7, 0
      - *Entrant enters*
        - **You** decides: The entrant is in. Fight or share?
          - *Fight* → payoffs (You, Entrant): 4, -2
          - *Share the market* → payoffs (You, Entrant): 2, 4

**Predict first:** After you build capacity, is the threat to fight credible?
- ✅ **Yes — fighting now pays me more than sharing** — With spare capacity, a price war pays 4 and sharing 2. The entrant can see that and stays out.
- ❌ **No — threats are never credible** — A threat becomes credible when carrying it out is in your interest. The investment changed exactly that.
- 🟡 **Yes — because the money is spent and can’t be recovered** — Irreversibility matters, but only because it changes your payoffs: fight now beats share (4 > 2). An irreversible spend that didn’t change that comparison wouldn’t help.
*Model answer (shown after play):* Yes: with capacity, fighting pays you 4 and sharing only 2.

**What you decide in the game:**
1. Do you build extra capacity before the entrant decides? — options: **Don’t build extra capacity** / **Build extra capacity (costs 3)**
2. The entrant is in. Fight or share? — options: **Fight** / **Share the market**

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *Don’t build extra capacity → Entrant enters → Fight*
- Stats: You: 2 · Entrant: -2
- The entrant’s rule: work out how you would respond, and enter only if that leaves them better off than staying out.
- Backward induction predicts Build extra capacity (costs 3) → Entrant stays out, which pays you 7.

**The reasoning (shown after play):**
- Without capacity, if the entrant comes in you’d rather share (5 > 2), so they enter and you get 5. With capacity, you’d rather fight (4 > 2), so they stay out and you get 7.
- The investment works because it changes your own future incentives — not because it is big, loud or irreversible in itself.

**Takeaway:** To make a threat credible, change what you’ll want to do when the time comes — and make sure the other side can see it.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You (incumbent) and the entrant.
- **Actions:** You: build capacity or not; later, fight or share if they enter. Entrant: enter or stay out.
- **Timing:** Sequential: capacity → entry → response.
- **Information:** Perfect information.
- **Payoffs:** As listed (you first).
- **Simulated players (revealed after play):** The entrant enters only if your later best response would leave them better off than staying out.
- **Solution concept (revealed after play):** Subgame-perfect equilibrium: build capacity; the entrant stays out; you earn 7 (vs 5 without).
- **Source:** adapted — Capacity as a strategic commitment, after Dixit (1980); numbers are this app’s.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 5 · Scenario C (Transfer the reasoning) — "The weekend bonus"
*Purpose (internal): Transfer: from threats to promises. A reward offered now for something the other side does later.*

**Setup:** Your manager needs a report by Monday and says: “Work this weekend and I’ll get you a 5-point bonus.” Nothing is in writing, the manager decides on bonuses alone, and this is a one-off project. The weekend costs you 3; the finished report is worth 8 to the manager.

**The rules:**
- Normal hours: nothing changes (0 each).
- Weekend, bonus paid: you 5 − 3 = 2; the manager 8 − 5 = 3.
- Weekend, bonus skipped: you −3; the manager keeps all 8.
- The manager decides about the bonus after the weekend is worked.

- **You** decides: Do you work the weekend for the promised bonus?
  - *Work normal hours* → payoffs (You, Manager): 0, 0
  - *Work the weekend*
    - **Manager** decides
      - *Manager pays the bonus* → payoffs (You, Manager): 2, 3
      - *Manager skips the bonus* → payoffs (You, Manager): -3, 8

**Predict first:** Once your weekend is worked, will a manager who cares only about these points pay the bonus?
- ✅ **No — by then paying only costs the manager** — After the weekend, the manager compares 3 (pay) with 8 (skip). The promise asked for something that won’t be in the manager’s interest when the time comes.
- ❌ **Yes — a promise is a promise** — Saying it costs nothing, and nothing makes breaking it costly here. Judge a promise like a threat: by what the promiser will prefer later.
- 🟡 **Only if the bonus were written into a binding agreement** — That is exactly what would fix it — a binding agreement changes the manager’s later payoffs. As described, though, nothing binds the manager, so the answer here is no.
*Model answer (shown after play):* No: after the weekend, skipping pays the manager 8 and paying only 3.

**What you decide in the game:**
1. Do you work the weekend for the promised bonus? — options: **Work normal hours** / **Work the weekend**

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *Work normal hours*
- Stats: You: 0 · Manager: 0
- The manager’s rule: once the weekend is worked, do whatever pays the manager more.
- You followed the backward-induction path (Work normal hours).
- Declining was the sensible reply to an unenforceable promise — even though a kept promise would have left you both better off (2 and 3 instead of 0 and 0).

**The reasoning (shown after play):**
- A threat says “do this or I’ll hurt you later”; a promise says “do this and I’ll reward you later”. Both are tested the same way: when “later” arrives, will the promiser still want to follow through? Here the manager won’t, so the promise is worth nothing.
- The cost falls on both sides: you stay home, and the manager loses a report worth 8 that would have cost only 5. That’s why credible promises are valuable — and why people use contracts, deposits, or relationships they want to keep (Lesson 13) to make them binding.

**Takeaway:** Test a promise the way you test a threat: when the time comes, will keeping it still be in their interest?

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You and your manager.
- **Actions:** You: work the weekend or normal hours. Manager, after a worked weekend: pay the bonus or skip it.
- **Timing:** Sequential: you act first; the manager decides afterwards.
- **Information:** Perfect information; one-off interaction; the promise is not binding.
- **Payoffs:** As listed (you first). Both care only about these points.
- **Simulated players (revealed after play):** After the weekend, the manager does what pays the manager more.
- **Solution concept (revealed after play):** Subgame-perfect equilibrium: the manager would skip (8 > 3), so you work normal hours (0 > −3). Both miss (2, 3).
- **Source:** original — Designed for this app: the promise counterpart of the entry game (a one-shot trust problem).

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 6 · Somewhere new — "Check your reasoning"
*Body: A different situation. No hints about which idea applies.*

**Question:** A parent tells a teenager: “If you’re home late again, we’re cancelling the family holiday.” The whole family has been looking forward to it. How credible is this?
- ✅ **Not very — cancelling hurts the parents and siblings too** — When the moment comes, cancelling costs the threatener a lot. That makes it tempting to back down — which the teenager can anticipate.
- ❌ **Very — parents have the authority** — Authority makes it possible, not attractive. Ask what the parent will prefer at the time.
- 🟡 **It depends on whether the parents have carried out threats before** — Reputation can matter in repeated settings — but this particular threat is costly to carry out, so it starts weak.

**Where the comparison holds:** The threatened action hurts the threatener, like Rohan fighting a price war after you’ve entered.
**Where it differs:** Families interact repeatedly and care about each other, which can make even costly threats sometimes credible.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 7 · Change the game — "Making a promise believable"
**Body:** In the weekend bonus, your manager’s promise was worthless: when Monday came, paying wouldn’t be in their interest. Promises fail like threats do, but you can change the game around them.

**Question:** Which change would make the manager’s promise believable?
- 🟡 **The manager repeats the promise, firmly, in front of the team** — A public promise adds a small reputation cost to breaking it. That can help in a long relationship, but on a one-off project the temptation is still bigger.
- ✅ **The bonus is paid into a held account before the weekend and released when the report arrives** — Keeping the promise is now automatic: on Monday the manager has nothing left to decide. Taking away the future choice is what makes a promise credible.
- ❌ **You decide to trust them this once** — Trusting them doesn’t change the manager’s Monday choice: skipping the bonus still pays them more.

**In the real world:** A parent who has broken dessert promises before can rebuild trust with a costly gesture: a week of free dessert, which a trickster would never give. Firms do the same with deposits, escrow and money-back guarantees.
**What could go wrong:** Locking in a promise also locks in its cost: if the work turns out badly, the money is already committed. A deposit needs clear terms for what counts as done.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 8 · Completion

**Takeaway:** Believe threats that the other side would want to carry out. Make yours credible by changing what you’ll want to do later.

**Remember:**
- Use backward induction to test a threat.
- Commitment works by changing future incentives or options.
- Reputation in repeated games can change the analysis.

*Your path (computed): one line per scenario on how your first prediction went, plus how the transfer check went.*

**Reflection:** Which threat or promise have you heard recently that wouldn’t pass the backward-induction test?

**Up next:** Next: incentives inside organisations, where one side can’t even see what the other does.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

