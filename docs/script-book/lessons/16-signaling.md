# Lesson 16 · Signals and Secrets

**Module 5: Information, Beliefs, and Strategic Choice** · **Concept:** Signaling & screening · **~8 min** · id `signaling`

> Why a costly signal can say what words cannot.

← [Lesson 15: Decisions Under Uncertainty](15-bayesian-uncertainty.md) · [Index](../README.md) · [Lesson 17: Winning the Auction](17-auctions.md) →

**My rating:** ☐1 ☐2 ☐3 ☐4 ☐5   **Overall feeling:**

> 

---

*Built on the shared lesson runner: Intro → Scenario A → The idea (lab) → Scenario B → Scenario C → Check your reasoning → Change the game → Completion.*

### Screen 1 · Intro — "Show, don’t tell"
*Button: **Start***

**Kicker:** Lesson 16 **Title:** Show, don’t tell
**Body:** Anyone can claim to be good. Some actions are only worth taking if you really are.

> **Kavya:** Every seller says their product is great.
>
> **Meera:** So look for what would be too costly for a bad seller to copy.

**Panel — The strategic question:** How can one side credibly reveal private information to the other?

**In this lesson you will:**
- Identify senders and receivers.
- Explain why a signal is credible only if it costs types differently.
- Distinguish signalling (the informed side moves) from screening (the uninformed side designs options).

*Three games: learn the mechanism, change an assumption, then use it somewhere new.*

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 2 · Scenario A (Learn the mechanism) — "The certificate"
*Purpose (internal): You know your own ability; the employer doesn’t. Can a costly course tell them?*

**Setup:** You’re a highly productive worker (worth 10 to an employer); others are less productive (worth 4). Employers can’t tell you apart, but they pay 10 to anyone with a certain certificate and 4 otherwise. The course costs you 2 in effort; it would cost a less productive worker 7. The course itself teaches nothing useful.

**The rules:**
- Wage 10 with the certificate, 4 without (the employer’s stated policy).
- The certificate costs you 2 (it would cost a low-productivity worker 7).
- Your payoff = wage − certificate cost.

**Predict first:** Would a low-productivity worker also get the certificate?
- ✅ **No — it costs them more than it’s worth** — For them the certificate turns a wage of 4 into 10 − 7 = 3. Not worth it. That’s exactly why the certificate is informative.
- ❌ **Yes — everyone wants the higher wage** — Everyone wants 10, but for a low-productivity worker the cost (7) eats more than the raise (6).
- ❌ **Only if the course teaches useful skills** — Here it teaches nothing. A signal works through cost differences, not skills.
*Model answer (shown after play):* No: 10 − 7 = 3 is less than the 4 they get without it.

**What you decide in the game:**
1. Do you get the certificate? — options: **Get the certificate (cost 2)** / **Skip it**

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *You’re hired at 10.*
- Stats: Your payoff: 8 · Low type: certify: 3 · Low type: skip: 4
- High types gain 4 by certifying; low types would gain -1 by copying — a loss. So the employer’s belief “certified means productive” is correct.

**The reasoning (shown after play):**
- A signal is credible when it is too costly for the wrong type to fake. Talk is cheap for everyone; a certificate that costs low types more than it gains them separates the two.
- Note the waste: the course costs high types 2 and teaches nothing. In this model, signalling helps employers sort workers but doesn’t make anyone more productive.

**Takeaway:** An action says something only if it would be too costly for someone who isn’t what it claims.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You (sender, high type) and an employer (receiver).
- **Actions:** You: get the certificate or not. Employer: wage offer.
- **Timing:** Signal, then wage.
- **Information:** Hidden type: the employer doesn’t see productivity, only the certificate.
- **Payoffs:** Worker: wage − cost. Employer pays expected productivity given beliefs.
- **Simulated players (revealed after play):** Employers believe certified workers are high types and pay 10; others 4.
- **Solution concept (revealed after play):** Separating equilibrium: high types certify (10 − 2 = 8 > 4), low types don’t (4 > 10 − 7 = 3). Beliefs are confirmed.
- **Source:** adapted — Spence (1973) job-market signalling, with two types and stated costs.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 3 · The idea — "Signalling and screening"
*Must try the lab to continue.*

> **Sen:** A signal separates types when it’s worth sending for one type and not for the other. Then the receiver can read it.

**Interactive lab (param):** Change what the certificate costs each type. When does it separate them?

