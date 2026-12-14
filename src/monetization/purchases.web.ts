import { Linking } from 'react-native';

import { PLAY_SUBSCRIPTIONS_URL } from './config.ts';
import type { BillingSdk } from './sdk-types.ts';

/**
 * Web: no store to buy from. Pro shows from the server's copy (get_billing_state), and the paywall explains that
 * purchases happen in the Android app. Keeps react-native-purchases out of the web bundle.
 */
export const billingSdk: BillingSdk = {
  available: false,
  configure: async () => undefined,
  logIn: async () => null,
  logOut: async () => undefined,
  entitlement: async () => null,
  onChange: () => () => undefined,
  offering: async () => null,
  purchase: async () => ({ kind: 'failed', reason: 'unavailable', message: 'Purchases are made in the Tactiqo Android app.' }),
  restore: async () => null,
  manage: async () => {
    await Linking.openURL(PLAY_SUBSCRIPTIONS_URL).catch(() => undefined);
  },
};
