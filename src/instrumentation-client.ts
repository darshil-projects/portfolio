import posthog from 'posthog-js';

// PostHog page analytics. Runs before the app is interactive and records a
// pageview on every navigation. Off until NEXT_PUBLIC_POSTHOG_KEY is set
// (see .env.example). The footer's stats read these events back through
// the PostHog API (lib/analytics.ts).
const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;

if (key) {
  posthog.init(key, {
    api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST ?? 'https://us.i.posthog.com',
    defaults: '2025-05-24',
    person_profiles: 'identified_only',
  });
}