- Slider **Cost for high-productivity workers**: 0–10, starts at 2
- Slider **Cost for low-productivity workers**: 0–12, starts at 7
*(The result readout under the sliders is computed live in the app.)*

**Panel (insight) — Separating vs pooling:** If only high types send the signal, it separates. If everyone sends it — or nobody does — it pools, and the receiver learns nothing.

**Panel (info) — Screening:** When the uninformed side moves first, it designs a menu (plans, contracts) so each type picks the option meant for it.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 4 · Scenario B (Change an assumption) — "Two markets, two certificates"
*Purpose (internal): Now you’re the receiver — and the cost of faking the signal changes what it means.*

**Setup:** You’re buying a used item. Good ones are worth 20 to you, bad ones 8; half of all items are good. Certified items cost $16. In market 1, any seller can get a certificate cheaply. In market 2, the certificate needs an inspection that bad items fail.

**The rules:**
- Decide whether to buy a certified item at $16 in each market.
- Market 1: every seller certifies, so certified items are good 50% of the time.
- Market 2: only good items are certified.

**Predict first:** In market 1, what is a certified item worth to you on average?
- ✅ **14** — Every seller certifies, so a certified item is good half the time: 0.5 × 20 + 0.5 × 8 = 14.
- ❌ **20 — it’s certified** — A certificate that every seller can get cheaply doesn’t separate good from bad.
- ❌ **16 — the price reflects quality** — The price is what you’re asked to pay, not evidence of quality.
*Model answer (shown after play):* 14 — the certificate carries no information there.

**What you decide in the game:**
1. Market 1: certificates are cheap for every seller. Buy a certified item for $16? — options: **Buy** / **Pass**
2. Market 2: certificates require an inspection bad items can’t pass. Buy a certified item for $16? — options: **Buy** / **Pass**

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *Market 1 item: bad. Market 2 item: good.*
- Stats: Market 1: -8 · Market 2: 4 · Expected, certified, market 1: -2
- Market 1: every seller certifies, so a certificate tells you nothing. A certified item is still good only 50% of the time: worth 14 on average, less than its price of 16.
- Market 2: only good items can be certified, so a certificate means “good”: worth 20 for a price of 16.

**The reasoning (shown after play):**
- When every type sends the same signal (pooling), the receiver learns nothing and acts on the prior. When only one type can send it (separating), the signal reveals the type.
- What makes the difference isn’t the certificate’s name but its cost to each type. That’s why a credible certification process needs checks that bad sellers can’t easily pass.

**Takeaway:** As the receiver, ask who could have sent this signal. If everyone could, it means nothing.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You (receiver) and sellers (senders).
- **Actions:** You: buy or pass in each market.
- **Timing:** Seller certifies; you see the certificate; you decide.
- **Information:** Hidden quality; the certificate is the only signal.
- **Payoffs:** Value (20 or 8) − 16 if you buy; 0 otherwise.
- **Simulated players (revealed after play):** Market 1: all sellers certify (pooling). Market 2: only good sellers can (separating).
- **Chance:** Market 1 item quality: good with probability 0.5.
- **Solution concept (revealed after play):** Market 1: expected value 14 < 16, pass. Market 2: certified = good, 20 > 16, buy.
- **Source:** original — Designed for this app.

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 5 · Scenario C (Transfer the reasoning) — "Designing the price plans"
*Purpose (internal): The uninformed side moves first: design options that make customers reveal their type.*

**Setup:** You sell software. Heavy users value Pro at $30 and Basic at $18; light users value Pro at $14 and Basic at $12. Half your customers are each type, and you can’t tell them apart. You choose a menu; each customer picks the plan with the highest surplus (value − price), choosing Pro on a tie, or nothing if every surplus is negative.

**The rules:**
- Choose one of four menus.
- Each customer picks the plan with the most value − price (Pro on a tie; nothing if both are negative).
- Revenue = average price paid per customer.


|  | Pro | Basic |
|---|---|---|
| Heavy user | $30 | $18 |
| Light user | $14 | $12 |

**Predict first:** With Basic at $12 and Pro at $30, which plan do heavy users choose?
- ✅ **Basic** — Pro at $30 leaves them nothing; Basic at $12 leaves them $6. They take Basic — unless Pro is cheap enough to match that surplus.
- ❌ **Pro — they value it at $30** — They value it at $30 but compare surpluses: $0 for Pro vs $6 for Basic.
- ❌ **Nothing** — Basic leaves them a positive surplus, so they buy something.
*Model answer (shown after play):* Basic: $6 surplus beats $0 on Pro.

