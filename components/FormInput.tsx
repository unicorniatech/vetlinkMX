import { StyleSheet, Text, TextInput, TextInputProps, View } from "react-native";
import { colors, globalStyles, spacing } from "@/styles/theme";

type Props = TextInputProps & {
  label: string;
  error?: string;
};

export function FormInput({ label, error, style, ...props }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={globalStyles.label}>{label}</Text>
      <TextInput style={[globalStyles.input, style]} placeholderTextColor={colors.slateMuted} {...props} />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.xs
  },
  error: {
    color: colors.red,
    fontSize: 12,
    fontWeight: "700"
  }
});
