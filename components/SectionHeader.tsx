import { StyleSheet, Text, View } from "react-native";
import { colors, typography } from "@/styles/theme";

type Props = {
  title: string;
  subtitle?: string;
};

export function SectionHeader({ title, subtitle }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: 4
  },
  title: {
    color: colors.slate,
    fontSize: typography.h1,
    fontWeight: "900"
  },
  subtitle: {
    color: colors.slateMuted,
    fontSize: typography.body,
    lineHeight: 22
  }
});
