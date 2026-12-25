/**
 * OWASP SAMM release whose question text this build carries (see
 * `__tests__/fixtures/samm-2.2.0.json`). Answers are stored by position
 * (`question1`…`question90`), so the version is informational: it tells a reader
 * which wording the answers were given against.
 */
export const SAMM_VERSION = '2.2.0';

/** Field written into saved assessment files. */
export const SAMM_VERSION_KEY = 'SAMM Version';

/** Returns a copy of an assessment state stamped with the SAMM version it was answered against. */
export function stampVersion<T extends Record<string, unknown>>(state: T): T & { 'SAMM Version': string } {
    return { ...state, [SAMM_VERSION_KEY]: SAMM_VERSION };
}
