/**
 * Canonical origin. The apex 308-redirects to www, so www is the target.
 *
 * Deliberately a hardcoded constant, not an env var: this phase ships with
 * zero environment variables, and a canonical URL that can differ per
 * environment is a canonical URL that will eventually be wrong in production.
 */
export const SITE_URL = "https://www.bootssentinel.ai"
