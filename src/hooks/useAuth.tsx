import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { User, Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

// ---------------------------------------------------------------------------
// DEMO MODE — authentication is intentionally bypassed for the stakeholder
// demo. Anyone can sign in with any non-empty ID and password. To restore
// real Supabase authentication, set DEMO_AUTH to false.
// ---------------------------------------------------------------------------
export const DEMO_AUTH = true;
const DEMO_SESSION_KEY = "assetbridge_demo_session";

function buildDemoUser(identifier: string): User {
  return {
    id: "demo-user",
    email: identifier,
    app_metadata: {},
    user_metadata: { full_name: identifier },
    aud: "authenticated",
    created_at: new Date().toISOString(),
  } as unknown as User;
}

type AppRole = "admin" | "moderator" | "user";

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  role: AppRole | null;
  isAdmin: boolean;
  isModerator: boolean;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState<AppRole | null>(null);

  const fetchUserRole = async (userId: string): Promise<AppRole | null> => {
    const { data, error } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", userId)
      .maybeSingle();

    if (error || !data?.role) {
      return null;
    }

    return data.role as AppRole;
  };

  useEffect(() => {
    if (DEMO_AUTH) {
      const saved = localStorage.getItem(DEMO_SESSION_KEY);
      if (saved) {
        setUser(buildDemoUser(saved));
        setRole("admin");
      }
      setLoading(false);
      return;
    }

    let isMounted = true;

    const syncAuthState = async (nextSession: Session | null) => {
      if (!isMounted) return;

      setLoading(true);
      setSession(nextSession);
      setUser(nextSession?.user ?? null);

      if (!nextSession?.user) {
        setRole(null);
        setLoading(false);
        return;
      }

      const nextRole = await fetchUserRole(nextSession.user.id);

      if (!isMounted) return;

      setRole(nextRole);
      setLoading(false);
    };

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, nextSession) => {
        void syncAuthState(nextSession);
      }
    );

    void supabase.auth.getSession().then(({ data: { session } }) => {
      void syncAuthState(session);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const signIn = async (email: string, password: string) => {
    if (DEMO_AUTH) {
      const identifier = email.trim();
      if (!identifier || !password) {
        return { error: new Error("Please enter an ID and a password") };
      }
      setUser(buildDemoUser(identifier));
      setRole("admin");
      setLoading(false);
      localStorage.setItem(DEMO_SESSION_KEY, identifier);
      return { error: null };
    }
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { error: error as Error | null };
  };

  const signUp = async (email: string, password: string, fullName: string) => {
    if (DEMO_AUTH) {
      return signIn(email, password);
    }
    const redirectUrl = `${window.location.origin}/admin`;
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: redirectUrl,
        data: { full_name: fullName }
      }
    });
    return { error: error as Error | null };
  };

  const signOut = async () => {
    if (!DEMO_AUTH) {
      await supabase.auth.signOut();
    }
    localStorage.removeItem(DEMO_SESSION_KEY);
    setUser(null);
    setSession(null);
    setRole(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        loading,
        role,
        isAdmin: role === "admin",
        isModerator: role === "moderator",
        signIn,
        signUp,
        signOut
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
