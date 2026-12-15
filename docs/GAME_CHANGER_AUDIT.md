# Content audit: bringing *Game-Changer* into Tactiqo

_2026-12-15. Source: David McAdams, *Game-Changer: Game Theory and the Art of Transforming Strategic Situations* (2014). I read the PDF chapters (1–6, Files 1–6) and the pasted content-bank summary, and checked them against `docs/CURRICULUM.md`, `docs/LESSON_AUDIT.md`, `docs/STORIES.md`, `docs/GAMES.md`, the arena catalog, the lesson→game bridges and `docs/DECISIONS.md`. Nothing has been built yet._

---

## 0. Short answer

| Question | Answer |
|---|---|
| Is the book worth it? | **Yes.** It fills the one real gap in the curriculum: almost every lesson teaches you to **play** a game well. Only Lesson 10 (and parts of 9 and 21) teaches you to **redesign** it. The book's whole thesis is that redesign lens. |
| New lessons or better lessons? | **Mostly better lessons, plus one new capstone lesson.** About 12 lessons get a short "Change the game" step or a real-world case. 3 weak or duplicate scenarios get replaced. One new lesson, **L23 "Change the Game"**, teaches the toolkit directly. |
| A story? | **Yes, one: Story Three, where you set the rules instead of playing.** Both current stories put you in the player's seat inside a repeated dilemma. A third story in the *rule-maker's* seat is the most faithful way to deliver this book, and it doesn't overlap them. Working title: **"The Market Square"**. |
| Games? | **No new game.** The decisions log says library size isn't the bottleneck. Instead: one new **variant** for The Commons and one for The Market Rivals (both games already have a variant system), plus a one-line "What rule would change this game?" in every debrief. |
| Anything to remove? | Three scenarios get replaced (L1.B, L7.C, L22.A, details in §4). No game is removed. |

Recommended order: **(1)** the "Change the game" beats in existing lessons (cheap, high value) → **(2)** the three scenario swaps → **(3)** L23 → **(4)** the game variants and debrief lines → **(5)** Story Three. Effort and dependencies are in §9.

---

## 1. Why this book fits Tactiqo (gap analysis)

The book has six "levers" for changing a game, plus a set of applied case files. Here they are against what Tactiqo already teaches:

| Book lever | Where Tactiqo already touches it | How deep it goes today | What the book adds |
|---|---|---|---|
| **Commit** (Ch 1) | L8 Stackelberg, L9 B capacity, L21 C burning the bridge | Strong on the maths | Commitment **devices for your future self** (Odysseus, weight-loss bonds). **Changing the order of moves** (pay after check-in). **First isn't always best** (Altair vs Apple). |
| **Invite regulation** (Ch 2) | L10 incentive design; Commons game | Only from the employer's side | **A player who wants to be regulated** (tobacco firms gained when the TV ad ban ended their advertising war). Rules as payoff surgery (flying wedge → NCAA). Unintended consequences (whack-a-mole bans). |
| **Merge / "collude"** (Ch 3) | L19 coalitions (who joins, not why merging fixes a dilemma) | Weak | Merging removes the dilemma (barbed wire). Cooperation between competitors judged by its effects, not its label. |
| **Enable retaliation** (Ch 4) | L13 grim trigger, L13 C detection lag | Strong on the maths, framed from the firm's side | **Observability is a design choice.** Posted prices make undercutting pointless. MAD's three conditions. |
| **Build trust** (Ch 5) | L9 C weekend bonus, L16 signalling, Story One | Good | How to **rebuild** a broken promise with a costly gesture (Dessert Dilemma). Guarantees as signals (certified cars). |
| **Leverage relationships** (Ch 6) | L13, Story Two, Cooperation game | Very strong (Axelrod is already a whole story) | The mechanic experiment (a real number for the shadow of the future). **Breaking cooperation on purpose** (leniency programmes, biofilm cheaters). |
| **Game-Changer Files** (applied) | L10 C metric hacking, L18 lemons | Scattered | Full case studies where the answer is a better-designed game: price sites, cod, estate agents, ER metrics, eBay feedback, antibiotic resistance. |

