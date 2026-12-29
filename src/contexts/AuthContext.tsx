import type { Session, User } from "@supabase/supabase-js";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { getSupabaseClient } from "../services/supabaseClient";

interface AuthContextValue {
  session: Session | null;
  user: User | null;
  isLoading: boolean;
  error: string | null;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    let receivedAuthEvent = false;
    let unsubscribe: (() => void) | undefined;

    const initializeSession = async () => {
      try {
        const client = getSupabaseClient();
        const { data: { subscription } } = client.auth.onAuthStateChange((_event, nextSession) => {
          receivedAuthEvent = true;
          if (!isMounted) return;

          setSession(nextSession);
          setError(null);
          setIsLoading(false);
        });
        unsubscribe = () => subscription.unsubscribe();

        const { data, error: sessionError } = await client.auth.getSession();
        if (!isMounted || receivedAuthEvent) return;
        if (sessionError) throw sessionError;
        setSession(data.session);
      } catch (cause: unknown) {
        if (!isMounted || receivedAuthEvent) return;
        console.error("[Auth] Gagal memulihkan sesi:", cause);
        setError(cause instanceof Error ? cause.message : "Sesi akun gagal dipulihkan.");
      } finally {
        if (isMounted && !receivedAuthEvent) setIsLoading(false);
      }
    };

    void initializeSession();

    return () => {
      isMounted = false;
      unsubscribe?.();
    };
  }, []);

  const value = useMemo<AuthContextValue>(() => ({
    session,
    user: session?.user ?? null,
    isLoading,
    error,
  }), [error, isLoading, session]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth harus digunakan di dalam AuthProvider.");
  }
  return context;
}
