import { router, useSegments } from "expo-router";
import React, { createContext, PropsWithChildren, useContext, useEffect, useMemo, useState } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import { ProfileRole } from "@/types/supabase";
import { getProfile, upsertProfile } from "@/services/profilesService";

type AuthContextValue = {
  user: User | null;
  session: Session | null;
  role: ProfileRole | null;
  loading: boolean;
  isConfigured: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, fullName: string) => Promise<void>;
  signOut: () => Promise<void>;
  setRole: (role: ProfileRole) => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<Session | null>(null);
  const [role, setRoleState] = useState<ProfileRole | null>(null);
  const [loading, setLoading] = useState(isSupabaseConfigured);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      if (data.session?.user) {
        loadRole(data.session.user.id);
      } else {
        setLoading(false);
      }
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      if (nextSession?.user) {
        loadRole(nextSession.user.id);
      } else {
        setRoleState(null);
        setLoading(false);
      }
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  async function loadRole(userId: string) {
    try {
      const profile = await getProfile(userId);
      setRoleState(profile?.role ?? null);
    } finally {
      setLoading(false);
    }
  }

  const value = useMemo<AuthContextValue>(() => ({
    user: session?.user ?? null,
    session,
    role,
    loading,
    isConfigured: isSupabaseConfigured,
    signIn: async (email, password) => {
      if (!supabase) throw new Error("Supabase no está configurado.");
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
    },
    signUp: async (email, password, fullName) => {
      if (!supabase) throw new Error("Supabase no está configurado.");
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName } }
      });
      if (error) throw error;
      if (data.user) {
        await upsertProfile({ id: data.user.id, full_name: fullName, role: null });
      }
    },
    signOut: async () => {
      if (!supabase) return;
      await supabase.auth.signOut();
      setSession(null);
      setRoleState(null);
    },
    setRole: async (nextRole) => {
      if (!session?.user) throw new Error("Inicia sesión antes de elegir un rol.");
      await upsertProfile({ id: session.user.id, role: nextRole, full_name: session.user.user_metadata.full_name ?? session.user.email ?? "" });
      setRoleState(nextRole);
    }
  }), [loading, role, session]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth debe usarse dentro de AuthProvider.");
  return context;
}

export function AuthGate({ children }: PropsWithChildren) {
  const auth = useAuth();
  const segments = useSegments();

  useEffect(() => {
    if (!auth.isConfigured || auth.loading) return;
    const segmentList = segments as unknown as string[];
    const root = segmentList[0];
    const isAuthRoute = root === "auth";
    const isRoleRoute = root === "onboarding" && segmentList[1] === "role";
    if (!auth.user && !isAuthRoute) {
      router.replace("/auth/login" as never);
      return;
    }
    if (auth.user && !auth.role && !isRoleRoute && !isAuthRoute) {
      router.replace("/onboarding/role" as never);
      return;
    }
    if (auth.user && auth.role && (isAuthRoute || isRoleRoute)) {
      router.replace(auth.role === "pet_owner" ? "/owner" : "/clinic");
    }
  }, [auth.isConfigured, auth.loading, auth.role, auth.user, segments]);

  return <>{children}</>;
}
