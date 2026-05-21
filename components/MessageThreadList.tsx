import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { AppCard } from "@/components/AppCard";
import { colors, spacing } from "@/styles/theme";
import { ConversationThreadRow } from "@/types/supabase";

type Props = {
  threads: ConversationThreadRow[];
  basePath: "/owner/messages" | "/clinic/messages";
};

export function MessageThreadList({ threads, basePath }: Props) {
  if (threads.length === 0) {
    return <AppCard><Text style={styles.copy}>No hay conversaciones todavía.</Text></AppCard>;
  }
  return (
    <View style={styles.wrap}>
      {threads.map((thread) => (
        <Link key={thread.id} href={`${basePath}/${thread.id}` as never} asChild>
          <AppCard style={styles.thread}>
            <Text style={styles.title}>{thread.subject || "Conversación veterinaria"}</Text>
            <Text style={styles.copy}>Estado: {thread.status === "open" ? "Abierta" : "Cerrada"}</Text>
            <Text style={styles.copy}>Actualizada: {new Date(thread.updated_at).toLocaleString("es-MX")}</Text>
          </AppCard>
        </Link>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.md },
  thread: { borderRadius: 16 },
  title: { color: colors.slate, fontWeight: "900", fontSize: 17 },
  copy: { color: colors.slateMuted, lineHeight: 22 }
});
