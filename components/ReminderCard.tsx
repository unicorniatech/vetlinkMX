import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing } from "@/styles/theme";
import { AppCard } from "./AppCard";

type Props = {
  title: string;
  dueDate: string;
  type: "vaccine" | "medicine" | "follow-up";
};

export function ReminderCard({ title, dueDate, type }: Props) {
  const icon = type === "vaccine" ? "medical-outline" : type === "medicine" ? "timer-outline" : "calendar-outline";
  return (
    <AppCard style={styles.card}>
      <View style={styles.icon}>
        <Ionicons name={icon} size={20} color={colors.greenDark} />
      </View>
      <View style={styles.flex}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.copy}>Fecha: {dueDate}</Text>
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center"
  },
  icon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.greenSoft,
    alignItems: "center",
    justifyContent: "center"
  },
  flex: {
    flex: 1,
    gap: 3,
    marginLeft: spacing.sm
  },
  title: {
    color: colors.slate,
    fontWeight: "900"
  },
  copy: {
    color: colors.slateMuted
  }
});
