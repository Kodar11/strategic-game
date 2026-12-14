// RevenueCat webhook — keeps public.pro_entitlements in step with purchases, renewals, cancellations and refunds.
//
// Called by RevenueCat for every subscription event, never by the app. The work is in handler.ts (tested in
// supabase/__tests__/billing.test.ts); this file only wires Deno, the environment and the service-role RPC.
// docs/MONETIZATION.md has the setup steps.
//
// Deploy:  npx supabase functions deploy revenuecat-webhook --no-verify-jwt
//          (verify_jwt is off because the caller is RevenueCat, not a user; the Authorization header is checked first)
// Secrets (Supabase function secrets — NEVER in the app or any EXPO_PUBLIC_ variable):
//   REVENUECAT_WEBHOOK_AUTH   random, ≥ 32 characters; the same value goes in RevenueCat → Integrations → Webhooks →
//                             Authorization header
// SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided by the Edge runtime.
//
// Logs carry the event type and outcome only — never an account id, a product id or a payload.

import { type Reduced, handleWebhook } from './handler.ts';

declare const Deno: { env: { get(name: string): string | undefined }; serve(handler: (req: Request) => Response | Promise<Response>): unknown };

const env = (name: string) => Deno.env.get(name);

async function apply(event: Reduced): Promise<string> {
  const url = env('SUPABASE_URL');
  const key = env('SUPABASE_SERVICE_ROLE_KEY');
  if (!url || !key) throw new Error('revenuecat-webhook: missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY');
  const res = await fetch(`${url}/rest/v1/rpc/apply_billing_event`, {
    method: 'POST',
    headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ event }),
  });
  // The status only: a PostgREST error body could echo the event.
  if (!res.ok) throw new Error(`revenuecat-webhook: apply_billing_event failed (${res.status})`);
  const outcome = (await res.json()) as unknown;
  console.log('revenuecat-webhook', event.type, event.action, String(outcome));
  return String(outcome);
}

Deno.serve(async (req) => {
  try {
    const out = await handleWebhook(
      { method: req.method, header: (name) => req.headers.get(name), json: () => req.json() },
      { secret: env('REVENUECAT_WEBHOOK_AUTH'), apply },
    );
    if (out.status >= 400 && out.status !== 401 && out.status !== 405) console.error('revenuecat-webhook', JSON.stringify(out.body));
    return new Response(JSON.stringify(out.body), { status: out.status, headers: { 'Content-Type': 'application/json' } });
  } catch (e) {
    console.error('revenuecat-webhook: unexpected', e instanceof Error ? e.message : 'error');
    return new Response(JSON.stringify({ ok: false, error: 'unavailable' }), { status: 503, headers: { 'Content-Type': 'application/json' } });
  }
});
