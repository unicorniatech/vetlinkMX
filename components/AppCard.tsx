import { PropsWithChildren } from "react";
import { Pressable, PressableProps, StyleProp, StyleSheet, ViewStyle } from "react-native";
import { colors, spacing } from "@/styles/theme";

type Props = PropsWithChildren<
  PressableProps & {
    style?: StyleProp<ViewStyle>;
  }
>;

export function AppCard({ children, style, disabled, ...pressableProps }: Props) {
  return (
    <Pressable
      disabled={disabled}
      {...pressableProps}
      style={({ pressed }) => [styles.card, style, pressed && !disabled && styles.pressed]}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderColor: colors.line,
    borderWidth: 1,
    borderRadius: 8,
    padding: spacing.lg,
    gap: spacing.sm
  },
  pressed: {
    opacity: 0.86,
    transform: [{ scale: 0.995 }]
  }
});
