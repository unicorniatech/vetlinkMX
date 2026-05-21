import { PropsWithChildren } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { colors, globalStyles, spacing } from "@/styles/theme";
import { RoleSwitcher } from "./RoleSwitcher";

type Props = PropsWithChildren<{
  title: string;
  subtitle?: string;
  showRoleSwitcher?: boolean;
}>;

export function AppShell({ title, subtitle, showRoleSwitcher = true, children }: Props) {
  return (
    <ScrollView style={globalStyles.screen} contentContainerStyle={globalStyles.content}>
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={styles.kicker}>VetLink MX</Text>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
        {showRoleSwitcher ? <RoleSwitcher /> : null}
      </View>
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.white,
    borderColor: colors.line,
    borderWidth: 1,
    borderRadius: 16,
    padding: spacing.lg,
    gap: spacing.md,
    flexDirection: "row",
    justifyContent: "space-between",
    flexWrap: "wrap"
  },
  headerText: {
    flex: 1,
    minWidth: 260,
    gap: 4
  },
  kicker: {
    color: colors.greenDark,
    fontWeight: "900",
    fontSize: 12,
    textTransform: "uppercase"
  },
  title: {
    color: colors.slate,
    fontWeight: "900",
    fontSize: 30,
    lineHeight: 36
  },
  subtitle: {
    color: colors.slateMuted,
    fontSize: 15,
    lineHeight: 22
  }
});
