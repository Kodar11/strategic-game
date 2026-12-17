# Lesson 10 · Incentives and Hidden Actions

**Module 3: Timing, Commitment, and Incentives** · **Concept:** Incentive design · **~10 min** · id `incentive-shift`

> Change the rules, and the best move changes with them — even when effort is hidden.

← [Lesson 9: Threats and Credibility](09-credibility.md) · [Index](../README.md) · [Lesson 11: Bargaining and Fairness](11-bargaining.md) →

**My rating:** ☐1 ☐2 ☐3 ☐4 ☐5   **Overall feeling:**

> 

---

*A hand-built lesson (its own screens, then the three paired scenarios). Lines that depend on your choices are shown with their variants.*

### Screen 1 · Intro — "Change the rules, change the game"
*Button: **Look at the market***

**Kicker:** Lesson 10
**Body:** QuickEats and FoodKart are back in the same market. This time you'll also get to rewrite its rules.

> **Arjun:** I advise the city's delivery council. Before anyone writes a rule, I want to see what it actually does to each company's choices.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 2 · Rules — "Today's rules: none"

**Body:** Same payoffs as Lesson 1. No penalties, no rewards.
Payoff table (QuickEats vs FoodKart) with best replies shown: maintain/maintain 8, 8 · maintain/cut 3, 10 · cut/maintain 10, 3 · cut/cut 5, 5.

> **Meera:** Cutting is each company's best reply in every case — by exactly 2 points. Keep that number in mind.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 3 · A proposal — "Will a reward end the price war?"
*Button: **Lock prediction***

> **Arjun:** One councillor wants to pay each company 1.5 points a week for keeping its prices. It sounds generous. Will it work?

**Prediction:** With a reward of 1.5 for maintaining, what will the companies do?
- Both companies will keep their prices ❌ — A reward sounds persuasive, but it only works if it outweighs what cutting gains — here it falls short.
- Both will still cut ✅ — You compared the reward with the gain from cutting, rather than with how generous it sounds.
- One will keep prices, the other will cut ❌ — Both companies face the same table, so whatever is best for one is best for the other.
- The table can't tell us 🟡 — The table can tell us here: there is no tie, so each company has a single best reply.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 4 · The verdict — "The reward changed the numbers, not the choice"

Payoff table with the reward applied. *Dots mark payoffs the reward changed: only cells where a company maintains.*
Your prediction vs what happened (feedback above).

**Panel — Close, but not enough:** The reward narrows cutting's edge from 2 to 0.5 points, but doesn't close it. Cutting still pays more whatever the other company does, so both still cut and earn 5 each. Since nobody maintains, the council pays out 0. A rule can cost nothing and change nothing.

**Card — What a rule can and can't change:** The reward changed the payoffs — what maintaining earns. It didn't change the companies' preferences (each still wants the most profit) or their information (neither sees the other's choice). The levers in this lesson work through payoffs alone.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 5 · Your turn — "You're now the rule designer"
*Button: **Open the policy sandbox***

**Body:** You can't choose prices for the companies. You can only change what each choice costs or earns.
- **Penalty for cutting (p)** — Subtracted from every company that cuts.
- **Reward for maintaining (r)** — Paid to every company that maintains.

> **Sen:** Your goal: find rules under which rational companies maintain prices. Then ask whether those rules are worth it.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 6 · Policy sandbox — "Set the rules"
*Must find rules where maintaining wins.*

**Body:** Combine the two levers. Watch which payoffs move, and when the best replies flip.
Two sliders (p and r, 0–5 in steps of 0.5) + live payoff table + panel:
- "Cutting is still dominant — Advantage of cutting = 2 − p − r = … Both still cut and earn … each."
- "Exactly balanced — … Each company is indifferent against either rival choice; the model cannot predict which way they go."
- "Maintaining is now dominant — … Both companies maintain and earn … each."

Stats: Penalties you collect · Rewards you pay (at the predicted outcome). **Reset rules** button.
When it flips: > **Sen:** That's the line. Once the penalty and the reward together outweigh the two-point gain from cutting, maintaining wins.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 7 · Stress test — "What if cuts aren't always caught?"

**Body:** Discounts can hide in coupons and bundles. Suppose only some price cuts are detected, and companies weigh a fine by their chance of paying it.