**What you decide in the game:**
1. Which menu do you launch? — options: **Pro only, $30** / **Basic $12, Pro $30** / **Basic $12, Pro $24** / **Pro only, $14**

**Sample result** *(one play-through, always picking the first option or the starting value — your real result depends on your choices):*
- *Heavy users chose pro; light users chose none.*
- Stats: Revenue per customer: $15 · Best menu: $18
- Pro only, $30: $15 · Basic $12, Pro $30: $12 · Basic $12, Pro $24: $18 · Pro only, $14: $14

**The reasoning (shown after play):**
- In screening, the uninformed party designs choices so different types sort themselves. Pro must be cheap enough that heavy users prefer it to Basic ($30 − $24 = $6 = $18 − $12), while Basic is priced at what light users will pay.
- Signalling is the reverse: the informed side acts first to reveal its type. Both rely on types valuing options differently.

**Takeaway:** When you can’t see who someone is, offer options that only the right type will choose.

<details><summary>The game, formally (fold-out card)</summary>

- **Players:** You (seller) and customers of two hidden types.
- **Actions:** You: a menu. Customers: a plan or nothing.
- **Timing:** Menu first; customers self-select.
- **Information:** Hidden types; you know the distribution (50/50).
- **Payoffs:** You: revenue. Customers: value − price.
- **Simulated players (revealed after play):** Customers maximise surplus; ties go to Pro.
- **Solution concept (revealed after play):** Screening: Basic $12 + Pro $24 earns 18 per customer — heavy users pick Pro, light users Basic.
- **Source:** original — A two-type screening (menu) problem in the style of Mussa & Rosen (1978).

</details>

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 6 · Somewhere new — "Check your reasoning"
*Body: A different situation. No hints about which idea applies.*

**Question:** A startup founder invests most of her own savings in her company before asking investors for money. Why might investors take that seriously?
- ✅ **It would be very costly for a founder who doubted the company — so it signals confidence** — A founder who expected failure would lose more by investing personally. The cost differs by type.
- ❌ **It shows she has money** — It does, but what investors want to learn is how good the company is.
- ❌ **Personal investment always means a good company** — Not always: an over-optimistic founder might invest too. It’s informative, not proof.

**Where the comparison holds:** A costly action worth taking only for the confident type, like the certificate.
**Where it differs:** Founders can be wrong about their own company, so the “type” is a belief, not a fact.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 7 · Change the game — "The email that promises a fortune"
**Body:** An email says a government treasurer needs help moving $40 million and will pay you $4 million for it, once you send $10,000 to cover fees.

**Question:** Why can’t a promise in that email be believed, and what would make a stranger’s promise credible?
- 🟡 **The spelling and grammar give it away** — Sometimes, but a careful scammer writes well. Look for what a dishonest sender couldn’t afford to do, not for style.
- ❌ **The amount is too big to be real** — Large sums do sometimes move. The problem is that nothing in the email would cost a liar anything to say.
- ✅ **Words cost a scammer nothing; only something costly to fake, like a refund guarantee, would be credible** — Anyone can type a promise, honest or not, so the words separate no one. A promise backed by something only an honest sender can afford, such as a guarantee, a deposit or a long track record, can.

**In the real world:** A seller who offers no-questions-asked returns, with the payment held until the return period ends, makes a promise a cheat can’t afford: a buyer sent a fake simply sends it back. Maker-certified used cars work the same way.
**What could go wrong:** A guarantee invites a new trick: dishonest buyers who swap a valuable item for a worthless one and return it. That is why guarantees suit some goods better than others.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

### Screen 8 · Completion

**Takeaway:** Trust actions that would be too costly to fake — and as the uninformed side, design choices that make types reveal themselves.

**Remember:**
- Signals work through cost differences between types.
- Pooling signals carry no information.
- Screening uses menus to sort types.

*Your path (computed): one line per scenario on how your first prediction went, plus how the transfer check went.*

**Reflection:** What costly signal have you sent — or read — recently?

**Up next:** Next: auctions, where the rules decide how much to reveal in your bid.

**📝 My notes** · `CUT` `REWRITE` `ADD` `UNCLEAR` `BORING` `GREAT`

> 

---

