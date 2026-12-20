import { PRODUCTION_DOMAIN, SITE } from '@/data/site';

const site = new URL(SITE.url);
const publicHosts = [PRODUCTION_DOMAIN, `www.${PRODUCTION_DOMAIN}`];

// The apex redirects to www. Keep explicit local and staging overrides isolated.
export const analyticsHosts = publicHosts.includes(site.host) ? publicHosts : [site.host];