> **Arjun:** Every inspector costs the council money. I need to know how much checking your rule really needs.

"Your rules: penalty p = …, reward r = …"

**Prediction:** If only half of all price cuts are caught, will your rule still keep both companies from cutting?
- Yes — companies will still keep prices · No — the price war comes back · Can't tell — it could go either way
- Feedback is computed from your own rule, e.g. "With half of cuts caught, your penalty of 3 works like 1.5. Cutting's edge becomes 2 − 1.5 − 0 = 0.5. Above zero, so cutting pays again." Wrong answers add "Close: the rule stops working, but nothing pushes the companies to cut either…" or "In general it depends on how much of your rule is penalty versus reward — rewards don't need anyone to be caught…"

Then a slider **Share of price cuts detected**, a table, and a panel: "At 50% detected: your rule holds / exactly balanced / the price war returns — Expected penalty = 50% × 3 = 1.5. Advantage of cutting = 2 − 1.5 − 0 = 0.5." (+ "The reward is paid whether or not anyone is caught.")
**Before vs after, at this detection rate:** Both companies · Profit each · Council's net (expected).

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 8 · Compare levers — "Same behaviour, different bill"

**Body:** Both of these rules make maintaining dominant. Look at what they cost the designer.
- **Penalty p = 3** — profit 8 each · Collects 0 · *Nobody cuts, so the fine is never paid — if the threat is credible.*
- **Reward r = 3** — profit 11 each · Pays out 6 · *Works only while someone keeps paying, every week.*

> **Meera:** The behaviour flips at the same line — p + r > 2 — but who bears the cost is completely different.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 9 · Trade-offs — "What the table doesn't count"
*Must open at least one perspective.*

**Body:** Tap each perspective. None of these are in the numbers above — which is exactly why they matter.
- **Customers pay more** — The price war was good for Kavya. A rule that ends it raises what customers pay. "Better for the companies" can be worse for the people they serve.
- **Someone has to enforce it** — Detecting "price cuts" means defining them and watching for disguised discounts, coupons and bundles. Enforcement costs money, and loopholes change the game again.
- **Competition moves elsewhere** — If price is off the table, Rohan may compete on speed, quality or marketing instead — not modelled here, but likely in reality. New rivals may also enter.

**Panel — Changing incentives changes behaviour — not necessarily for the better:** A rule can hit its target and still leave people worse off overall. Good design weighs who gains, who pays, and how people will adapt.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 10 · Transfer — "The knowledge-sharing problem"

**Kicker:** New situation
**Body:** In a sales team, bonuses go to whoever ranks highest individually. Sharing leads helps the team, but helps your colleagues outrank you. Most people hoard.

**Question:** As the manager, which change is most likely to shift behaviour?
- ✅ **Add a team bonus paid when the whole team hits its target** — This changes the payoffs: sharing now earns you something directly. Like the reward lever, it has a cost — and it can invite free-riding, so it needs designing with care.
- 🟡 **Scrap the individual ranking bonus altogether** — That removes the reason to hoard — but also the reward for effort. People may stop hoarding and stop pushing, too. Taking away an incentive changes more than the one behaviour you were aiming at.
- ❌ **Remind everyone that collaboration matters** — Encouragement doesn't change the table. If hoarding still wins the individual ranking, the incentive to hoard is unchanged.
- ❌ **Make the top-performer prize even bigger** — That raises the reward for beating colleagues, making hoarding even more attractive.

**Where the comparison holds:** Like the council, the manager can't choose for people. They can only change what each choice earns — and the change has to outweigh what hoarding gains.
**Where it differs:** A team has many players, effort is hard to observe, and colleagues care about each other. A team bonus can invite free-riding — a cost the two-company pricing table never had.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 11 · Scenario A (Learn the mechanism) — "The commission plan"
*Purpose (internal): From rules between rivals to a contract with someone whose effort you can’t see.*

**Setup:** You hire a salesperson. You can see their sales, but not how hard they worked. Hard work makes a big sale more likely, but even a lazy month can get lucky. You pay a base of 10 plus a commission on revenue.

**The rules:**
- Hard work (costs them 8): a big sale (100) with chance 80%, otherwise a small one (20).
- Low effort (costs 0): a big sale with chance 40%.
- You choose the commission rate; they choose effort to maximise pay minus effort cost (indifferent → hard work).

