import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { View } from "react-native";
import { AppShell } from "@/components/AppShell";
import { LinkedPetContextCard } from "@/components/LinkedPetContextCard";
import { MessageBubble } from "@/components/MessageBubble";
import { MessageComposer } from "@/components/MessageComposer";
import { useAuth } from "@/hooks/useAuth";
import { getThread, listMessages, sendMessage } from "@/services/messagingService";
import { uploadChatAttachment } from "@/services/storageService";
import { ConversationThreadRow, MessageRow } from "@/types/supabase";

export default function OwnerMessageThreadScreen() {
  const { threadId } = useLocalSearchParams<{ threadId: string }>();
  const { user } = useAuth();
  const [thread, setThread] = useState<ConversationThreadRow | null>(null);
  const [messages, setMessages] = useState<MessageRow[]>([]);
  useEffect(() => {
    getThread(threadId).then(setThread).catch(() => undefined);
    listMessages(threadId).then((data) => setMessages(data ?? [])).catch(() => undefined);
  }, [threadId]);
  return (
    <AppShell title="Conversación" subtitle="Mensajes con la clínica.">
      <LinkedPetContextCard subject={thread?.subject} />
      <View style={{ gap: 10 }}>{messages.map((message) => <MessageBubble key={message.id} message={message} mine={message.sender_id === user?.id} />)}</View>
      <MessageComposer onSend={async (body, attachment) => {
        if (!user) return;
        let attachmentUrl: string | undefined;
        if (attachment) attachmentUrl = await uploadChatAttachment(threadId, attachment).catch(() => attachment.uri ?? undefined);
        const saved = await sendMessage({ thread_id: threadId, sender_id: user.id, body, attachment_url: attachmentUrl, attachment_type: attachment?.mimeType });
        setMessages((current) => [...current, saved]);
      }} />
    </AppShell>
  );
}