**Conclusion:** commitment, retaliation and repeated games are already well covered. What's new is the **designer's seat**: regulation, merging, deliberately breaking cooperation, information design, and unintended consequences. Put the effort there. Don't re-teach what L8, L9 and L13 already do well.

---

## 2. Corrections to the pasted content bank

The bank is good, but don't write lesson copy from it without these fixes:

1. **File 6 (Antibiotic Resistance) exists.** You attached it and I read it; the bank says it was unavailable. Summary: antibacterial soap looks like a Prisoner's Dilemma, but triclosan gives no real protection, so the "dilemma" vanishes once people know that. Banning one ingredient is whack-a-mole: firms switch to something less studied. Disease is framed as **strains competing in three games** (infection, transmission, treatment). Rapid genetic tests make two strategies possible: **Detect + Isolate** and **Detect + Search**, which put resistant strains at a *disadvantage*. These work only while resistance is still **rare**. Hospitals face a free-rider dilemma, and the fix is coordination by a health authority ("cartelisation"). This is one of the best cases in the book for Tactiqo (see L7, §4).
2. **Cigarette ad ban (Ch 2).** The bank calls it vague "unintended consequences". The book's point is sharper. Advertising was a Prisoner's Dilemma between tobacco firms, so the 1970 TV/radio ban *saved them money*: they effectively **invited** the regulation. That is the chapter's title example.
3. **Daddy's Dessert Dilemma (Ch 5).** It isn't just "promise dessert". The point is that a promise from someone with a record of breaking promises is worthless, and that trust can be rebuilt with a **costly unconditional gesture**: a week of free dessert, which a trickster would never give.
4. **Mechanic experiment (Ch 6).** The figures ($59.75 for leaving town vs $37.70 for returning) match the PDF. Keep them, attributed to Schneider's study.
5. **Dated facts (book is from 2014). Check before shipping.** As far as I know, the US FDA banned triclosan in consumer antiseptic washes in 2016, and eBay's 2008 feedback rule still applies. Verify every "today" claim against a current source, or write it in the past tense ("in 2012…").

---

## 3. Guardrails (read before writing any copy)

- **Copyright.** The decisions log already rejects copying scripts or scenes from other works. Same rule here: **no sentences from the book**. Historical facts and published studies (Hardin, Ostrom, Schneider, Levitt–Syverson, Axelrod, Sinervo) are fine in your own words. McAdams's *own proposals* need attribution in the scenario's `source` field, e.g. `adapted — after McAdams, Game-Changer (2014), File 1; numbers are this app's`. That covers the midnight price updates, Extra Assurance, simultaneous feedback, Detect + Search and the separate monitoring agency. The curriculum's existing canonical/adapted/original labels handle this cleanly.
- **The PDF.** The files carry an "OceanofPDF" watermark, which is a piracy site. Use a purchased copy as your reference, and never ship or quote text from these files.
- **Fictional brands in scenarios, real names only in "real case" notes.** That follows the house style (QuickEats vs FoodKart). Example: "a holiday-rental site" in the scenario, then "Airbnb's 24-hour rule is a real example" in the reveal.
- **Cases to skip for this audience:**
  - *Nathan Bedford Forrest*: a Confederate general and early Ku Klux Klan leader, a reputational risk with no teaching value you can't get elsewhere.
  - *The cocaine shipment* and *opioid-seeking patients*: they push the content rating and the store review. Use the *metric* part of File 4 (satisfaction scores distorting care) without the addiction framing.
  - *Reagan's SDI and the "dangerous president"*: politically charged for little gain.
