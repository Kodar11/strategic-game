# Lesson 19 · Coalitions and Power

**Module 6: Collective Power, Conflict, and Transfer** · **Concept:** The core · **~8 min** · id `coalitions`

> A deal everyone accepted can still fall apart.

← [Lesson 18: Signals, Imitation and Market Quality](18-market-quality.md) · [Index](../README.md) · [Lesson 20: The Politics of Voting](20-voting.md) →

**My rating:** ☐1 ☐2 ☐3 ☐4 ☐5   **Overall feeling:**

> 

---

*Built on the shared lesson runner: Intro → Scenario A → The idea (lab) → Scenario B → Scenario C → Check your reasoning → Completion.*

### Screen 1 · Intro — "Who teams up with whom?"
*Button: **Start***

**Kicker:** Lesson 19 **Title:** Who teams up with whom?
**Body:** Groups create value together — and then have to divide it. Any subgroup that can do better on its own may walk away.

> **Nina:** We all agreed on the split. Done!
>
> **Meera:** Agreed today. Is there a pair who could do better without the rest?

**Panel — The strategic question:** Which allocations can survive the threat of groups breaking away?

**In this lesson you will:**
- Use coalition values (a characteristic function).
- Test allocations against blocking coalitions.
- Recognise when the core is empty.

*Three games: learn the mechanism, change an assumption, then use it somewhere new.*

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 2 · Scenario A (Learn the mechanism) — "Forming a government"
*Purpose (internal): Groups that win together must divide the prize — and every partner has alternatives.*

**Setup:** Your party A won 40 of 100 seats; B has 35 and C has 25. A government needs 51 seats and controls 12 ministries. You’ve been asked to form it.

**The rules:**
- Any two parties together have a majority; A alone does not.
- You propose a coalition and how many ministries you keep; partners split the rest equally.
- Each invited party accepts if it gets at least 6: its share if it formed a government with the other party instead.
- If your deal is rejected, B and C govern together and you get nothing.

**Predict first:** Should you invite both B and C?
- ✅ **No — one partner is enough, and every partner must be paid** — With one partner you keep 6. With two, each demands 6 and you keep 0. An unneeded partner dilutes your share.
- ❌ **Yes — a bigger majority is more secure** — In this game any majority wins the same 12. Extra partners don’t add value, but they do add claims on it.
- 🟡 **Only C — the smallest partner is cheapest** — Smaller partners are often cheaper in practice, but here both B and C have the same alternative (6), so both cost the same.
*Model answer (shown after play):* No: each partner needs 6, so a second partner costs you everything.

**What you decide in the game:**
1. Who do you invite into government? — options: **Party B (A + B = 75 seats)** / **Party C (A + C = 65 seats)** / **Both B and C (100 seats)** / **Nobody — govern alone (40 seats)**
2. How many of the 12 ministries do you keep? (Partners split the rest equally.) — slider 0–12 (step 1, starts at 8)

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *Your partner(s) walked away and formed a B–C government.*
- Stats: Your ministries: 0 · Each partner: 6
- Each party accepts if it gets at least 6 — what it would get by splitting the government with the other party instead.
- Best deals: with one partner, keep 6 (they get 6). With both, each needs 6 — leaving you nothing.

**The reasoning (shown after play):**
- A coalition creates value only if it wins. Beyond that, each extra member is another claim on the same prize — which is why minimal winning coalitions are common.
- What each partner can demand depends on its alternatives: every party here could form a majority with someone else. Bargaining power comes from being needed, not from size alone.

**Takeaway:** Build the smallest coalition that can win, and expect each partner to demand what they could get elsewhere.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** Parties A (you), B and C.
- **Actions:** You: a coalition and a split. Partners: accept or reject.
- **Timing:** Proposal, then simultaneous acceptance.
- **Information:** Complete information about seats and values.
- **Payoffs:** Ministries received.
- **Simulated players (revealed after play):** Each party accepts iff its share ≥ 6 (an equal split in its best alternative coalition — a stated assumption).
- **Solution concept (revealed after play):** A minimal winning coalition (A+B or A+C) lets you keep 6; inviting both leaves you 0.
- **Source:** adapted — Weighted majority game; the size principle follows Riker (1962). Outside options are a stated simplification.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 3 · The idea — "Blocking coalitions and the core"
*Must try the lab to continue.*

> **Sen:** A coalition blocks a deal if it could earn more on its own than the deal gives its members. Deals no coalition can block form the core.

**Interactive lab (param):** Split the 90 between A, B and C (C gets what’s left). Find a split no group can block.

- Slider **A’s share**: 0–90, starts at 30
- Slider **B’s share**: 0–90, starts at 30
*(The result readout under the sliders is computed live in the app.)*

**Panel (insight) — Stable means unblockable:** “Stable” here has a precise meaning: no group has a better option. It is not the same as everyone saying yes.

**Panel (info) — Not bargaining between two:** Lesson 11 was about splitting between two sides. Here the threat comes from any subgroup — so a deal must satisfy every pair at once.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 4 · Scenario B (Change an assumption) — "Dividing the joint project"
*Purpose (internal): Now every pair can create a different amount: check whether a split gives any group a reason to leave.*

**Setup:** Three consultancies — A, B and C — can deliver a project together for 90. Any two could do a smaller version alone: A+B 60, A+C 50, B+C 40. Nobody can do it alone. You propose how to split the 90.

**The rules:**
- Split 90 among A, B and C (steps of 5).
- A group blocks the deal if it could earn more on its own than the deal gives its members.
- A split no group can block is in the core.

*What each group can earn on its own*

| Group | A+B | A+C | B+C | All three |
|---|---|---|---|---|
| Value | 60 | 50 | 40 | 90 |