**Predict first:** What is the lowest commission that makes hard work pay for the salesperson?
- ✅ **25%** — Hard work raises expected revenue from 52 to 84 (+32). At 25% the agent gains 8 — exactly the effort cost.
- ❌ **10%** — At 10% the agent gains only 3.2 from working hard, less than its cost of 8.
- 🟡 **50%** — That works, but you give away far more than needed: 25% already makes hard work worth it.
- ❌ **None — the base salary is enough** — The base is paid whatever happens, so it rewards nothing about effort.
*Model answer (shown after play):* 25%: hard work adds 32 in expected revenue, and 25% of 32 = 8, its cost.

**What you decide in the game:**
1. Commission rate on revenue — slider 0–50 % (step 5, starts at 10)

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *They took it easy, and made a small sale (20).*
- Stats: Your expected profit: 36.8 · This month: 8 · Their pay: 12
- At 10%, hard work adds 3.2 to their expected pay against a cost of 8 — so it doesn’t pay.
- You only saw the sale, not the effort. A big sale can follow low effort (40%) and a small one hard work (20%), so the commission pays partly for luck.
- Expected profit: 0% → 42, 20% → 31.6, 25% → 53, 50% → 32.

**The reasoning (shown after play):**
- Because effort is hidden, you can’t pay for it directly. You pay for something you can see — revenue — that is linked to effort. The commission must make the extra expected pay from effort cover its cost: rate × 32 ≥ 8.
- This is moral hazard: a hidden action. It differs from hidden types (Lessons 15–18), where the problem is what someone is, not what they do.
- Real case: a study of about 100,000 Chicago home sales found that estate agents sold their own homes for about 3.7% more, after about 9.5 more days on the market. On a client’s home, an agent keeps only a small share of any extra price, so waiting for it doesn’t pay them.

**Takeaway:** When you can’t see effort, reward an observable outcome tied to it — just enough to make effort pay, and no more.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You (principal) and the salesperson (agent).
- **Actions:** You: commission rate 0–50%. Agent: high or low effort (hidden).
- **Timing:** You offer the contract; the agent chooses effort; a sale is drawn.
- **Information:** Hidden action: effort is not observed, only revenue.
- **Payoffs:** Agent: 10 + rate × revenue − effort cost. You: revenue − pay.
- **Simulated players (revealed after play):** The agent chooses effort to maximise expected pay minus cost; ties → high effort.
- **Chance:** Big sale with probability 0.8 (high effort) or 0.4 (low).
- **Solution concept (revealed after play):** High effort needs rate × 32 ≥ 8, i.e. at least 25%. Your expected profit is highest at exactly 25% (53).
- **Source:** adapted — A textbook moral-hazard (principal–agent) model with two effort levels; numbers are this app’s.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 12 · Scenario B (Change an assumption) — "Checking the batches"
*Purpose (internal): Instead of paying for results, you watch — but watching costs money and misses things.*

**Setup:** A subcontractor makes batches for you. Working carefully costs them 3 per batch. You can inspect some batches; each inspection costs you 2 and catches careless work 75% of the time. A caught careless batch loses the subcontractor its 10 bonus. A careless batch that ships costs you 8.

**The rules:**
- You choose the share of batches inspected.
- The subcontractor is careful if 10 × 75% × inspection rate ≥ 3 (indifferent → careful).
- Your cost per batch = 2 × inspection rate + 8 if they’re careless.

**Predict first:** What is the minimum inspection rate that makes careful work pay?
- ✅ **40%** — Careless work is caught only 75% of the time when inspected, so the expected loss is 10 × 0.75 × rate. It reaches 3 at 40%.
- ❌ **30%** — 30% would be enough if every inspection caught carelessness (10 × 0.3 = 3). Detection is only 75%, so you need more.
- 🟡 **100%** — Inspecting everything works but costs 2 per batch. 40% achieves the same behaviour for 0.8.
*Model answer (shown after play):* 40%: 10 × 0.75 × 0.4 = 3.

**What you decide in the game:**
1. Share of batches you inspect — slider 0–100 % (step 10, starts at 20)

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *Careless work slipped through.*
- Stats: Your expected cost / batch: 8.4 · At 40%: 0.8
- Expected bonus lost from carelessness at 20%: 1.5 vs a care cost of 3.
- Below 40%, inspections cost money without changing behaviour.

