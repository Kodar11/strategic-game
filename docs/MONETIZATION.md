# Monetization

Tactiqo Pro: a freemium subscription with no ads, sold through Google Play Billing via RevenueCat. Decisions and
their reasons are in `docs/DECISIONS.md` (the "Paywall / billing" row). This file covers how it works, and the
**step-by-step setup** that needs your accounts.

**Status (2026-11-17):** the code is built and unit-tested. Nothing is deployed, no Play products exist yet, and
nothing has run on a phone. The paywall switch is **off** by default, so the app behaves exactly as before until you
turn it on (for testers first).

---

## 1. What is free and what is Pro

| Free | Pro |
|---|---|
| Lessons 1–6, and any lesson already finished | Every other lesson |
| The 8 starter games in practice | Every game and rival in practice |
| Daily (Challenge, Crowd, Read Rush), Game of the Week, friend challenges, Party mode | — |
| Tournament stages 1–2 | The rest of the season, the side stages, the Gauntlet |
| One Game Review a day | Unlimited Game Reviews |
| Profile summary | Detailed report, rival dossiers, Stories |

The rules live in one place: `src/monetization/rules.ts` (tested in `src/monetization/__tests__`).

## 2. Prices

Set in Play Console, never in code. The app shows whatever Google Play returns for the player's country.

| Region | Monthly | Yearly (default, 7-day trial) | Founder (launch only, 60 days) |
|---|---|---|---|
| India, and Pakistan, Bangladesh, Indonesia, Nigeria, Egypt | ₹249 (local equivalent) | ₹1,499 | ₹3,999 |
| Brazil, Mexico, Turkey, Southeast Asia (mid tier) | ~$2.99 | ~$19.99 | — (Play converts the US price) |
| US, UK, EU, Australia, Canada and everyone else | $7.99 | $49.99 | $99.99 |

## 3. How it fits together

```
Google Play Billing ── RevenueCat SDK (react-native-purchases) ── src/monetization/store.ts ── screens
        │                         │
        │                  RevenueCat webhook
        │                         ▼
        │        supabase/functions/revenuecat-webhook ── apply_billing_event() ── public.pro_entitlements
        │
Supabase: get_billing_state()  →  the paywall switch (+ tester allowlist), the Founder window, the server's copy of Pro
```

- **Who has Pro:** the RevenueCat SDK's `pro` entitlement (cached on the phone, so it works offline), falling back to
  the server's copy. The RevenueCat account id is the Supabase user id.
- **The switch:** `public.billing_settings.paywall_enabled` (everyone) or a row in `public.paywall_testers` (one account).
  The phone remembers the last answer; a phone that has never reached the server treats it as off.
