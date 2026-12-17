### Screen 1 · Intro — "Two apps. One city."
*Button: **Enter the market***

**Kicker:** Lesson 1 **Title:** Two apps. One city.
**Body:** Food delivery here comes down to two companies. You run one of them.

Two cards:
- **QuickEats (you):** Your app. Fast, reliable, priced like FoodKart.
- **FoodKart (Rohan):** Rohan's app. Equally good. Equally hungry.

> **Sen:** Every Monday both companies set prices for the week. Neither sees the other's choice until the week begins.

{{NOTES}}

### Screen 2 · Stakes — "What's at stake"

**Body:** Each company wants the most profit for itself. In this model, that's its only goal.

> **Kavya:** Honestly? If one app is cheaper this week, I'm ordering from that one.
>
> **Rohan:** I'll do whatever earns FoodKart the most. Nothing personal.

**Panel — How the week is scored**
- Each company either maintains its prices or cuts them.
- Both choices are made at the same time, in secret.
- Profit is measured in points. Higher is better.

**Outcome list (you, FoodKart):**

| | FoodKart maintains | FoodKart cuts |
|---|---|---|
| **You maintain** | 8, 8 | 3, 10 |
| **You cut** | 10, 3 | 5, 5 |

{{NOTES}}

### Screen 3 · Predict — "What will Rohan do?"
*Button: **Lock prediction***

**Kicker:** Before you decide **Body:** He's choosing at the same moment, from the same table you just read.

**Prediction: Rohan will…** He maintains / He cuts

**Your reasoning — which is closest to why?**
- Undercutting could win him my customers
- Both keeping prices up is better for both of us
- He'll do whatever he expects me to do
- One choice pays him more whatever I do

Then: confidence scale.

{{NOTES}}

### Screen 4 · Decide — "Set this week's price"
*Button: **Lock decision** → **See the result***

**Kicker:** Your decision **Body:** Now choose for QuickEats. Rohan can't see your choice, and you won't see his until Monday.
Shows "Your prediction: he maintains / he cuts."

- **Maintain prices** — Keep your full margin per order.
- **Cut prices** — Earn less per order, but undercut a rival who keeps prices.

> **Aarav:** What would I do if I knew Rohan's choice? Does it change if he picks the other one?

After locking: *Decision locked — You can replay the lesson to try the other option.*

{{NOTES}}

### Screen 5 · Reveal — "Monday morning"

Title animates "Revealing both choices…" → **The prices are out**. (Rohan always cuts in this model.)

Rohan's line depends on the result:
- You maintained, he cut: **Rohan:** Thanks for keeping your prices up.
- Both cut: **Rohan:** So we both cut. That stings.

Aarav's line:
- You maintained: **Aarav:** He undercut me. Could I have seen that coming?
- You cut: **Aarav:** We both did the "smart" thing. So why does it feel like we lost?

**Prediction check:**
- Right ("You read him right"): You expected Rohan to cut, and he did. Next you'll test whether that was luck or something in the numbers.
- Wrong ("Not what happened"): You expected Rohan to maintain. He chose to cut. Next you'll see what in the numbers pushed him there.

**Card — How FoodKart chose:** In this model Rohan follows one fixed rule: pick whichever price earns FoodKart more. He couldn't see your choice, so it played no part — he would have done the same whatever you picked.

{{NOTES}}

### Screen 6 · What if? — "Was it this week, or the table?"
*Must try both of FoodKart's choices to continue.*

> **Meera** explains your week:
> - Both cut: "You both cut. Neither gained customers from the other, but every order earned less. You each made 5 — instead of the 8 you'd each have made by both maintaining."
> - You maintained, he cut: "Rohan undercut you. Price-sensitive customers like Kavya moved to FoodKart, so you made 3 while FoodKart made 10."

**Prompt:** Is there any FoodKart choice where maintaining pays you more than cutting? Set FoodKart both ways and compare.
(Two toggles: QuickEats maintain/cut, FoodKart maintain/cut; live line: "If FoodKart maintains: maintaining earns you 8, cutting earns 10. Best reply: cut.")

**Panel — No — cutting pays more either way:** If FoodKart maintains, cutting earns 10 instead of 8. If it cuts, 5 instead of 3. Same 2-point edge both times — and Rohan's numbers mirror yours.

{{NOTES}}

### Screen 7 · The payoff table — "Every outcome on one screen"
*Must tap **Show best replies** to continue.*

**Body:** Each cell is one possible week. Your profit first, FoodKart's second. Tap a cell to read it.

**Panel — Cutting is a dominant strategy:** Your cutting payoff is ringed in both columns, and FoodKart's in both rows. When one choice is best no matter what the other side does, it is called a dominant strategy.

**Feedback on your earlier reason:**
- ✅ "One choice pays him more whatever I do": That's the dominant-strategy idea before it had a name: cutting pays FoodKart 10 instead of 8 if you maintain, and 5 instead of 3 if you cut.
- 🟡 "Undercutting could win him my customers": Half the story. Undercutting pays him if you maintain (10 instead of 8). The other half: cutting also protects him if you cut (5 instead of 3). So he cuts either way.
- ❌ "Both keeping prices up is better for both of us": True for the pair — 8 + 8 beats 5 + 5. But Rohan only counts FoodKart's profit, and from his seat cutting pays more whatever you do. That gap between "best for us" and "best for me" is the trap.
- ❌ "He'll do whatever he expects me to do": He can't see your choice — and he doesn't need to. His best reply is the same whatever you do, so there is nothing to mirror.

{{NOTES}}

### Screen 8 · The trap — "Rational, and worse for both"

