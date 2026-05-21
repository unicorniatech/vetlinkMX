import { ComponentProps } from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing } from "@/styles/theme";

type Props = {
  title: string;
  onPress?: () => void;
  variant?: "primary" | "secondary" | "danger";
  icon?: ComponentProps<typeof Ionicons>["name"];
};

export function AppButton({ title, onPress, variant = "primary", icon }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        styles[variant],
        pressed && styles.pressed
      ]}
    >
      {icon ? <Ionicons name={icon} size={18} color={variant === "secondary" ? colors.greenDark : colors.white} /> : null}
      <Text style={[styles.text, variant === "secondary" && styles.secondaryText]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 44,
    borderRadius: 8,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: spacing.sm
  },
  primary: {
    backgroundColor: colors.green
  },
  secondary: {
    backgroundColor: colors.greenSoft,
    borderColor: colors.green,
    borderWidth: 1
  },
  danger: {
    backgroundColor: colors.red
  },
  text: {
    color: colors.white,
    fontWeight: "800",
    fontSize: 15
  },
  secondaryText: {
    color: colors.greenDark
  },
  pressed: {
    opacity: 0.82
  }
});
