import { requireSupabase, supabase } from "@/lib/supabase";
import { ClinicConnectionRow, PetPassShareRow } from "@/types/supabase";

function randomToken() {
  const bytes = Array.from({ length: 24 }, () => Math.floor(Math.random() * 256));
  return btoa(String.fromCharCode(...bytes)).replace(/[^a-zA-Z0-9]/g, "").slice(0, 32);
}

export async function createPetPassShare(input: { pet_id: string; owner_id: string; target_clinic_id?: string | null }) {
  const client = requireSupabase();
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
  const { data, error } = await client
    .from("petpass_shares")
    .insert({ ...input, share_token: randomToken(), expires_at: expiresAt })
    .select()
    .single();
  if (error) throw error;
  return data as PetPassShareRow;
}

export async function getPetPassByToken(token: string) {
  if (!supabase) return null;
  const { data, error } = await supabase.from("petpass_shares").select("*").eq("share_token", token).maybeSingle();
  if (error) throw error;
  return data as PetPassShareRow | null;
}

export async function acceptPetPassShare(input: { token: string; clinic_id: string }) {
  const client = requireSupabase();
  const share = await getPetPassByToken(input.token);
  if (!share) throw new Error("PetPass no encontrado.");
  const now = new Date().toISOString();
  const { error: shareError } = await client
    .from("petpass_shares")
    .update({ accepted_at: now, target_clinic_id: input.clinic_id })
    .eq("share_token", input.token);
  if (shareError) throw shareError;
  const { data, error } = await client
    .from("clinic_connections")
    .insert({ owner_id: share.owner_id, clinic_id: input.clinic_id, pet_id: share.pet_id, status: "accepted" })
    .select()
    .single();
  if (error) throw error;
  return data as ClinicConnectionRow;
}
