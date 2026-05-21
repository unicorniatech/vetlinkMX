import { StyleSheet, Text, View } from "react-native";
import { formatLabel } from "@/lib/labels";
import { colors } from "@/styles/theme";
import { UrgencyLevel, VerificationStatus } from "@/types/domain";

type Props = {
  label: string | VerificationStatus | UrgencyLevel;
  tone?: "green" | "gray" | "orange" | "red" | "blue";
};

export function StatusBadge({ label, tone }: Props) {
  const resolvedTone =
    tone ??
    (label === "clinic-verified"
      ? "green"
      : label === "owner-declared"
        ? "blue"
        : label === "Emergency"
          ? "red"
          : label === "Priority"
            ? "orange"
            : "gray");
  return (
    <View style={[styles.badge, styles[resolvedTone]]}>
      <Text style={[styles.text, styles[`${resolvedTone}Text` as const]]}>{formatLabel(label)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: "flex-start",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5
  },
  text: {
    fontSize: 12,
    fontWeight: "800"
  },
  green: { backgroundColor: colors.greenSoft },
  greenText: { color: colors.greenDark },
  gray: { backgroundColor: colors.gray },
  grayText: { color: colors.slateMuted },
  orange: { backgroundColor: "#FFF1E7" },
  orangeText: { color: colors.orange },
  red: { backgroundColor: "#FEE2E2" },
  redText: { color: colors.red },
  blue: { backgroundColor: colors.blueSoft },
  blueText: { color: "#2563EB" }
});
