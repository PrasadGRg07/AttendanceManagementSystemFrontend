"use client";

import { useCallback, useEffect, useState } from "react";
import {
  clearStoredSession,
  readRememberedEmail,
  readStoredSession,
  writeRememberedEmail,
  writeStoredSession,
  type AuthSession,
} from "@/lib/auth";

export function useSession() {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [rememberedEmail, setRememberedEmail] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const storedSession = readStoredSession();
    const storedEmail = readRememberedEmail();
    // Hydrate client session from localStorage after mount
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSession(storedSession);
    setRememberedEmail(storedEmail);
    setReady(true);
  }, []);

  const saveSession = useCallback(
    (nextSession: AuthSession, remember: boolean) => {
      writeStoredSession(nextSession);
      writeRememberedEmail(remember ? nextSession.email : null);
      setSession(nextSession);
      setRememberedEmail(remember ? nextSession.email : null);
    },
    []
  );

  const clearSession = useCallback(() => {
    clearStoredSession();
    setSession(null);
  }, []);

  return {
    session,
    rememberedEmail,
    ready,
    saveSession,
    clearSession,
  };
}
