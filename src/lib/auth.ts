import type { Result, SessionUser, StoredUser } from "@/types";
import { readJSON, writeJSON } from "@/lib/storage";

/**
 * DEMO AUTHENTICATION ONLY.
 * Users and the session live in localStorage and the "hash" is just base64 encoding.
 * This is NOT secure and must never be used in production.
 */
const USERS_KEY = "volta.users";
const SESSION_KEY = "volta.session";
const SESSION_EVENT = "volta:session";

export const DEMO_ACCOUNT = { name: "Demo Shopper", email: "demo@volta.store", password: "Demo1234" };

const encode = (password: string) => btoa(encodeURIComponent(password));

const demoUser: StoredUser = {
  id: "demo-user",
  name: DEMO_ACCOUNT.name,
  email: DEMO_ACCOUNT.email,
  passwordHash: encode(DEMO_ACCOUNT.password),
};

function getUsers(): StoredUser[] {
  return [demoUser, ...readJSON<StoredUser[]>(USERS_KEY, [])];
}

function startSession(user: StoredUser): SessionUser {
  const session: SessionUser = { id: user.id, name: user.name, email: user.email };
  writeJSON(SESSION_KEY, session);
  window.dispatchEvent(new Event(SESSION_EVENT));
  return session;
}

export function registerUser(input: { name: string; email: string; password: string }): Result<SessionUser> {
  const email = input.email.trim().toLowerCase();
  if (getUsers().some((u) => u.email === email)) {
    return { ok: false, error: "An account with this email already exists. Sign in instead." };
  }
  const user: StoredUser = {
    id: `u_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`,
    name: input.name.trim(),
    email,
    passwordHash: encode(input.password),
  };
  writeJSON(USERS_KEY, [...readJSON<StoredUser[]>(USERS_KEY, []), user]);
  return { ok: true, data: { id: user.id, name: user.name, email: user.email } };
}

export function loginUser(emailInput: string, password: string): Result<SessionUser> {
  const email = emailInput.trim().toLowerCase();
  const user = getUsers().find((u) => u.email === email && u.passwordHash === encode(password));
  if (!user) return { ok: false, error: "Email or password is incorrect. Check both and try again." };
  return { ok: true, data: startSession(user) };
}

export function logoutUser(): void {
  localStorage.removeItem(SESSION_KEY);
  window.dispatchEvent(new Event(SESSION_EVENT));
}

/* External-store helpers used by hooks/useSession.ts */
export function subscribeSession(callback: () => void): () => void {
  window.addEventListener(SESSION_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(SESSION_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function getSessionSnapshot(): string | null {
  try {
    return localStorage.getItem(SESSION_KEY);
  } catch {
    return null;
  }
}

export function parseSession(raw: string | null): SessionUser | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as SessionUser;
  } catch {
    return null;
  }
}
