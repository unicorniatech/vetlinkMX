import { requireSupabase, supabase } from "@/lib/supabase";
import { AIReportRow } from "@/types/supabase";

export async function listAIReports(petId: string) {
  if (!supabase) return null;
  const { data, error } = await supabase.from("ai_reports").select("*").eq("pet_id", petId).order("created_at", { ascending: false });
  if (error) throw error;
  return data as AIReportRow[];
}

export async function createAIReport(input: Omit<AIReportRow, "id" | "created_at">) {
  const client = requireSupabase();
  const { data, error } = await client.from("ai_reports").insert(input).select().single();
  if (error) throw error;
  return data as AIReportRow;
}

export async function markAIReportReviewed(id: string, reviewedBy: string) {
  const client = requireSupabase();
  const { data, error } = await client
    .from("ai_reports")
    .update({ reviewed_at: new Date().toISOString(), reviewed_by: reviewedBy })
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data as AIReportRow;
}
