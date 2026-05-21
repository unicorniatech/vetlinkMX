import { Link } from "expo-router";
import { PropsWithChildren } from "react";
import { StyleSheet, Text, View } from "react-native";
import { AppCard } from "@/components/AppCard";
import { colors, globalStyles, spacing } from "@/styles/theme";

type Props = PropsWithChildren<{
  title: string;
  subtitle: string;
  footer?: React.ReactNode;
}>;

export function AuthFormShell({ title, subtitle, children, footer }: Props) {
  return (
    <View style={[globalStyles.screen, styles.wrap]}>
      <AppCard style={styles.card}>
        <Text style={styles.brand}>VetLink MX</Text>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
        {children}
        {footer}
        <Link href="/" style={styles.link}>Volver al inicio</Link>
      </AppCard>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    justifyContent: "center",
    padding: spacing.lg
  },
  card: {
    width: "100%",
    maxWidth: 480,
    alignSelf: "center",
    borderRadius: 18
  },
  brand: {
    color: colors.greenDark,
    fontWeight: "900",
    textTransform: "uppercase"
  },
  title: {
    color: colors.slate,
    fontSize: 28,
    fontWeight: "900"
  },
  subtitle: {
    color: colors.slateMuted,
    lineHeight: 22
  },
  link: {
    color: colors.greenDark,
    fontWeight: "900",
    marginTop: spacing.sm
  }
});
