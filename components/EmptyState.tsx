import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { colors, spacing } from "@/styles/theme";
import { AppButton } from "./AppButton";

type Props = {
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function EmptyState({ title, message, actionLabel, onAction }: Props) {
  return (
    <View style={styles.wrap}>
      <View style={styles.icon}><Ionicons name="folder-open-outline" size={24} color={colors.greenDark} /></View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {actionLabel ? <AppButton title={actionLabel} icon="add-outline" onPress={onAction} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.line,
    padding: spacing.xl,
    alignItems: "center",
    gap: spacing.sm
  },
  icon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.greenSoft,
    alignItems: "center",
    justifyContent: "center"
  },
  title: {
    color: colors.slate,
    fontSize: 18,
    fontWeight: "900",
    textAlign: "center"
  },
  message: {
    color: colors.slateMuted,
    lineHeight: 22,
    textAlign: "center"
  }
});