**The reasoning (shown after play):**
- Monitoring replaces a reward with a risk of losing one. Because detection is imperfect, the inspection rate must be higher than if every inspection caught the problem: 3 ÷ (10 × 0.75) = 40%.
- Below the threshold, inspections are pure cost; above it, extra inspections are wasted. The design question is the cheapest combination of rate, detection and penalty that makes the desired action pay.

**Takeaway:** Monitoring works through expected penalties: rate × detection × penalty must beat the gain from cutting corners.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You (principal) and the subcontractor (agent).
- **Actions:** You: inspection rate 0–100%. Agent: careful or careless (hidden).
- **Timing:** You announce the inspection rate; the agent chooses care.
- **Information:** Hidden action, imperfectly observed: inspections detect carelessness with probability 0.75.
- **Payoffs:** Agent: bonus 10 unless caught − care cost. You: −(inspection cost + defect loss).
- **Simulated players (revealed after play):** The agent is careful iff the expected bonus lost from carelessness covers the cost of care.
- **Solution concept (revealed after play):** Care requires 7.5 × rate ≥ 3, i.e. rate ≥ 40%. The cheapest rate that achieves it is 40% (cost 0.8).
- **Source:** original — Designed for this app; it extends the imperfect-detection rule from this lesson to a principal–agent setting.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 13 · Scenario C (Transfer the reasoning) — "The call-centre bonus"
*Purpose (internal): A different workplace: what you measure can become what people do instead of the goal.*

**Setup:** You manage a support agent. The goal is problems actually solved. You can only pay for something measurable. The agent picks a working style to maximise bonus minus effort.

**The rules:**
- Thorough: 8 calls/hour, 90% solved, 7.5 min each, effort 2.
- Quick but careful: 15 calls/hour, 60% solved, 4 min each, effort 2.
- Rush and close: 30 calls/hour, 20% solved, 2 min each, effort 1.
- The agent picks the style with the highest pay − effort.


| Style | Calls/h | Solved | Min/call | Effort |
|---|---|---|---|---|
| Thorough | 8 | 90% | 7.5 | 2 |
| Quick but careful | 15 | 60% | 4 | 2 |
| Rush and close | 30 | 20% | 2 | 1 |

**Predict first:** Under “$1 per call closed”, which style will the agent choose?
- ✅ **Rush and close** — Pay minus effort: rush 29, quick 13, thorough 6. The bonus pays for closing calls, so the agent closes as many as possible.
- ❌ **Quick but careful** — That’s the style that solves the most problems — but the bonus doesn’t pay for solving.
- ❌ **Thorough** — Thorough work earns the least under a per-call bonus: 8 − 2 = 6.
*Model answer (shown after play):* Rush and close: 30 − 1 = 29 beats 13 and 6.

**What you decide in the game:**
1. Which bonus scheme do you introduce? — options: **$1 per call closed** / **$1 per call under 3 minutes** / **$2 per problem solved (checked a week later)**

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *The agent switched to “Rush and close”.*
- Stats: Problems solved / hour: 6 · Calls / hour: 30 · Bonus / hour: $30
- Thorough: 6 · Quick but careful: 13 · Rush and close: 29 (pay − effort)
- The metric rose while the goal — problems solved — fell to 6 per hour.

**The reasoning (shown after play):**
- A measure becomes a target, and the agent optimises the target. Paying per call (or per quick call) rewards closing, not solving, so the agent rushes.
- Measuring the goal itself is slower and costlier (checking a week later), but it lines up the agent’s incentive with what you actually want.
- Real case: hospitals that pay doctors on patient-satisfaction scores have found them under pressure to please patients rather than treat them well. The measured target pulled away from the real goal.

**Takeaway:** Before rewarding a metric, ask how someone could raise it without delivering what you want — they probably will.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You (manager) and the agent.
- **Actions:** You: one of three bonus schemes. Agent: one of three working styles.
- **Timing:** You choose the scheme; the agent chooses a style.
- **Information:** Style isn’t observed directly; only the metric in the scheme is.
- **Payoffs:** Agent: bonus − effort. You care about problems solved per hour.
- **Simulated players (revealed after play):** The agent maximises bonus − effort.
- **Solution concept (revealed after play):** Per call or per quick call → rush (6 solved/hour). Per solved problem → quick but careful (9 solved/hour).
- **Source:** original — Designed for this app. The idea is often summarised as Goodhart’s law; the multitask logic follows Holmström & Milgrom (1991).

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---



