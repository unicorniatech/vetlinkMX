import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet } from "react-native";
import { colors } from "@/styles/theme";

type Props = {
  onPress: () => void;
};

export function FloatingActionButton({ onPress }: Props) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.fab}>
      <Ionicons name="add" size={28} color={colors.white} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: "absolute",
    right: 20,
    bottom: 20,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: colors.green,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: colors.slate,
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 4
  }
});
