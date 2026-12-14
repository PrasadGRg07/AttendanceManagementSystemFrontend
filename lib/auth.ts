import { DEMO, REMEMBER_KEY, SESSION_KEY } from "./constants";

export interface AuthSession {
  email: string;
  name: string;
  role: "admin";
  signedInAt: string;
  remember: boolean;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(email: string): string | null {
  const trimmed = email.trim();
  if (!trimmed) {
    return "Email address is required.";
  }
  if (!EMAIL_REGEX.test(trimmed)) {
    return "That doesn't look like a valid email address.";
  }
  return null;
}

export function validatePassword(password: string): string | null {
  if (!password) {
    return "Password is required.";
  }
  if (password.length < 6) {
    return "Password must be at least 6 characters.";
  }
  return null;
}

/**
 * Simulate an async sign-in request; replace with a real API call later.
 */
export async function fakeSignIn(
  email: string,
  password: string,
  remember: boolean
): Promise<AuthSession> {
  await new Promise((resolve) => setTimeout(resolve, 850));

  const normalizedEmail = email.trim().toLowerCase();
  if (normalizedEmail !== DEMO.email || password !== DEMO.password) {
    throw new Error("Incorrect email or password. Please try again.");
  }

  return {
    email: normalizedEmail,
    name: "HR Administrator",
    role: "admin",
    signedInAt: new Date().toISOString(),
    remember,
  };
}

export function readStoredSession(): AuthSession | null {
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AuthSession;
  } catch {
    return null;
  }
}

export function writeStoredSession(session: AuthSession): void {
  try {
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch {
    // Ignore storage errors in private mode
  }
}

export function clearStoredSession(): void {
  try {
    window.localStorage.removeItem(SESSION_KEY);
  } catch {
    // Ignore storage errors in private mode
  }
}

export function readRememberedEmail(): string | null {
  try {
    return window.localStorage.getItem(REMEMBER_KEY);
  } catch {
    return null;
  }
}

export function writeRememberedEmail(email: string | null): void {
  try {
    if (email) {
      window.localStorage.setItem(REMEMBER_KEY, email);
    } else {
      window.localStorage.removeItem(REMEMBER_KEY);
    }
  } catch {
    // Ignore storage errors in private mode
  }
}
