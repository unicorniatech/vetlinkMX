import { StyleSheet, Text, View } from "react-native";
import { speciesLabels } from "@/lib/labels";
import { Species } from "@/types/domain";
import { colors } from "@/styles/theme";

export function SpeciesBadge({ species }: { species: Species }) {
  return (
    <View style={styles.badge}>
      <Text style={styles.text}>{speciesLabels[species]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    backgroundColor: colors.greenSoft,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5
  },
  text: {
    color: colors.greenDark,
    fontSize: 12,
    fontWeight: "900",
    textTransform: "uppercase"
  }
});