- **India relevance.** Your main market is India (₹ pricing). Keep the stakes generic (a rental site, a marketplace, a fishing town, a hospital) so they travel. Where a real anchor helps, prefer universal ones (Odysseus, Cortés, Axelrod) over US-only institutions (NCAA, Press Ganey, ATPCO).
- **The postponed "Seen on screen" idea.** It was postponed because few players would open optional extra cards. So **don't** add the book as optional "real-world case" cards. Use its cases **as the scenario stake itself**, or as one line in the existing reveal and transfer steps that every player already sees.

---

## 4. Lessons: lesson-by-lesson plan

Legend: **Beat** = a "Change the game" step (one prediction plus one reveal, appended after the scenario's existing steps). **Anchor** = one line naming a real case in the reveal or transfer text. **Swap** = replace the scenario.

| # | Lesson | Book material | Action | Why |
|---|---|---|---|---|
| 1 | The Cooperation Trap | Flying wedge (Ch 2); "who built the two rooms?" (Ch 6 leniency logic); five escape routes (Part 3) | **Swap L1.B** (see 4.1). **Beat on L1.A:** "The interrogator *designed* this dilemma. Who else does that?" Anchor: leniency programmes. **Takeaway** gains one line: "Next: five ways out of this trap (L13, L23)." | L1.B (two-person "hours") and L1.C (n-player fund) teach the same public-goods idea twice. The flying wedge adds the **rule change** right where the dilemma is first taught. |
| 2 | Strategy Detective | Battle of the Bismarck Sea (focus 1) | **Anchor** on L2.A: the textbook WWII convoy game, where one side had a dominant route. | Real, canonical, costs nothing. |
| 3 | Finding the Best Move | Equilibrium ≠ good outcome (focus 3) | No change. It already makes this point (L3.C "unfair equilibrium"). | Already covered. |
| 4 | Coordination Problem | — | Link from the new L1.B: a half-strength rule turns the dilemma into a stag hunt. | Lets L1 point forward to L4. |
| 5 | Predictability Trap | Side-blotched lizards (focus 2) | **Anchor** in transfer: nature plays rock-paper-scissors (orange beats blue, blue beats yellow, yellow beats orange). | Memorable, real, and fits mixed strategies. |
| 6 | Competing for Advantage | Cigarette ad war (Ch 2); barbed-wire merger (Ch 3) | **Beat on L6.B (price war):** "Both firms are stuck at low prices. Which change helps the *firms*: a merger, a rule, or public prices? Which helps *customers*?" Anchors: barbed wire; tobacco firms gained from the ad ban. | Introduces "invite regulation" and "merge", which the curriculum has never covered. Also shows that a game change can help players and hurt outsiders. |
| 7 | Rules of Evolution | Antibiotic resistance (File 6); lizards | **Swap L7.C** (see 4.2). | L7.C (reciprocators invading) repeats Story Two's population model and L13. Resistance teaches something new: **change the environment and you change which strategy is fit.** That is the evolutionary form of "change the game". |
| 8 | Move First, Win More | Altair vs Apple; Airbnb timing (Ch 1) | **Beat on L8.A:** "When does going second win?" (Altair vs Apple; matching pennies from L5). **Anchor** on L8.C: paying *after* check-in changes who moves first. | The lesson title over-claims, and the book says so explicitly. One honest counter-example makes the takeaway accurate. |
| 9 | Threats and Credibility | Xbox entry (Ch 1); Dessert Dilemma (Ch 5); Cortés and Tariq | **Anchor** on L9.A: Sony and Xbox. **Beat on L9.C** (don't redesign it; it was just reworked to v2): "Which change makes the manager's promise believable? Pay into escrow first / a written contract / a free first weekend / say it louder." Graded with `defensible` and `misconception` verdicts. | Teaches *how to fix* a non-credible promise, not only how to spot one. No new engine needed. |
| 10 | Incentives and Hidden Actions | Estate agents (File 3); satisfaction scores (File 4); AP-course arms race (focus 2) | **Anchor** on L10.A: agents' own homes sold for about 3.7 % more after about 9.5 more days on the market (Levitt & Syverson), because on a client's house the agent keeps only a sliver of any extra price. **Anchor** on L10.C: a hospital ranked on satisfaction surveys ends up rewarding the wrong things. | L10.A's maths already is the estate-agent problem. The real study makes it land. |
| 11 | Bargaining and Fairness | — | No change. | The book adds little here. |
| 12 | The Cost of Waiting | — | No change. | — |
| 13 | Cooperation Over Time | Mechanic experiment; posted airline fares (Ch 4); price-comparison sites (File 1); eBay reputation | **Beat on L13.C (flip the seat):** "You run the price-comparison site. Should rivals' price changes show instantly, or only at midnight?" Uses the **existing** engine (see 4.3). **Anchor** on L13.A: the mechanic study (customers leaving town were charged about 58 % more). | L13.C already proves that a detection lag makes cheating pay. The book's insight is that a platform or regulator can **add the lag on purpose** to protect customers. Same numbers, designer's seat. |
| 14 | Reasoning from Beliefs | — | No change. | — |
| 15 | Decisions Under Uncertainty | LTCM and Newton ("models fail") | **Anchor** in the lesson intro: a model is only as good as its assumptions. | Fits the app's honesty about stated simplifications. |
| 16 | Signals and Secrets | Extra Assurance; certified pre-owned cars; the advance-fee scam (Ch 5) | **Anchor** on L16.A: a no-questions refund is a signal only an honest seller can afford. **Beat on L16.B:** "Why does nobody believe the email promising ₹4 crore?" (cheap talk vs costly signal). | Very strong fit. Scam literacy is useful to the audience. |
| 17 | Winning the Auction | — | No change. | — |
| 18 | Market Quality | Vehicle-history reports; certification | **Anchor** on L18.C: the lemons market is rescued by **information** (a history report) or a **guarantee**, which are two ways to change the game. | One line closes the lemons loop. |
| 19 | Coalitions and Power | Barbed-wire merger; leniency | No change to the scenarios (strong as is). Point to L23.C. | — |
| 20 | Politics of Voting | — | No change. | — |
| 21 | Brinkmanship | Cortés, Tariq, MAD's three conditions | **Anchor** on L21.C: Cortés scuttled his ships but **left one**, which shamed the doubters instead of trapping them. Tariq's burning of ships is probably legend. L21.C's answer ("don't burn the bridge") then reads as "burning works only when…". **Takeaway:** deterrence needs sanity, capability and the incentive to retaliate. | Turns the lesson's most dramatic idea into a nuanced rule. |
| 22 | Strategic Thinking in Practice | Holiday-rental fraud (Ch 1) | **Swap L22.A** (see 4.4). | L22.A (launch decision) repeats L8 and L9 backward induction. L22's job is "unfamiliar problems, no hints", and *fixing* a game is the ultimate unlabelled problem. |
| **23** | **Change the Game** (new) | Toolkit plus Files 2, 6 and leniency | **New lesson**, see §5. | The thesis deserves its own lesson. |

### 4.1 Swap L1.B → "The flying wedge" (adapted, Ch 2)

Two college teams each choose **Wedge** (a brutal mass formation) or **Clean** play. Payoffs, row player:

| | Clean | Wedge |
|---|---|---|
| **Clean** | 3 | 0 |
| **Wedge** | 4 | 2 |

Wedge is dominant (4 > 3, 2 > 0), but both-wedge (2, 2) is worse than both-clean (3, 3): a Prisoner's Dilemma.

**The change:** the league fines each Wedge play by *f*. Wedge then pays 4 − *f* against Clean and 2 − *f* against Wedge.
- *f* > 2: Clean is dominant. The dilemma is gone.
- 1 < *f* < 2: Clean is the best reply to Clean, and Wedge is the best reply to Wedge. **The dilemma has become a stag hunt.** That makes a great "change one assumption" slider, and it hands off to L4.
- *f* < 1: nothing changes.

Prediction: "What's the smallest fine that makes both teams play clean?" Anchor: a US president threatened to ban college football in 1905, which led to the governing body (the NCAA) and new rules.

### 4.2 Swap L7.C → "The resistant strain" (adapted, File 6)

You are a health authority, not a player. Two strains compete; the resistant one carries a small fitness cost. Per generation (sketch; finalise the numbers in the engine):
- Susceptible fitness = 1 − 0.5 × (share of its carriers given an effective drug)
- Resistant fitness = 0.9 − 0.5 × (share of its carriers given an effective drug)

| Policy | Effective drug for S | for R | S | R | Result |
|---|---|---|---|---|---|
| Everyone gets the first-line drug | 60 % | 0 % | 0.70 | 0.90 | **Resistance spreads** |
| Rapid test, then the right drug | 60 % | 60 % | 0.70 | 0.60 | Resistance fades |
| Test, then isolate resistant cases (40 % isolated) | 60 % | — | 0.70 | 0.54 | Resistance fades |

Changed assumption: isolation capacity is fixed. When resistance is already common, it overflows, which is the book's point that you must act **while resistance is rare**. Discrete replicator dynamics are already in the L7 engine, so this reuses existing machinery.

Takeaway: *You can't persuade bacteria. You change their payoffs.*

### 4.3 Beat on L13.C → "You run the comparison site"

This uses the existing `grim-delayed` engine with Axelrod payoffs (5/3/1/0) and δ = 0.7:

| Matching lag | Keep fares | Undercut | What rivals do |
|---|---|---|---|
| Instant (0 rounds) | 10.0 | 7.3 | keep high fares (tacit collusion) |
| 1 round ("prices update at midnight") | 10.0 | ≈ 10.1 | undercutting starts to pay |
| 2 rounds (today's L13.C) | 10.0 | ≈ 12.1 | undercut |

Prediction: "As the site, which update rule gives your users the lowest fares?" Reveal: the instant transparency that *looks* pro-customer lets sellers police each other, while a small lag breaks that. The book proposes exactly this for price-comparison sites. Anchor: the 1989 airline fare episode, settled by the US Department of Justice. Check the lag-1 figure against the engine before writing the copy; it sits on a knife edge.

### 4.4 Swap L22.A → "The rental listings" (adapted, Ch 1)

You run a holiday-rental site. A host earns 100 per stay for an honest listing. Exaggerating the listing saves the host 30, but guests notice on arrival 80 % of the time. You pick **one** rule:

| Rule | Exaggerating host's expected take | Honest host | Does lying pay? |
|---|---|---|---|
| Guests pay in full when booking | 130 | 100 | **Yes** |
| Payment released 24 h after check-in, guest can cancel | 0.2 × 130 = 26 | 100 | No |
| Star ratings only | 130 now, minus lost future bookings | 100 | Depends on repeat business (the L13 logic) |
| Ban new hosts | — | — | Kills supply; honest new hosts are punished too |

There is no label saying "timing of moves". The learner has to see that **changing who moves first** removes the incentive. That is exactly what L22 is for.

---

## 5. New lesson 23 · "Change the Game"

- **Place:** after L22, before the final assessment (Module 6, "Collective Power, Conflict, and Transfer"). Category: **Incentives and Decision-Making**, which is the smallest category (3 lessons → 4).
- **Question:** *When the game is broken, don't play it better. Change it.*
- **Lab (the core):** one Prisoner's Dilemma and five switches, one per escape route in the book: **fine / reward** (payoffs) · **merge** (one decision-maker) · **public moves** (retaliation) · **binding promise** (commitment) · **repeat** (relationship). The learner predicts which switches flip the equilibrium, then toggles them. The lab shows that each lever works only under a condition: repeat works only if δ is high enough, public moves only if retaliation is fast, a promise only if it's binding. It ends with the **unintended-consequence card**: ban one ingredient and firms switch to a less-studied one (triclosan whack-a-mole).
- **Scenarios:**
  - **A. "The fish counters"** (adapted, File 2). Boats self-report their catch, and reports are used both for science and for fines, so boats under-report and the quota is set too high. The learner chooses between a bigger fine, sonar counts, and **an independent counter whose individual reports never go to the enforcers**. Prediction: which one gives the most *accurate data*? Lesson: separating information from punishment improves the information.
  - **B. "Two hospitals, one superbug"** (adapted, File 6). Each hospital decides whether to fund a contact-tracing team. Funding costs the hospital, while the benefit is regional. That's a dilemma. The fix is a health authority that coordinates and funds it, which is the book's "cartelisation for good".
  - **C. "The leniency letter"** (adapted, Ch 6). Two firms in a secret cartel. The regulator announces that the *first* firm to confess pays no fine. The learner predicts whether the cartel survives. Lesson: a regulator can **build** a Prisoner's Dilemma on purpose. It closes the loop with L1.A's interrogator.
- **Checkpoint 6 / final:** add one item to `m6`: "Name the lever and the condition it needs."
- **Transfer:** an unlabelled situation (for example, group-project free-riding), where the learner picks a lever and says what could go wrong.

---

## 6. Story Three · "The Market Square" (working title)

**Why a story, and why this one.** Stories are where Tactiqo puts *experience before explanation*. Both current stories put you in the **player's seat** of a repeated dilemma. The book's thesis is the **rule-maker's seat**, and there is no experience in the app from that seat. A marketplace covers more of the book than any other setting: timing (Ch 1), regulation and its side effects (Ch 2), retaliation (Ch 4), trust (Ch 5), reputation (Ch 6), price sites (File 1) and eBay (File 5). It's also relatable to every player. A fishing-town story would overlap the Commons game, and a hospital story is grim and risky on medical accuracy.

**Premise (original world).** You're the new keeper of the market square in a small town. You never buy or sell; you only set the rules. Traders and buyers are simulated personas with fixed, stated habits (honest, opportunist, extortionist, copycat), and their behaviour is derived from your rules. That's the same "the history is the state" design as Story One.

**Chapters (one problem each; every fix has a side effect the next chapter reveals):**
1. **Pay first, look later.** Buyers are cheated by stallholders who misrepresent their goods. Fix: hold the payment until the buyer has inspected the goods (timing).
2. **The star board.** A public reputation board. Side effect: cheap fake sales inflate stars (the gift-card trick).
3. **Make stars cost something.** Reputation backed by fees paid (the Schwarz idea). Side effect: buyers start threatening bad reviews to get refunds (extortion).
4. **Reviews in sealed envelopes.** Both sides review at once, and both reviews are revealed together (simultaneous feedback). Retaliation disappears.
5. **The guarantee stall.** An optional no-questions return guarantee. Honest sellers adopt it, and the guarantee itself becomes the signal. Edge case: a stamp trader shows why it must stay optional (kiloware).
6. **The price crier.** Rivals start matching each other's prices instantly. Do you slow the crier?

**Endings** depend on market health (honest share, buyer trust, prices): **a thriving square**, **a fragile square**, or **a square that empties**. As in Story One, "fewer rules" is a legitimate path, not a failure.

**Fits existing architecture:** device-local save, deterministic engine with tests, code-composed music, vector art, ~15 minutes. Source note: "Original, inspired by McAdams's *Game-Changer*; no text, characters or scenes taken from it."

---

## 7. Games: variants, not new games

The decisions log says library size isn't the bottleneck ("New classic games… Postponed"). So no new game. Three small changes inside existing games:

| Game | Change | Book source | Notes |
|---|---|---|---|
| **The Commons** | New variant **"Harbour rules"**, next to `standard` and `fragile`. Before the season you pick a rule: a catch limit with **self-reported** catches / a **sonar count** / an **independent counter**. The Free Rider persona under-reports under self-reporting. The debrief names the game change. | File 2; Ch 2 (Ostrom) | Reuses `CommonsVariant`. Check whether Commons variants feed any server or competition path before adding one; none showed up in `src/competition/catalog.ts`. |
| **The Market Rivals** | Variant **"Posted prices"**: rivals see your price before the next round and match it, versus the current sealed prices. | Ch 4; File 1 | Shows tacit collusion emerging from transparency, and pairs with the L13.C beat. |
| **All games** | One deterministic line in each debrief: *"What rule would change this game?"* with a concrete answer (e.g. Inspector: "Heavier fines mostly make inspectors check less, not operators cheat less"). | Book thesis | Copy only. The Inspector already has a `heavy-fines` variant, and that counter-intuitive result of the inspection game is the perfect unintended-consequence lesson. Confirm it against the engine first. |

**Daily:** a "Fix the game" puzzle (one broken situation, four rule changes, pick the one that works) fits the **postponed** "Strategy Puzzles → fold into Daily" item. By the log's own trigger, raise it next time Daily formats are worked on, not now.

---

## 8. Every book case: used where, or why not

| Case | Use | Where |
|---|---|---|
| Game-awareness / Sloan at GM | Intro framing only | L23 intro |
| Newton, LTCM | Anchor | L15 intro |
| Tariq, Cortés | Anchor | L21.C |
| Odysseus, chocolate-and-exercise study, weight-loss bonds | Anchor (commitment to your future self) | L9 transfer |
| Altair vs Apple | Beat | L8.A |
| Forrest | **Skip** (reputational risk) | — |
| HomeAway vs Airbnb timing | Swap | L22.A, Story Three ch. 1 |
| Sony vs Xbox | Anchor | L9.A |
| Bismarck Sea | Anchor | L2.A |
| Obama / McCain running mates | Skip (thin, US-specific) | — |
| Tragedy of the commons, Ostrom | Variant | Commons "Harbour rules" |
| Flying wedge | Swap | L1.B |
| Cigarette ad ban | Beat and anchor | L6.B |
| Priority-review vouchers | Anchor (rules can reward, not only punish) | L23 lab |
| AP-course arms race | Anchor | L10.C |
| Side-blotched lizards | Anchor | L5 transfer |
| Barbed-wire merger | Anchor | L6.B |
| De Beers | Optional anchor | L6 |
| Charity call centres | Skip (weak and contested) | — |
| Mexican standoff, MAD | Anchor (three conditions) | L21 takeaway |
| SDI, "dangerous president" | **Skip** (politically charged) | — |
| Posted airline prices, 1989 fares | Beat | L13.C |
| Advance-fee scam | Beat | L16.B |
| BPPhoto camera, PriceGrabber | Story | Story Three ch. 6 |
| Vehicle-history reports, certified cars | Anchor | L18.C, L16.A |
| Dessert Dilemma | Beat | L9.C |
| Mechanic experiment | Anchor | L13.A |
| Cocaine batches | **Skip** (content rating) | — |
| eBay reputation, gift cards, fake guitar | Story | Story Three ch. 2–3 |
| Leniency programme | Scenario | L23.C, L1.A beat |
| Valachi, Gravano | Skip (adds little beyond L13) | — |
| Biofilm cheaters | Optional anchor ("breaking cooperation on purpose") | L23.C |
| Axelrod, clusters | Already covered | Story Two, L13 |
| Cod collapse, monitoring agency | Scenario and variant | L23.A, Commons |
| Estate agents | Anchor | L10.A |
| ER satisfaction scores | Anchor, **without** the addiction framing | L10.C |
| Second-chance scams, kiloware, antique clock, simultaneous feedback, Extra Assurance, Schwarz system | Story | Story Three ch. 3–5 |
| Antibacterial soap, resistance, Detect + Isolate/Search, hospital free-riding | Swap and scenario | L7.C, L23.B |

---

## 9. Roadmap and effort

| Step | What | Effort | Touches | Risk |
|---|---|---|---|---|
| 1 | Anchors (one line each) in about 12 lessons | S | lesson copy / scenario reveal text | None. Facts must be verified (§2.5). |
| 2 | "Change the game" beats: L1.A, L6.B, L8.A, L9.C, L13.C, L16.B | M | scenario steps; L13.C reuses the engine | Adding steps to a scenario changes saved step indices. Bump the scenario `version` as L9.C v2 did. |
| 3 | Swaps: L1.B, L7.C, L22.A | M–L | `engines/module1/2/6.ts`, explore tests, `scripts/curriculum-doc.ts` | New scenario ids; old attempts stay in history. Regenerate `CURRICULUM.md`. |
| 4 | L23 "Change the Game" | L | content catalog/seed (Supabase), categories, checkpoint m6, lab component | Content-pipeline and migration work. The final assessment's unlock rule doesn't change. |
| 5 | Commons "Harbour rules", Market "Posted prices", debrief lines | M | `src/arena/commons.ts`, `market.ts`, catalog copy, difficulty test | Check server/competition parity first. |
| 6 | Story Three | L (largest) | new `src/stories/market/` and UI | Same verification gaps as Stories 1–2 (no device test yet). |

**Timing.** The decisions log expects launch feature work to finish around January 2027. Steps 1–3 fit before launch. L23 and Story Three are strong **post-launch** content drops ("New: Change the Game"), and they're good material for re-engaging players.

---

## 10. Decisions for you

1. **Scope:** is the new lesson L23 in, or should L22 become the "change the game" capstone instead (cheaper, but L22 loses its "mixed bag" role)?
2. **Story Three setting:** the Market Square (recommended), or a fishing harbour or hospital?
3. **Swaps:** OK to retire L1.B "How many hours?", L7.C "Can a small group spread?" and L22.A "The launch decision"?

Whichever you reject or postpone goes into `docs/DECISIONS.md` as a one-line row.

---

## 11. Implementation status (2026-12-15)

Built (lessons only; stories and games unchanged, as decided). Nothing committed, nothing deployed.

- **Replaced scenarios:** L1.B `l1.b.flying-wedge`, L7.C `l7.c.resistant-strain`, L22.A `l22.a.rental-listings`. The old
  engines stay registered (`RETIRED_SCENARIO_IDS`), so the new app still plays today's live content.
- **"Change the game" step** (optional `gameChanger` in a curriculum spec; an extra runner step after the transfer
  check): L6, L8, L9, L13, L16.
- **Real-case lines:** L1, L2, L5, L9, L10 (A and C), L13, L18, L21; a "Models can fail" panel in L15; a MAD
  remember line in L21; L7 and L22 text updated for their new scenarios.
- **Lesson 23 "Change the Game"** (`change-the-game`): 3 scenarios, a three-lever lab, a transfer check, art and
  narration.
- **Assessments unchanged** on purpose: changing the m6 checkpoint would reset learners' first scores.

### Deploy order

1. Ship an app build with this change (older builds reject the new content fields and lesson).
2. Run `supabase/migrations/20261215120000_game_changer_lessons.sql`. It makes the slot index partial, retires the
   old scenarios, updates the Daily pool, spreads the Daily across 23 lessons and adds the category.
3. Run `supabase/seed.sql`. It retires the replaced scenarios, then imports.

Until step 3, the new build shows the live 22-lesson content. This was checked against the previous seed.

Live note (2026-12-15): the live project doesn't have Daily Challenge v2 (`daily_scenario_pool`). The migration now
skips its Daily part when that table is missing. If Daily Challenge v2 is applied later, run this migration again
afterwards (it is safe to re-run). Older app builds don't break when the new content is published: they refuse a
document they can't validate, so they keep the content they already have (or fall back to their bundled copy).
