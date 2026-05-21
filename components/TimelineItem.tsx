import { StyleSheet, Text, View } from "react-native";
import { colors, spacing } from "@/styles/theme";
import { VisitRecord } from "@/types/domain";
import { StatusBadge } from "./StatusBadge";

export function TimelineItem({ item }: { item: VisitRecord }) {
  return (
    <View style={styles.wrap}>
      <View style={styles.dot} />
      <View style={styles.body}>
        <Text style={styles.date}>{item.date}</Text>
        <Text style={styles.reason}>{item.reason}</Text>
        <Text style={styles.notes}>{item.notes || "Sin notas adicionales"}</Text>
        <StatusBadge label={item.verificationStatus} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: "row",
    gap: spacing.md
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.green,
    marginTop: 6
  },
  body: {
    flex: 1,
    borderLeftWidth: 1,
    borderLeftColor: colors.line,
    paddingLeft: spacing.md,
    paddingBottom: spacing.lg,
    gap: 5
  },
  date: {
    color: colors.slateMuted,
    fontWeight: "700",
    fontSize: 12
  },
  reason: {
    color: colors.slate,
    fontWeight: "900",
    fontSize: 16
  },
  notes: {
    color: colors.slateMuted,
    lineHeight: 21
  }
});
