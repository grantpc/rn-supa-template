# Expo + React Native + Supabase Starter

TypeScript Expo Router starter with:

- Auth (sign up, login, forgot/reset password)
- Deep linking for password recovery
- Session persistence with AsyncStorage
- Light/Dark theme (follows device)
- Form validation (react-hook-form + zod)
- Organized folder structure (components, hooks, lib, supabase)
- Dev ergonomics (keyboard dismissal)

## Tech

- Expo + React Native + Expo Router
- Supabase JS client
- AsyncStorage
- React Hook Form + Zod
- @react-navigation/native (theme provider)

## Folder Structure

├─ app
│ ├─ \_layout.tsx # Expo Router root layout (sets up providers and redirects)
│ ├─ (auth) # Public routes
│ │ ├─ login.tsx
│ │ ├─ signup.tsx
│ │ ├─ forgot-password.tsx
│ │ └─ reset-password.tsx # Handles "update password" after email link
│ ├─ (app) # Private (authed) routes
│ │ └─ index.tsx # Main page after login
│ └─ auth
│ └─ callback.tsx # Deep-link handler for email reset flow
├─ components
│ ├─ Button.tsx
│ ├─ FormTextInput.tsx
│ └─ ErrorMessage.tsx
├─ hooks
│ ├─ useSession.ts # Read-only session hook
│ └─ useAuthRedirect.ts # Redirect based on auth state
├─ lib
│ ├─ supabase.ts # Supabase client with AsyncStorage session
│ ├─ SessionProvider.tsx # Context that watches auth state
│ └─ form.ts # zod + RHF helpers
├─ supabase
│ ├─ queries.ts # Example typed query helpers
│ └─ types.ts # (optional) generated types
├─ env.example # Example env vars
├─ app.config.ts # Expo config (scheme for deep links)
└─ tsconfig.json

## Environment

Create `.env`:
SUPABASE_URL=your_url
SUPABASE_ANON_KEY=your_key

## Configuration

`app.config.ts` reads env and sets deep link scheme:

- `name`, `slug`
- `scheme` (e.g., `rnsupa`)
- `ios.bundleIdentifier`, `android.package`
- `extra.SUPABASE_URL`, `extra.SUPABASE_ANON_KEY`, `extra.PASSWORD_REDIRECT_SCHEME`

**Supabase Auth settings**

- Add redirect URL for recovery:
  - For dev scheme flow: `rnsupa://auth/callback`
  - For web/universal-link flow: `https://yourdomain.com/auth/reset` (and handle inside app/web)

## Install & Run

```bash
npm i
npm start          # choose iOS/Android/Web
# or force tunnel for remote testing:
npx expo start --tunnel

```

### Password Reset Flows

Mobile deep link: Supabase opens rnsupa://auth/callback?type=recovery&..., the app routes to (auth)/reset-password and calls supabase.auth.updateUser({ password }).
Web fallback: If you use a single HTTPS URL, handle /auth/reset in Next.js the same way.

### Theming

Uses useColorScheme() + @react-navigation/native ThemeProvider. Inputs/buttons read from theme colors.

### Keyboard UX

Tap anywhere outside inputs to dismiss

### Creating a New App from This Template

1. Use this template
   On GitHub: Use this template → create new repo
   Or via CLI: npx degit your-user/your-repo my-new-app

2. Rename identifiers
   Update app.config.ts: name, slug, scheme, ios.bundleIdentifier, android.package
   (Optional) npm pkg set name=@your-org/my-new-app

3. Env
   Copy .env.example → .env and fill SUPABASE\_\*
   In Supabase Auth, set redirect URL(s) to match your scheme/https

4. Install
   npm i

5. Run
   npm start (LAN for same Wi-Fi; --tunnel for remote)

6. Dev builds (optional but recommended)
   eas build --profile development --platform ios|android
   Share via TestFlight/APK for smoother remote testing

### Optional: Universal/App Links (Production)

Use a single HTTPS link that opens the app if installed:
iOS: Associated Domains (applinks:yourdomain.com) + apple-app-site-association
Android: Intent filters + /.well-known/assetlinks.json
Handle /auth/reset in both app and web.

# What you’ll change when reusing this template

- **Project identity**: `name`, `slug`, `scheme`, `ios.bundleIdentifier`, `android.package`
- **Env vars**: new project’s Supabase URL & anon key
- **Supabase Auth**: redirect URLs to match your new scheme/https
- **Branding**: replace placeholder logos, icons, splash (Expo assets)
- **EAS project** (if using EAS): run `eas init` in the new repo to create a separate project id

---

# What you need to install on a fresh machine

- **Node.js LTS** (use `nvm`)
- **Expo CLI** (bundled via `npx expo`)
- **iOS/Android toolchains** (only if you’ll run simulators or dev builds):
  - Xcode (macOS) for iOS Simulator
  - Android Studio + SDKs for Android Emulator
- **EAS CLI** (optional): `npm i -g eas-cli`
