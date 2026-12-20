import posthog from 'posthog-js';
import { analyticsHosts } from '@/lib/analytics-hosts';

// PostHog page analytics. Runs before the app is interactive, records a
// pageview on every navigation and reports uncaught browser errors. Starts
// only on the site's own host, so local visits never reach the public
// footer stats (set NEXT_PUBLIC_SITE_URL=http://localhost:3000 to test
// locally). Off until NEXT_PUBLIC_POSTHOG_KEY is set (see .env.example).
// The footer reads these events back through the PostHog API
// (lib/analytics.ts).
const key = process.env.NEXT_PUBLIC_POSTHOG_KEY?.trim();

if (key && analyticsHosts.includes(window.location.host)) {
  posthog.init(key, {
    api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim() || 'https://eu.i.posthog.com',
    defaults: '2026-08-30',
    capture_exceptions: true,
    person_profiles: 'identified_only',
  });
}
