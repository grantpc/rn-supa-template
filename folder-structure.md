rn-supa-template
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