- **Buying needs Google sign-in.** A guest sees "Sign in to continue" on the Pro screen.
- **Trial:** 7 days on the yearly plan, once per Google account (Play's "Never had any subscription" eligibility).
  A local reminder is scheduled for day 5 when the trial starts.
- **Monthly → yearly** replaces the subscription immediately with time credit (`IMMEDIATE_WITH_TIME_PRORATION`), from
  the Pro screen's "Switch to yearly". Yearly → monthly is done by the player in Google Play and applies at renewal.
- **Lapsed Pro** keeps all progress; finished lessons stay replayable; only new Pro play locks.

| Piece | File |
|---|---|
| Rules (free vs Pro) | `src/monetization/rules.ts` |
| Plan logic (trial, cancelled, Founder…) | `src/monetization/plan.ts` |
| Billing state, buy, restore, analytics | `src/monetization/store.ts` |
| RevenueCat adapter / web stub | `src/monetization/purchases.ts`, `purchases.web.ts` |
| Trial reminder | `src/monetization/reminder.ts` |
| Pro screen (paywall) | `app/pro.tsx` |
| Locks, badges | `src/features/monetization/ProGate.tsx` |
| Settings → Membership | `src/features/monetization/BillingSection.tsx` |
| Database | `supabase/migrations/20261117120000_billing.sql` |
| Webhook | `supabase/functions/revenuecat-webhook/` |

## 4. Analytics and errors

PostHog (same opt-in consent as everything else): `paywall_viewed`, `paywall_dismissed`, `plan_selected`,
`checkout_started`, `checkout_result` (success / cancelled / pending / failed), `purchase_restored`, `pro_gate_hit`,
`subscription_state_changed`; every event carries `plan`, `trial_day`, `paywall_on`. Handled failures are reported as
`billing_failed` with `billing_op` (configure, login, offerings, purchase, restore).

**Revenue truth is RevenueCat's dashboard** (trials, conversion, MRR, churn, refunds). RevenueCat's own PostHog
integration stays **off**: it would send data for players who never opted in.

Suggested PostHog dashboards: (1) funnel `pro_gate_hit` → `paywall_viewed` → `checkout_started` →
`checkout_result = success`; (2) trial behaviour: events of people with `plan = trial`, broken down by `trial_day`;
(3) `pro_gate_hit` by `feature` (what free players want most).

---

## 5. Setup — what I need from you, step by step

Do these in order. Anything marked **secret** never goes into the app or an `EXPO_PUBLIC_` variable.

### Step 1 — Google Play merchant account (start first: verification takes days)
1. Play Console → **Setup → Payments profile**: create or link a payments profile (legal name, address, bank account,
   tax details for India). Wait for verification.
2. Nothing to send me.

### Step 2 — Upload a build to the internal testing track
Play only lets you create products after an app bundle that includes the billing library has been uploaded.
1. Build: `npx eas-cli@latest build --platform android --profile production` (or `preview` as an AAB).
2. Play Console → **Testing → Internal testing** → create a release, upload the `.aab`, add yourself as a tester.
3. **Setup → License testing**: add the Gmail accounts that will test purchases (these pay nothing).

### Step 3 — Create the products in Play Console
Play Console → **Monetize with Play → Products**.
1. **Subscriptions → Create subscription**: Product ID `pro`, name "Tactiqo Pro".
   - Base plan `monthly`: auto-renewing, 1 month. Price ₹249; then **Edit prices by country**: set the mid-tier and
     low-tier countries from §2, US $7.99 (let Play convert the rest).
   - Base plan `yearly`: auto-renewing, 1 year. Price ₹1,499; US $49.99; mid/low tiers from §2.
   - On **each** base plan: grace period **7 days**, account hold **30 days**. Turn **pause off** if Play offers it.
   - Activate both base plans.
2. On the `yearly` base plan → **Add offer**: offer ID `trial-7d`, eligibility **New customer acquisition → Never had
   any subscription**, one phase: **Free trial, 7 days**. Activate.
3. **In-app products → Create product**: Product ID `founder_lifetime`, name "Tactiqo Founder pass", ₹3,999 / $99.99.
   Activate it only when you start the Founder window (step 8).

### Step 4 — Google Cloud service account (lets RevenueCat read purchases)
Follow RevenueCat's guide "Creating Play Service Credentials" exactly (it changes occasionally):
1. Google Cloud console (the project linked to Play Console) → enable **Google Play Android Developer API** and
   **Google Play Developer Reporting API**.
2. Create a service account, create a **JSON key** for it (**secret**: you upload it to RevenueCat yourself; don't
   send it to me or commit it).
3. Play Console → **Users and permissions** → invite the service account's email with *View financial data, orders and
   cancellation survey responses* and *Manage orders and subscriptions*.
4. It can take up to 36 hours before RevenueCat can validate purchases with it.

### Step 5 — RevenueCat project
1. Create a project at app.revenuecat.com → **Add app → Google Play**, package `com.tactiqo.app`, upload the JSON key
   from step 4.
2. **Product catalog → Entitlements**: create `pro`.
3. **Products**: import `pro:monthly`, `pro:yearly` and `founder_lifetime` from Play; attach all three to `pro`.
4. **Offerings**: create `default` and make it **current**. Packages: Monthly (`$rc_monthly`) → `pro:monthly`,
   Annual (`$rc_annual`) → `pro:yearly`, Lifetime (`$rc_lifetime`) → `founder_lifetime`.
5. **Project settings → Restore behaviour**: "Transfer to new App User ID" (the default) is fine.
6. **Send me:** the **Google public SDK key** (starts `goog_`). It goes in `.env` / EAS as
   `EXPO_PUBLIC_REVENUECAT_ANDROID_KEY`. It is public by design.
7. Optional for early testing without Play: RevenueCat **Test Store** key (starts `test_`) — same variable.

### Step 6 — Supabase: database and webhook
1. Apply the migration `supabase/migrations/20261117120000_billing.sql` to the live project (SQL editor or
   `npx supabase db push`). Live Supabase is also behind on earlier migrations — see `supabase/migration-status.sql`.
2. Create the webhook secret: any random string of 40+ characters (**secret**). Set it as a function secret:
   `npx supabase secrets set REVENUECAT_WEBHOOK_AUTH=<your secret>`
3. Deploy: `npx supabase functions deploy revenuecat-webhook --no-verify-jwt`
4. RevenueCat → **Integrations → Webhooks → Add**: URL
   `https://<project-ref>.supabase.co/functions/v1/revenuecat-webhook`, **Authorization header** = the same secret,
   environment: both sandbox and production. Send the test event: the function answers 200 (`ignored`).

### Step 7 — Turn it on for testers only
1. Sign in to the app with your Google account once. In Supabase → SQL editor:
   ```sql
   insert into public.paywall_testers (user_id, note)
   select id, 'my phone' from auth.users where email = '<your gmail>';
   ```
2. Build a development or internal-testing build with the RevenueCat key set:
   `npx eas-cli@latest build --platform android --profile development` (purchases need a real build, not Expo Go).
3. Test checklist: buy monthly; buy yearly with the trial (license testers: trial ≈ 3 min, yearly renews every
   30 min, up to 6 times); cancel during the trial; let it convert; switch monthly → yearly; restore after reinstall;
   buy as a guest (should ask to sign in); a second phone; refund (Play Console → Order management → **Refund** with
   **Revoke**) and see Pro disappear; UPI pending; offline with Pro; the Founder pass.
4. Logs: plug in the phone, then `adb logcat | grep -E "Purchases|BillingClient|ReactNativeJS"`. For an
   internal-testing (non-development) build, set `EXPO_PUBLIC_BILLING_DEBUG=1` to get RevenueCat's debug logs.

### Step 8 — Launch (only once D7 retention is around 15%)
1. Update the privacy policy, Terms (refund policy, Founder terms) and Play's **Data safety** form (purchase history).
2. Change the support email in `src/features/settings/about.ts` (`SUPPORT_EMAIL`) to the address on your own domain.
3. Switch on for everyone and open the Founder window:
   ```sql
   update public.billing_settings set paywall_enabled = true, founder_ends_at = now() + interval '60 days' where id = 1;
   ```
   and activate `founder_lifetime` in Play Console. Deactivate it when the window ends.

## 6. Refunds (support playbook)

Policy: full refund within 7 days of a charge, no questions, once per account; double charges and bugs always; after
7 days no refund, help them cancel. The Founder pass: the same 7 days.

1. The email arrives through **Settings → Membership → Billing help**, already carrying the support ID (the Supabase
   user id) and app version. Ask for the Google order number (`GPA.…`) if it's missing.
2. RevenueCat → **Customers** → search the support ID → confirm the purchase and date.
3. Refund from RevenueCat's customer page, or Play Console → **Order management** → the order → **Refund** and tick
   **Revoke**. A refund without revoke is not detected and leaves Pro on.
4. RevenueCat's webhook updates `pro_entitlements`; the app drops Pro on its next refresh.
5. Reply with the template; Google returns the money (a few business days to UPI or card).
6. Log date, plan and reason in your refunds sheet.

Deleting a Tactiqo account doesn't cancel a Google Play subscription; the Delete dialog warns subscribers about this.
