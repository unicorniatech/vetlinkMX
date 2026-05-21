import { useEffect, useState } from "react";
import { Text } from "react-native";
import { AppShell } from "@/components/AppShell";
import { MessageThreadList } from "@/components/MessageThreadList";
import { useAuth } from "@/hooks/useAuth";
import { getMyClinic } from "@/services/clinicsService";
import { listThreadsForClinic } from "@/services/messagingService";
import { ConversationThreadRow } from "@/types/supabase";

export default function ClinicMessagesScreen() {
  const { user, isConfigured } = useAuth();
  const [threads, setThreads] = useState<ConversationThreadRow[]>([]);
  useEffect(() => {
    if (!isConfigured || !user) return;
    getMyClinic(user.id).then(async (clinic) => clinic && setThreads((await listThreadsForClinic(clinic.id)) ?? [])).catch(() => undefined);
  }, [isConfigured, user]);
  return (
    <AppShell title="Mensajes" subtitle="Conversaciones con tutores conectados.">
      {!isConfigured ? <Text>Configura Supabase para activar mensajería real.</Text> : <MessageThreadList threads={threads} basePath="/clinic/messages" />}
    </AppShell>
  );
}
