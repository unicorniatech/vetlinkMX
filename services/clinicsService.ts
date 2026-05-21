import { requireSupabase, supabase } from "@/lib/supabase";
import { ClinicConnectionRow, ClinicFeedbackRow, ClinicRow, ClinicServiceRow } from "@/types/supabase";

export async function listClinics() {
  if (!supabase) return null;
  const { data, error } = await supabase.from("clinics").select("*").order("name");
  if (error) throw error;
  return data as ClinicRow[];
}

export async function getMyClinic(ownerId: string) {
  if (!supabase) return null;
  const { data, error } = await supabase.from("clinics").select("*").eq("owner_id", ownerId).maybeSingle();
  if (error) throw error;
  return data as ClinicRow | null;
}

export async function upsertClinic(input: Partial<ClinicRow> & { owner_id: string; name: string }) {
  const client = requireSupabase();
  const { data, error } = await client.from("clinics").upsert(input).select().single();
  if (error) throw error;
  return data as ClinicRow;
}

export async function listClinicServices(clinicId: string) {
  if (!supabase) return null;
  const { data, error } = await supabase.from("clinic_services").select("*").eq("clinic_id", clinicId).order("name");
  if (error) throw error;
  return data as ClinicServiceRow[];
}

export async function upsertClinicService(input: Partial<ClinicServiceRow> & { clinic_id: string; name: string }) {
  const client = requireSupabase();
  const { data, error } = await client.from("clinic_services").upsert(input).select().single();
  if (error) throw error;
  return data as ClinicServiceRow;
}

export async function deleteClinicService(id: string) {
  const client = requireSupabase();
  const { error } = await client.from("clinic_services").delete().eq("id", id);
  if (error) throw error;
}

export async function listClinicFeedback(clinicId: string) {
  if (!supabase) return null;
  const { data, error } = await supabase.from("clinic_feedback").select("*").eq("clinic_id", clinicId).order("created_at", { ascending: false });
  if (error) throw error;
  return data as ClinicFeedbackRow[];
}

export async function listClinicConnections(clinicId: string) {
  if (!supabase) return null;
  const { data, error } = await supabase.from("clinic_connections").select("*").eq("clinic_id", clinicId).order("created_at", { ascending: false });
  if (error) throw error;
  return data as ClinicConnectionRow[];
}

export async function requestClinicConnection(input: { owner_id: string; clinic_id: string; pet_id?: string | null }) {
  const client = requireSupabase();
  const { data, error } = await client.from("clinic_connections").insert({ ...input, status: "pending" }).select().single();
  if (error) throw error;
  return data as ClinicConnectionRow;
}
