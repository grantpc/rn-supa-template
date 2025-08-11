import 'dotenv/config';
import { ExpoConfig } from 'expo/config';

const config: ExpoConfig = {
  name: 'RN Supabase Template',
  slug: 'rn-supa-template',
  scheme: 'rnsupa', // used for deep linking (e.g., rnsupa://auth/callback)
  extra: {
    SUPABASE_URL: process.env.SUPABASE_URL,
    SUPABASE_ANON_KEY: process.env.SUPABASE_ANON_KEY,
    PASSWORD_REDIRECT_SCHEME: 'rnsupa://auth/callback',
  },
  ios: { bundleIdentifier: 'com.yourco.rnsupatemplate' },
  android: { package: 'com.yourco.rnsupatemplate' },
  experiments: { typedRoutes: true },
};

export default config;
