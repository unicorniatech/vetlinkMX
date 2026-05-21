import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { colors, spacing } from "@/styles/theme";
import { AppButton } from "./AppButton";

type Props = {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export function ConfirmDialog({ visible, title, message, confirmLabel = "Eliminar", onConfirm, onCancel }: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <Pressable style={styles.backdrop} onPress={onCancel}>
        <Pressable style={styles.dialog}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
          <View style={styles.actions}>
            <AppButton title="Cancelar" variant="secondary" onPress={onCancel} />
            <AppButton title={confirmLabel} variant="danger" onPress={onConfirm} />
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.36)",
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.lg
  },
  dialog: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: spacing.lg,
    gap: spacing.md
  },
  title: {
    color: colors.slate,
    fontSize: 20,
    fontWeight: "900"
  },
  message: {
    color: colors.slateMuted,
    lineHeight: 22
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: spacing.sm,
    flexWrap: "wrap"
  }
});