Two cards: **Both maintain 8 + 8** — Better for both, but each is tempted to cut. **Both cut (what rational play predicts) 5 + 5** — Each loses 3 points.

> **Sen:** Each company made the sensible choice for itself, and together they landed somewhere worse. This shape of game is called the Prisoner's Dilemma.
>
> **Rohan:** Let's stop this. Next week, we both keep prices. Deal?

**Question:** Suppose you believe him. Next Monday, what do you do? — **Keep the deal** / **Cut anyway**
- ✅ Cut anyway ("That is what the table rewards"): That's what the table rewards: if Rohan keeps his word, cutting earns you 10 instead of 8. He faces exactly the same temptation — which is why the promise is fragile.
- 🔵 Keep the deal (depends): Keeping your word earns 8 — if he keeps his. But breaking it would earn you 10, and Rohan sees the same numbers. Trust, reputation or facing each other every week can hold a deal together; this one-week table on its own can't.

{{NOTES}}

### Screen 9 · Experiment — "Make price cuts costly"
*Must predict, then find a penalty that flips the choice.*

**Body:** Suppose a delivery council fines each company that cuts by a penalty p. Nothing else about the table changes.

**Prediction:** What is the smallest penalty that makes maintaining the better choice for QuickEats, whatever FoodKart does?
- ✅ Anything more than 2 — Right on the line: the penalty has to outweigh the 2-point gain from cutting, not just equal it.
- 🔵 Exactly 2 — Close. At exactly 2 the penalty cancels the gain, so the two choices tie — the model no longer says which way a company goes. Anything above 2 tips it.
- ❌ Any penalty, even 1, will do it — A penalty of 1 shrinks the gain from cutting to 1, but cutting still pays more against either rival choice.
- 🟡 It has to be big — around 5 — A penalty of 5 works, but it is more than needed: in this model anything above 2 already flips the choice.

Then: slider **Penalty for cutting (p)** 0–5 with a live payoff table ("Changed payoffs are marked with a dot. Only companies that cut are affected.") and a live panel:
- p < 2: "At p = 1.0, cutting still wins — Cutting still earns 1 more than maintaining, whichever choice FoodKart makes…"
- p = 2: "At p = 2.0, the choices tie — The penalty exactly cancels the 2-point gain…so this model can't say which way a company goes."
- p > 2: "At p = 2.5, maintaining wins — Maintaining now earns 0.5 more… Predicted outcome: both maintain, 8 each."

**Card — The threshold, in this model:** Below p = 2, cutting is strictly better. At exactly 2, maintaining and cutting tie against either rival choice. Above 2, maintaining is strictly better.
*What changed: only the payoffs for cutting. What stayed the same: the companies' goal and what they know. The line sits at 2 because cutting gained exactly 2 to begin with — a real fine would also need to be detected, enforced and believed.*

{{NOTES}}

### Screen 10 · Caveat — "Is a penalty a good idea?"

**Body:** The model says what the penalty does to the companies' incentives. Whether that's desirable is a different question.

> **Kavya:** Wait — the price war was good for me. If cutting is penalised, I pay more.
>
> **Arjun:** And someone has to detect cuts and enforce the penalty. That costs something too.

**Panel — Read the model carefully:** "Better for both companies" is not "better for everyone." This table only counts company profit. Customers, enforcement and new competitors are outside it — so the penalty result tells you about these numbers, not that a fine guarantees cooperation in a real market.

{{NOTES}}

### Screen 11 · Transfer — "Two coffee shops"

**Kicker:** New situation
**Body:** Two coffee shops on the same street each decide this month, without talking, whether to spend heavily on ads. The ads mostly pull customers from the other shop rather than bringing in new ones.

**Question:** What do you expect the shops to do, and why?
- ✅ **Both advertise heavily** — Whatever the other shop does, heavy ads win you customers or protect the ones you have — so each shop spends. Together they pay for ads that mostly cancel out.
- ❌ **Both hold back, since the ads mostly cancel out** — Holding back is better for the pair, but each shop gains by quietly advertising while the other holds back. Without something that changes those incentives, the good outcome is fragile.
- 🟡 **It depends on whether they face each other month after month** — A fair point the one-month picture leaves out. Facing each other every month lets the shops reward restraint and punish ads. But within any single month, each still gains by advertising.
- ❌ **Whoever decides first sets the outcome** — They decide at the same time without seeing each other, so there is no first move to react to. Each has to reason about the other instead.

**Where the comparison holds:** The shape of the price war: each shop has a choice that is better for itself whatever the other does, and both making it leaves them worse off than mutual restraint.
**Where it differs:** Ads can also bring new customers into the market, and shops may weigh next month too. Both weaken the trap — the comparison only fits if ads mostly move customers from one shop to the other.

{{NOTES}}

<!-- SCENARIOS -->

### Final screen · Completion

**Takeaway:** When each side has a dominant strategy, individually rational choices can still leave everyone worse off.

**Remember:**
- Ask: is one choice best no matter what the other side does?
- Compare the predicted outcome with what both would prefer.
- Lasting cooperation usually needs changed incentives, not just promises.

**Your path (built from what you did), e.g.:** "You predicted Rohan would cut because 'one choice pays him more whatever I do'. He chose to cut." · "You chose to maintain and earned 3." · "Strength: you reasoned from his payoffs against both of your choices — the core move of this lesson." · "You predicted the penalty threshold before testing it."

**Reflection:** Think of a place where everyone would be better off holding back — but each person gains by not holding back. What would have to change in the payoffs to make holding back the better choice?

**Up next:** Here, one move was best whatever Rohan did. Next, learn to spot moves like that — and rule out the ones nobody should make — in any payoff table.

{{NOTES}}
