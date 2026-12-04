// React's <ViewTransition> ships in the canary build the App Router uses;
// its types live in the canary entry.
/// <reference types="react/canary" />

// Every environment variable the site reads. See .env.example.
declare namespace NodeJS {
  interface ProcessEnv {
    /** Canonical origin. Empty means Vercel's production domain (see data/site.ts). */
    readonly NEXT_PUBLIC_SITE_URL?: string;
    /** Set by Vercel: the project's production host, without https://. */
    readonly NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL?: string;
    readonly NEXT_PUBLIC_POSTHOG_KEY?: string;
    readonly NEXT_PUBLIC_POSTHOG_HOST?: string;
    readonly POSTHOG_PERSONAL_API_KEY?: string;
    readonly POSTHOG_PROJECT_ID?: string;
    readonly POSTHOG_HOST?: string;
    readonly SMTP_USER?: string;
    readonly SMTP_PASS?: string;
    readonly CONTACT_TO?: string;
  }
}
