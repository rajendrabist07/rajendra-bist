import { describe, it, expect } from 'vitest';

/**
 * Reproduction of the regex bug in rajendrabist07/dev-guard-ai:
 * lib/agent/router.ts @ 7bd7b2333d3ef942fc2f3056d2e3eded322df44b (line 48):
 *   /\b(SELECT|INSERT|UPDATE|DELETE|sk_live_|ghp_|jwt|bcrypt|crypto|dangerouslySetInnerHTML|eval\()\b/i.test(diff)
 *
 * Kept as a regression audit until fixed upstream in dev-guard-ai.
 */
const UPSTREAM_SECURITY_DIFF_REGEX =
  /\b(SELECT|INSERT|UPDATE|DELETE|sk_live_|ghp_|jwt|bcrypt|crypto|dangerouslySetInnerHTML|eval\()\b/i;

describe('DevGuard router.ts security-sensitive regex audit', () => {
  it.fails('Bug 1: should NOT classify ordinary lowercase prose ("update", "select") as security-sensitive', () => {
    const benignDiff = '+ // update button label and select default option';
    expect(UPSTREAM_SECURITY_DIFF_REGEX.test(benignDiff)).toBe(false);
  });

  it.fails('Bug 2a: should match Stripe secret key prefix sk_live_ followed by token characters', () => {
    const stripeLeakDiff = '+ const key = "sk_live_51H8xyzSecretToken";';
    expect(UPSTREAM_SECURITY_DIFF_REGEX.test(stripeLeakDiff)).toBe(true);
  });

  it.fails('Bug 2b: should match GitHub PAT prefix ghp_ followed by token characters', () => {
    const githubLeakDiff = '+ const token = "ghp_1234567890abcdef";';
    expect(UPSTREAM_SECURITY_DIFF_REGEX.test(githubLeakDiff)).toBe(true);
  });

  it.fails('Bug 2c: should match eval( followed by a quoted argument', () => {
    const evalDiff = "+ eval('alert(1)');";
    expect(UPSTREAM_SECURITY_DIFF_REGEX.test(evalDiff)).toBe(true);
  });
});
