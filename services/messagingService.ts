import { requireSupabase, supabase } from "@/lib/supabase";
import { ConversationThreadRow, MessageRow } from "@/types/supabase";

export async function listThreadsForOwner(ownerId: string) {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("conversation_threads")
    .select("*")
    .eq("owner_id", ownerId)
    .order("updated_at", { ascending: false });
  if (error) throw error;
  return data as ConversationThreadRow[];
}

export async function listThreadsForClinic(clinicId: string) {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("conversation_threads")
    .select("*")
    .eq("clinic_id", clinicId)
    .order("updated_at", { ascending: false });
  if (error) throw error;
  return data as ConversationThreadRow[];
}

export async function getThread(threadId: string) {
  if (!supabase) return null;
  const { data, error } = await supabase.from("conversation_threads").select("*").eq("id", threadId).maybeSingle();
  if (error) throw error;
  return data as ConversationThreadRow | null;
}

export async function createThread(input: {
  pet_id?: string | null;
  clinic_id: string;
  owner_id: string;
  veterinarian_id?: string | null;
  subject?: string | null;
}) {
  const client = requireSupabase();
  const { data, error } = await client.from("conversation_threads").insert(input).select().single();
  if (error) throw error;
  return data as ConversationThreadRow;
}

export async function listMessages(threadId: string) {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("messages")
    .select("*")
    .eq("thread_id", threadId)
    .order("created_at", { ascending: true });
  if (error) throw error;
  return data as MessageRow[];
}

export async function sendMessage(input: {
  thread_id: string;
  sender_id: string;
  body: string;
  attachment_url?: string | null;
  attachment_type?: string | null;
}) {
  const client = requireSupabase();
  const { data, error } = await client.from("messages").insert(input).select().single();
  if (error) throw error;
  await client.from("conversation_threads").update({ updated_at: new Date().toISOString() }).eq("id", input.thread_id);
  return data as MessageRow;
}

export async function countUnreadMessagesForUser(profileId: string) {
  if (!supabase) return 0;
  const { data, error } = await supabase
    .from("messages")
    .select("id, conversation_threads!inner(owner_id, clinic_id)")
    .is("read_at", null)
    .neq("sender_id", profileId);
  if (error) return 0;
  return data?.length ?? 0;
}
