import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { getProfile } from "@/services/profilesService";
import { ProfileRow } from "@/types/supabase";

export function useProfile() {
  const { user, isConfigured } = useAuth();
  const [profile, setProfile] = useState<ProfileRow | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isConfigured || !user) {
      setProfile(null);
      return;
    }
    setLoading(true);
    getProfile(user.id).then(setProfile).finally(() => setLoading(false));
  }, [isConfigured, user]);

  return { profile, loading };
}
