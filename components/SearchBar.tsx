import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, TextInput, View } from "react-native";
import { colors, spacing } from "@/styles/theme";

type Props = {
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
};

export function SearchBar({ value, onChangeText, placeholder = "Buscar" }: Props) {
  return (
    <View style={styles.wrap}>
      <Ionicons name="search-outline" size={18} color={colors.slateMuted} />
      <TextInput style={styles.input} value={value} onChangeText={onChangeText} placeholder={placeholder} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    minHeight: 46,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    gap: spacing.sm
  },
  input: {
    flex: 1,
    color: colors.slate,
    fontSize: 15
  }
});
