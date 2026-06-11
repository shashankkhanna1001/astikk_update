// Shared in-memory store for WebAuthn demo.
// NOTE: Resets on serverless cold starts; persistence is out of scope for this demo
// (matches the original Express `userStore`/`challengeStore` from the source repo).
type Passkey = unknown;

interface User {
  id: string;
  username: string;
  password: string;
  passkey?: Passkey;
}

const g = globalThis as unknown as {
  __astik_users?: Record<string, User>;
  __astik_challenges?: Record<string, string>;
};

if (!g.__astik_users) g.__astik_users = {};
if (!g.__astik_challenges) g.__astik_challenges = {};

export const userStore = g.__astik_users;
export const challengeStore = g.__astik_challenges;
export type { User };
