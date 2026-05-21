import { requireSupabase, supabase } from "@/lib/supabase";
import { MedicalRecordRow, VaccineRow } from "@/types/supabase";

export async function listMedicalRecords(petId: string) {
  if (!supabase) return null;
  const { data, error } = await supabase.from("medical_records").select("*").eq("pet_id", petId).order("record_date", { ascending: false });
  if (error) throw error;
  return data as MedicalRecordRow[];
}

export async function upsertMedicalRecord(input: Partial<MedicalRecordRow> & { pet_id: string; created_by: string; record_type: string; title: string }) {
  const client = requireSupabase();
  const { data, error } = await client.from("medical_records").upsert(input).select().single();
  if (error) throw error;
  return data as MedicalRecordRow;
}

export async function deleteMedicalRecord(id: string) {
  const client = requireSupabase();
  const { error } = await client.from("medical_records").delete().eq("id", id);
  if (error) throw error;
}

export async function listVaccines(petId: string) {
  if (!supabase) return null;
  const { data, error } = await supabase.from("vaccines").select("*").eq("pet_id", petId).order("application_date", { ascending: false });
  if (error) throw error;
  return data as VaccineRow[];
}

export async function upsertVaccine(input: Partial<VaccineRow> & { pet_id: string; vaccine_name: string; species: string }) {
  const client = requireSupabase();
  const { data, error } = await client.from("vaccines").upsert(input).select().single();
  if (error) throw error;
  return data as VaccineRow;
}
