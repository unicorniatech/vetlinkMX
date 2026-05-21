import { useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";
import { AppButton } from "@/components/AppButton";
import { AttachmentPicker } from "@/components/AttachmentPicker";
import { colors, spacing } from "@/styles/theme";
import { UploadableFile } from "@/services/storageService";

type Props = {
  onSend: (body: string, attachment?: UploadableFile) => Promise<void> | void;
};

export function MessageComposer({ onSend }: Props) {
  const [body, setBody] = useState("");
  const [attachment, setAttachment] = useState<UploadableFile | undefined>();
  const [sending, setSending] = useState(false);

  async function submit() {
    if (!body.trim() && !attachment) return;
    setSending(true);
    try {
      await onSend(body.trim(), attachment);
      setBody("");
      setAttachment(undefined);
    } finally {
      setSending(false);
    }
  }

  return (
    <View style={styles.wrap}>
      <TextInput style={styles.input} value={body} onChangeText={setBody} placeholder="Escribe un mensaje" multiline />
      <View style={styles.actions}>
        <AttachmentPicker onPick={setAttachment} />
        <AppButton title={sending ? "Enviando..." : "Enviar"} icon="send-outline" onPress={submit} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { backgroundColor: colors.white, borderRadius: 16, borderWidth: 1, borderColor: colors.line, padding: spacing.md, gap: spacing.sm },
  input: { minHeight: 70, color: colors.slate, textAlignVertical: "top" },
  actions: { flexDirection: "row", justifyContent: "flex-end", gap: spacing.sm, flexWrap: "wrap" }
});
