import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { colors, spacing } from "@/styles/theme";
import { AppButton } from "./AppButton";

type Props = {
  visible: boolean;
  title: string;
  onClose: () => void;
  onSave: () => void;
  saveLabel?: string;
  children: React.ReactNode;
};

export function RecordEditorModal({ visible, title, onClose, onSave, saveLabel = "Guardar", children }: Props) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.sheet}>
          <View style={styles.head}>
            <Text style={styles.title}>{title}</Text>
            <AppButton title="Cerrar" variant="secondary" icon="close-outline" onPress={onClose} />
          </View>
          <View style={styles.body}>{children}</View>
          <View style={styles.actions}>
            <AppButton title="Cancelar" variant="secondary" onPress={onClose} />
            <AppButton title={saveLabel} icon="save-outline" onPress={onSave} />
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.38)",
    justifyContent: "center",
    padding: spacing.lg
  },
  sheet: {
    width: "100%",
    maxWidth: 760,
    maxHeight: "92%",
    alignSelf: "center",
    backgroundColor: colors.gray,
    borderRadius: 18,
    padding: spacing.lg,
    gap: spacing.md
  },
  head: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: spacing.md
  },
  title: {
    color: colors.slate,
    fontSize: 22,
    fontWeight: "900"
  },
  body: {
    gap: spacing.md
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: spacing.sm,
    flexWrap: "wrap"
  }
});
