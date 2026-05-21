import { useEffect, useState } from "react";
import { Text } from "react-native";
import { AppShell } from "@/components/AppShell";
import { MessageThreadList } from "@/components/MessageThreadList";
import { useAuth } from "@/hooks/useAuth";
import { listThreadsForOwner } from "@/services/messagingService";
import { ConversationThreadRow } from "@/types/supabase";

export default function OwnerMessagesScreen() {
  const { user, isConfigured } = useAuth();
  const [threads, setThreads] = useState<ConversationThreadRow[]>([]);
  useEffect(() => {
    if (!isConfigured || !user) return;
    listThreadsForOwner(user.id).then((data) => setThreads(data ?? [])).catch(() => undefined);
  }, [isConfigured, user]);
  return (
    <AppShell title="Mensajes" subtitle="Comunicación con clínicas conectadas sobre tus pacientes.">
      {!isConfigured ? <Text>Configura Supabase para activar mensajería real.</Text> : <MessageThreadList threads={threads} basePath="/owner/messages" />}
    </AppShell>
  );
}
