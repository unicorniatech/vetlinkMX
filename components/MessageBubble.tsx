import { StyleSheet, Text, View } from "react-native";
import { colors, spacing } from "@/styles/theme";
import { MessageRow } from "@/types/supabase";

export function MessageBubble({ message, mine }: { message: MessageRow; mine: boolean }) {
  return (
    <View style={[styles.bubble, mine ? styles.mine : styles.theirs]}>
      <Text style={[styles.body, mine && styles.mineText]}>{message.body}</Text>
      {message.attachment_url ? <Text style={[styles.attachment, mine && styles.mineText]}>Adjunto: {message.attachment_type ?? "archivo"}</Text> : null}
      <Text style={[styles.date, mine && styles.mineText]}>{new Date(message.created_at).toLocaleString("es-MX")}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: { maxWidth: "82%", borderRadius: 16, padding: spacing.md, gap: 4 },
  mine: { alignSelf: "flex-end", backgroundColor: colors.green },
  theirs: { alignSelf: "flex-start", backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line },
  body: { color: colors.slate, lineHeight: 22 },
  mineText: { color: colors.white },
  attachment: { fontWeight: "900" },
  date: { fontSize: 11, color: colors.slateMuted }
});
