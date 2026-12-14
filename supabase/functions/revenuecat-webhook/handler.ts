/**
 * RevenueCat webhook: the testable core of the revenuecat-webhook Edge Function (index.ts is the Deno wrapper).
 *
 * RevenueCat POSTs one event per request: `{ "api_version": "1.0", "event": { … } }`, with the Authorization header
 * set to the value configured in its dashboard. This checks that header, reduces the event to what the database needs
 * (`reduceEvent`), and applies it with `apply_billing_event` (20261117120000_billing.sql), which is idempotent per event
 * id and ignores events older than the last one applied for that account.
 *
 * The app's account id in RevenueCat is the Supabase user id (src/monetization/store.ts logs in with it), so only
 * UUID ids are applied. A purchase made before sign-in would carry a `$RCAnonymousID:` id; the app requires sign-in
 * before buying, and RevenueCat lists the merged ids in `aliases`, which are searched too.
 *
 * Event types (RevenueCat webhook reference):
 *   grant   INITIAL_PURCHASE, RENEWAL, NON_RENEWING_PURCHASE, SUBSCRIPTION_EXTENDED, TEMPORARY_ENTITLEMENT_GRANT,
 *           REFUND_REVERSED — Pro until `expiration_at_ms` (none: lifetime).
 *   update  CANCELLATION (renewal off; a refund also moves the expiry into the past), UNCANCELLATION, BILLING_ISSUE,
 *           SUBSCRIPTION_PAUSED, PRODUCT_CHANGE (the change applies at renewal; a RENEWAL event follows).
 *   revoke  EXPIRATION; TRANSFER for the account the purchase moved away from.
 *   ignore  TEST and anything else, and events for other entitlements.
 *
 * Privacy: logs carry the event type and outcome only — never an account id, a product id or a payload.
 */

export const ENTITLEMENT = 'pro';

export type Action = 'grant' | 'update' | 'revoke' | 'ignore';

/** What apply_billing_event receives. Times are milliseconds since the epoch. */
export interface Reduced {
  id: string;
  type: string;
  userId: string | null;
  at: number;
  action: Action;
  productId?: string;
  periodType?: 'normal' | 'trial' | 'intro' | 'prepaid' | 'lifetime';
  lifetime?: boolean;
  expiresAt?: number | null;
  willRenew?: boolean;
  billingIssue?: boolean;
  sandbox?: boolean;
  store?: string;
}

/** The fields of a RevenueCat event this function reads. Everything is optional: payloads are checked, not trusted. */
export interface RevenueCatEvent {
  id?: unknown;
  type?: unknown;
  app_user_id?: unknown;
  original_app_user_id?: unknown;
  aliases?: unknown;
  transferred_from?: unknown;
  transferred_to?: unknown;
  entitlement_ids?: unknown;
  entitlement_id?: unknown;
  product_id?: unknown;
  period_type?: unknown;
  expiration_at_ms?: unknown;
  event_timestamp_ms?: unknown;
  environment?: unknown;
  store?: unknown;
  cancel_reason?: unknown;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const GRANT = new Set(['INITIAL_PURCHASE', 'RENEWAL', 'NON_RENEWING_PURCHASE', 'SUBSCRIPTION_EXTENDED', 'TEMPORARY_ENTITLEMENT_GRANT', 'REFUND_REVERSED']);
const UPDATE = new Set(['CANCELLATION', 'UNCANCELLATION', 'BILLING_ISSUE', 'SUBSCRIPTION_PAUSED', 'PRODUCT_CHANGE']);

const str = (v: unknown): string | null => (typeof v === 'string' && v.length > 0 ? v : null);
const num = (v: unknown): number | null => (typeof v === 'number' && Number.isFinite(v) ? v : null);
const strings = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []);

/** The Supabase user id among the event's ids: app_user_id first, then original_app_user_id, then aliases. */
export function userIdOf(e: RevenueCatEvent): string | null {
  for (const id of [str(e.app_user_id), str(e.original_app_user_id), ...strings(e.aliases)]) if (id && UUID.test(id)) return id.toLowerCase();
  return null;
}

function periodOf(v: unknown, lifetime: boolean): Reduced['periodType'] {
  if (lifetime) return 'lifetime';
  switch (v) {
    case 'TRIAL':
      return 'trial';
    case 'INTRO':
      return 'intro';
    case 'PREPAID':
      return 'prepaid';
    default:
      return 'normal';
  }
}

function concernsPro(e: RevenueCatEvent): boolean {
  const ids = strings(e.entitlement_ids);
  const single = str(e.entitlement_id);
  return ids.includes(ENTITLEMENT) || single === ENTITLEMENT;
}