**Predict first:** Is the split A 20, B 35, C 35 stable?
- ✅ **No — A and B could do better on their own** — A + B get 55 under this split but could earn 60 as a pair. They can split 60 so both gain: the deal is blocked.
- ❌ **Yes — everyone gets something** — Getting something isn’t enough. A group blocks if it can earn more on its own than the deal gives it.
- ❌ **Yes — it’s close to equal** — Stability isn’t about equality: it’s about whether any group has a better option.
*Model answer (shown after play):* No: A and B get 55 together but could earn 60 on their own.

**What you decide in the game:**
1. Propose how to split the 90 — split 90 between A, B, C

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *Stable: no group can do better on its own. This split is in the core.*
- Stats: A: 30 · B: 30 · C: 30
- A+B: get 60, could earn 60 alone.
- A+C: get 60, could earn 50 alone.
- B+C: get 60, could earn 40 alone.
- For comparison, the Shapley value (average contribution) is 35 / 30 / 25, which is in the core.

**The reasoning (shown after play):**
- An allocation is stable — in the core — when no group can earn more by breaking away. Each pair’s value sets a floor on what that pair must get together.
- This is different from bargaining over a split between two people (Lesson 11): here the question is whether any sub-group has a better deal available.

**Takeaway:** Test a deal against every group that could walk away together, not just each individual.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** A, B and C.
- **Actions:** An allocation of 90.
- **Timing:** One proposal, checked against every coalition.
- **Information:** Complete information.
- **Payoffs:** Characteristic function v(A)=v(B)=v(C)=0, v(AB)=60, v(AC)=50, v(BC)=40, v(ABC)=90.
- **Solution concept (revealed after play):** Core: x_A + x_B ≥ 60, x_A + x_C ≥ 50, x_B + x_C ≥ 40, total 90. Non-empty; e.g. the Shapley value (35, 30, 25) is in it.
- **Source:** original — Characteristic function designed for this app.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 5 · Scenario C (Transfer the reasoning) — "The deal everyone accepted"
*Purpose (internal): Transfer: a prize any two can claim — and a deal that looked settled.*

**Setup:** Three flatmates entered a contest: any two of them can claim the 12-point prize together by majority vote; the third gets nothing. Ana and Ben already agreed to split it 6–6 and leave you out. They both said yes.

**The rules:**
- Any two of the three can claim the 12 points.
- Current deal: Ana 6, Ben 6, you 0.
- Ana or Ben switches to your deal only if it gives them strictly more than 6.

**Predict first:** Is there any split of the 12 that no pair could improve on?
- ✅ **No — some pair can always do better** — Each pair must get at least 12 together, so the three pairs need 36 in total — but counting each person twice, there’s only 24. Some pair is always short.
- ❌ **Yes — 4 each** — At 4–4–4, any two get 8 together but could claim 12 alone. They’d break away.
- ❌ **Yes — the 6–6 deal, since both accepted** — Acceptance today doesn’t make it stable: you can offer one of them 7 and both of you gain.
*Model answer (shown after play):* No — the core is empty.

**What you decide in the game:**
1. Who do you approach with a counter-offer? — options: **Ana (currently gets 6)** / **Ben (currently gets 6)**
2. How much of the 12 do you offer Ana? You keep the rest. — slider 0–12 (step 1, starts at 6)

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *Ana sticks with the old deal.*
- Stats: You: 0 · Ana: 6
- Ana switches only for more than 6 (strictly better). You gain from any deal that leaves you something — so offers from 7 to 11 block the old deal.
- And your new deal can be blocked in turn: whoever is now left out can offer one of you more. Every split of the 12 leaves some pair able to do better: the core is empty.

**The reasoning (shown after play):**
- A blocking coalition is a group that could do better on its own than under the current deal. In a majority game, every split can be blocked by the two players who get the least between them.
- So “stable” has a precise meaning: no group has a profitable way to deviate. A deal that everyone agreed to can still be unstable.

**Takeaway:** Don’t mistake agreement for stability. Ask whether anyone left out can offer a better deal to someone inside.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You, Ana and Ben.
- **Actions:** You: choose a partner and offer a split.
- **Timing:** One counter-offer.
- **Information:** Complete information.
- **Payoffs:** Characteristic function: any pair or all three can claim 12; individuals 0.
- **Simulated players (revealed after play):** Your chosen partner accepts iff your offer > 6.
- **Solution concept (revealed after play):** The core is empty: every split leaves some pair able to do better. “Accepted” is not the same as “stable”.
- **Source:** canonical — Three-player majority game, a standard example of an empty core.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 6 · Somewhere new — "Check your reasoning"
*Body: A different situation. No hints about which idea applies.*

**Question:** Three small airlines share a booking system. Any two could build their own for less than they pay now. Is the current cost-sharing arrangement safe?
- ✅ **No — a pair that pays more than its own system would cost has a reason to leave** — That pair is a blocking coalition. A stable arrangement must charge every pair no more than going alone.
- ❌ **Yes — they all signed the contract** — Signing shows agreement, not stability. When the contract ends, a pair can leave.
- ❌ **Yes, if the costs are split equally** — Equal shares can still leave some pair paying more than its own system would cost.

**Where the comparison holds:** Pairs with a better alternative block the deal, like A and B in the project split.
**Where it differs:** Real groups have switching costs and contracts that slow breakaways down.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 7 · Completion

**Takeaway:** Test a deal against every group that could leave together. If some group can always do better, no deal is stable.

**Remember:**
- The characteristic function says what each group can secure.
- A blocking coalition gets more on its own.
- The core can be empty, as in majority games.

*Your path (computed): one line per scenario on how your first prediction went, plus how the transfer check went.*

**Reflection:** Think of a group project or partnership: could some subset have done better on its own?

**Up next:** Next: when groups decide by voting — and the rules decide the winner.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

