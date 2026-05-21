import { requireSupabase, supabase } from "@/lib/supabase";
import { ProfileRole, ProfileRow } from "@/types/supabase";

export async function getProfile(id: string) {
  if (!supabase) return null;
  const { data, error } = await supabase.from("profiles").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  return data as ProfileRow | null;
}

export async function upsertProfile(input: { id: string; role?: ProfileRole | null; full_name?: string; phone?: string; avatar_url?: string | null }) {
  const client = requireSupabase();
  const { data, error } = await client
    .from("profiles")
    .upsert({
      id: input.id,
      role: input.role ?? null,
      full_name: input.full_name ?? null,
      phone: input.phone ?? null,
      avatar_url: input.avatar_url ?? null
    })
    .select()
    .single();
  if (error) throw error;
  return data as ProfileRow;
}