/** One RevenueCat event → the database changes it implies (usually one; a TRANSFER can name several accounts). */
export function reduceEvent(e: RevenueCatEvent): Reduced[] {
  const id = str(e.id);
  const type = str(e.type) ?? 'UNKNOWN';
  const at = num(e.event_timestamp_ms) ?? Date.now();
  if (!id) return [];
  const base = { id, type, at, sandbox: e.environment === 'SANDBOX', store: (str(e.store) ?? 'PLAY_STORE').toLowerCase() };

  if (type === 'TRANSFER') {
    // The purchase now belongs to another account: the old accounts lose it. The new owner's state arrives with its own
    // next event (and the app already reads it from the SDK).
    const from = strings(e.transferred_from).filter((x) => UUID.test(x));
    return from.map((u, i) => ({ ...base, id: `${id}:${i}`, userId: u.toLowerCase(), action: 'revoke' as const }));
  }

  const userId = userIdOf(e);
  if (!concernsPro(e) || type === 'TEST') return [{ ...base, userId, action: 'ignore' }];

  const expiresAt = num(e.expiration_at_ms);
  if (GRANT.has(type)) {
    const lifetime = expiresAt === null;
    return [{ ...base, userId, action: 'grant', productId: str(e.product_id) ?? 'unknown', periodType: periodOf(e.period_type, lifetime), lifetime, expiresAt, willRenew: !lifetime && type !== 'NON_RENEWING_PURCHASE', billingIssue: false }];
  }
  if (UPDATE.has(type)) {
    const r: Reduced = { ...base, userId, action: 'update' };
    switch (type) {
      case 'CANCELLATION':
        // Renewal is off. A refund (cancel_reason CUSTOMER_SUPPORT) also sets the expiry to the refund time, ending Pro now.
        r.willRenew = false;
        if (expiresAt !== null) r.expiresAt = expiresAt;
        break;
      case 'UNCANCELLATION':
        r.willRenew = true;
        break;
      case 'BILLING_ISSUE':
        r.billingIssue = true;
        r.willRenew = true;
        break;
      case 'SUBSCRIPTION_PAUSED':
        r.willRenew = false;
        break;
      case 'PRODUCT_CHANGE':
        r.willRenew = true;
        break;
    }
    return [r];
  }
  if (type === 'EXPIRATION') return [{ ...base, userId, action: 'revoke' }];
  return [{ ...base, userId, action: 'ignore' }];
}

/** Constant-time comparison, so the time a refusal takes says nothing about how close a guess was. */
export function sameSecret(given: string | null | undefined, expected: string): boolean {
  if (!given) return false;
  const enc = new TextEncoder();
  const a = enc.encode(given);
  const b = enc.encode(expected);
  let diff = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) diff |= (a[i % a.length] ?? 0) ^ (b[i % b.length] ?? 0);
  return diff === 0;
}

/** RevenueCat sends the configured Authorization value as is; "Bearer <secret>" and the bare secret are both accepted. */
export function authorized(header: string | null, secret: string | undefined): boolean {
  if (!secret || secret.length < 32) return false;
  return sameSecret(header, secret) || sameSecret(header, `Bearer ${secret}`);
}

export interface WebhookRequest {
  method: string;
  header(name: string): string | null;
  json(): Promise<unknown>;
}

export interface WebhookDeps {
  secret: string | undefined;
  /** apply_billing_event over service_role. Resolves with its outcome. */
  apply(event: Reduced): Promise<string>;
}

export interface WebhookResponse {
  status: number;
  body: { ok: boolean; outcomes?: string[]; error?: string };
}

/**
 * Handle one delivery. 200 tells RevenueCat the event is done (including events deliberately ignored); any 5xx makes
 * it retry later, which is safe because applying is idempotent.
 */
export async function handleWebhook(req: WebhookRequest, deps: WebhookDeps): Promise<WebhookResponse> {
  if (req.method !== 'POST') return { status: 405, body: { ok: false, error: 'method' } };
  if (!deps.secret || deps.secret.length < 32) return { status: 503, body: { ok: false, error: 'not_configured' } };
  if (!authorized(req.header('authorization'), deps.secret)) return { status: 401, body: { ok: false, error: 'unauthorized' } };
  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return { status: 400, body: { ok: false, error: 'invalid_json' } };
  }
  const event = payload && typeof payload === 'object' ? (payload as { event?: unknown }).event : null;
  if (!event || typeof event !== 'object') return { status: 400, body: { ok: false, error: 'no_event' } };
  const outcomes: string[] = [];
  for (const r of reduceEvent(event as RevenueCatEvent)) outcomes.push(await deps.apply(r));
  return { status: 200, body: { ok: true, outcomes } };
}
