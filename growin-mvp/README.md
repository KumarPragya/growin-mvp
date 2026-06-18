# GrowIn — MVP (Auth & Profiles Module)

The fresher's platform to build real experience, find collaborators, and get hired.

This is **Module 1** of the GrowIn MVP: authentication (email OTP) and fresher profiles.

## What's included

- Email OTP login/signup (passwordless, via Supabase Auth)
- 3-step onboarding flow (name to expertise to bio/skills/GitHub)
- Profile dashboard showing your GrowScore, expertise, skills, and bio
- Row-level security so users can only edit their own profile
- Auto-created profile row on signup (via Postgres trigger)
- Protected routes (redirects to login if not authenticated, to onboarding if profile incomplete)

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Set up Supabase

1. Go to your Supabase project's SQL Editor
2. Open `supabase/schema.sql` from this project and run the entire script
3. This creates the `profiles` table, security policies, the auto-profile-creation trigger, and an `avatars` storage bucket

### 3. Configure environment variables

Copy the example file:

```bash
cp .env.local.example .env.local
```

Open `.env.local` and fill in your actual Supabase values (found in Project Settings > API):

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 4. Enable email OTP in Supabase

In your Supabase dashboard: Authentication > Providers > Email — make sure "Email OTP" / magic link is enabled (it is by default). No SMTP setup needed for testing; Supabase sends a limited number of emails for free during development.

### 5. Run the dev server

```bash
npm run dev
```

Visit http://localhost:3000

## Project structure

```
app/
  page.tsx                  -> Landing page
  auth/login/page.tsx       -> Email OTP login
  onboarding/page.tsx       -> 3-step profile setup
  dashboard/page.tsx        -> Profile view (protected)
lib/supabase/
  client.ts                 -> Browser Supabase client
  server.ts                 -> Server Supabase client
  middleware.ts             -> Session refresh + route protection logic
components/
  SignOutButton.tsx
proxy.ts                    -> Next.js request handler (session refresh, redirects)
supabase/
  schema.sql                -> Run this in Supabase SQL Editor
```

## How auth flow works

1. User enters email on `/auth/login` -> Supabase sends a 6-digit OTP
2. User enters OTP -> verified -> session created -> redirected to `/onboarding`
3. A `profiles` row was already auto-created (via DB trigger) when the user first signed up
4. Onboarding fills in `full_name`, `expertise`, `bio`, `skills`, `github_url`, sets `onboarding_complete = true`
5. User lands on `/dashboard` showing their profile + GrowScore (defaults to 500)
6. If a logged-in user with incomplete onboarding visits `/dashboard`, they're redirected back to `/onboarding`

## What's next (not in this module)

- Collaboration engine (post/join projects)
- Portfolio + GitHub integration (auto-pull repos as visual posts)
- GrowScore logic (increase/decrease based on activity)
- Smart feed (expertise-based content)
- AI Health Center (diagnose why a collab post isn't getting interest)

## Notes

- Built with Next.js 16 (App Router, Turbopack), Supabase, Tailwind CSS, TypeScript
- Uses system fonts (no Google Fonts dependency) for fast, dependency-free builds
- The `grow_score` defaults to 500 — logic for increasing/decreasing it comes in a later module
