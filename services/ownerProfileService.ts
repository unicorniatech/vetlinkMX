import { requireSupabase, supabase } from "@/lib/supabase";
import { ClinicConnectionRow, PetOwnerProfileRow } from "@/types/supabase";

export async function getOwnerProfile(profileId: string) {
  if (!supabase) return null;
  const { data, error } = await supabase.from("pet_owner_profiles").select("*").eq("profile_id", profileId).maybeSingle();
  if (error) throw error;
  return data as PetOwnerProfileRow | null;
}

export async function upsertOwnerProfile(input: Partial<PetOwnerProfileRow> & { profile_id: string }) {
  const client = requireSupabase();
  const { data, error } = await client
    .from("pet_owner_profiles")
    .upsert({ ...input, updated_at: new Date().toISOString() }, { onConflict: "profile_id" })
    .select()
    .single();
  if (error) throw error;
  return data as PetOwnerProfileRow;
}

export async function listOwnerConnections(ownerId: string) {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("clinic_connections")
    .select("*")
    .eq("owner_id", ownerId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data as ClinicConnectionRow[];
}