### Final screen · Completion

**Takeaway:** To change what people choose, change what their choices cost and earn — then check what else changes.

**Remember:**
- Find the gap that makes the unwanted choice attractive, and how big it is.
- Penalties and rewards can flip the same choice at very different costs.
- Every rule has side effects outside the model. Look for them before you celebrate.

**Your path, e.g.:** "You predicted that a 1.5 reward would not end the price war — and it didn't." · "Your final rules: penalty 3, reward 0." · "Your rule relies on a penalty: free while it works, but only if cuts are actually caught." · "Imperfect enforcement affected your rule differently from what you predicted."

**Reflection:** Prediction challenge: a city starts charging for every bag of household rubbish. What do you expect most people to do — and what unwanted behaviour might the charge also create?

**Up next:** Next module: bargaining — what decides who gets what when two sides must agree.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---


### Concept review card
**Changing incentives** — A rule changes behaviour only if it changes which choice pays more — the penalty or reward has to outweigh the gain. And people respond to what is actually rewarded, which is not always what was intended.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Practice challenges (offered after the lesson: "Ready to try this idea somewhere new?")

#### The Bonus Scheme · level 1
*Concept: People respond to what is rewarded, not what was meant*

A support team starts paying a bonus for every ticket an agent closes. Within weeks, more tickets are closed — and more customers write back that the same problem has returned.

**What is the most likely explanation?**
- ✅ **Agents close tickets quickly, even when the problem isn’t fully solved** — The bonus pays for closing, not for solving. Closing fast earns more, so some tickets get closed before the problem is really fixed — exactly the pattern in the complaints.
- ❌ **The agents have become lazier** — They are working harder at what the bonus rewards. The change in behaviour follows the new incentive, not a change in character.
- 🟡 **Customers have become more demanding** — Possible, but the timing points to the bonus: closed tickets and repeat problems rose together right after it started. Check the incentive before blaming the customers.

**Takeaway:** Check what a reward actually pays for. If it pays for a measure rather than the goal, expect people to chase the measure.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

#### The New Penalty · level 2
*Concept: A penalty works only if it outweighs the gain from the behaviour*

A library charges a 20-cent fine for returning a book late, and many people keep books a few days past the due date. Borrowers say returning on time would mean a special trip worth about $2 to them. The library raises the late fine to 50 cents.

**Will the higher fine get most books back on time?**
- ✅ **Mostly not — 50 cents is still less than the $2 trip it saves** — Keeping the book late saves a trip worth about $2, and the new fine is 50 cents. The penalty went up, but it still doesn’t outweigh the gain, so most people’s choice stays the same.
- ❌ **Yes — the fine has more than doubled** — Doubling sounds strong, but what matters is the comparison with the gain. At 50 cents against a $2 trip, returning late still pays.
- 🟡 **It depends on how much each borrower values the trip** — True for individuals: anyone who values the trip at under 50 cents will now return on time. But borrowers say it’s worth about $2, so for most the fine is still too small.

**Takeaway:** Don’t ask whether a penalty sounds bigger; ask whether it is bigger than what people gain by ignoring it.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

#### The Unintended Effect · level 3
*Concept: Rewards can be gamed in ways the designer didn’t intend*

To reduce its rat problem, a city pays $1 for every rat tail handed in. Catching wild rats is slow work; raising rats in a backyard is cheap. No one checks where the tails come from.

**What is likely to happen?**
- ✅ **Some people start raising rats to collect the reward** — The city pays for tails, not for fewer rats, and raising rats is cheaper than catching them. For some people breeding pays — so the reward can even increase the number of rats.
- ❌ **Rat numbers drop steadily, as intended** — That assumes people will only earn the reward the intended way. With unchecked tails and cheap breeding, the easiest way to earn it doesn’t reduce rats at all.
- 🟡 **Nothing changes — $1 is too little to matter** — For many people, maybe. But the reward only has to pay for someone who can raise rats for less than $1 each — and the scenario says that is cheap.

**Takeaway:** Before introducing a reward, ask how someone could earn it without delivering the goal — and close that path.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---
