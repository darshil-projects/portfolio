import posthog from 'posthog-js';
import type { ProjectId } from '@/data/projects';

// Product events, named once. Components call track() and never import
// posthog-js themselves. Before PostHog starts (no key, or not on the site's
// own host) a call does nothing. Page views are automatic and not listed.

export type ProjectSurface = 'card' | 'row' | 'showcase';

type Events = {
  /** A project link, and which list it was opened from. */
  project_opened: { project: ProjectId; surface: ProjectSurface };
  /** The Cal.com booking on /contact. */
  booking_opened: undefined;
  /** The contact form, once the message is delivered. */
  contact_message_sent: undefined;
  /** The copy button on a post's code block. */
  code_copied: undefined;
  /** An inline link in prose that leaves the site. */
  outbound_link_opened: { href: string };
};

export function track<E extends keyof Events>(
  event: E,
  ...[properties]: Events[E] extends undefined ? [] : [Events[E]]
) {
  posthog.capture(event, properties);
}
