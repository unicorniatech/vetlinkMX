import { requireSupabase, supabase } from "@/lib/supabase";
import { MedicalFileCategory, MedicalFileRow } from "@/types/supabase";

export async function listMedicalFiles(petId: string) {
  if (!supabase) return null;
  const { data, error } = await supabase.from("medical_files").select("*").eq("pet_id", petId).order("created_at", { ascending: false });
  if (error) throw error;
  return data as MedicalFileRow[];
}

export async function createMedicalFile(input: {
  pet_id: string;
  clinic_id?: string | null;
  uploaded_by: string;
  bucket: string;
  file_path: string;
  file_type?: string | null;
  file_category: MedicalFileCategory;
  title?: string | null;
  notes?: string | null;
  verification_status?: "owner_declared" | "clinic_verified";
  ai_report_id?: string | null;
}) {
  const client = requireSupabase();
  const { data, error } = await client.from("medical_files").insert(input).select().single();
  if (error) throw error;
  return data as MedicalFileRow;
}

export async function verifyMedicalFile(id: string) {
  const client = requireSupabase();
  const { data, error } = await client
    .from("medical_files")
    .update({ verification_status: "clinic_verified" })
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data as MedicalFileRow;
}
