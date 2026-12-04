import posthog from 'posthog-js';

// PostHog page analytics. Runs before the app is interactive and records a
// pageview on every navigation. The footer's stats read these events back
// through the PostHog API (lib/analytics.ts).
const key = process.env.NEXT_PUBLIC_POSTHOG_KEY?.trim();
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim();

if (key && host) {
  posthog.init(key, {
    api_host: host,
    defaults: '2026-08-30',
    capture_exceptions: true,
    person_profiles: 'identified_only',
    debug: process.env.NODE_ENV === 'development',
  });
} else if (process.env.NODE_ENV === 'development') {
  const variable = key ? 'NEXT_PUBLIC_POSTHOG_HOST' : 'NEXT_PUBLIC_POSTHOG_KEY';
  console.error(
    `${variable} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${variable} is configured`,
  );
}
