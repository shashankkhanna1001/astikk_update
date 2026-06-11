export type Session = { userId: string; username: string };
const KEY = "astik_session";

export function getSession(): Session | null {
  if (typeof localStorage === "undefined") return null;
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}
export function setSession(s: Session) {
  if (typeof localStorage !== "undefined") localStorage.setItem(KEY, JSON.stringify(s));
}
export function clearSession() {
  if (typeof localStorage !== "undefined") localStorage.removeItem(KEY);
}
