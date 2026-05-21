import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { AppButton } from "@/components/AppButton";
import { AppCard } from "@/components/AppCard";
import { SectionHeader } from "@/components/SectionHeader";
import { colors, globalStyles, spacing, typography } from "@/styles/theme";

export default function HomeScreen() {
  return (
    <ScrollView style={globalStyles.screen} contentContainerStyle={globalStyles.content}>
      <View style={styles.hero}>
        <Text style={styles.brand}>VetLink MX</Text>
        <Text style={styles.title}>Expedientes veterinarios compartidos entre tutores y clínicas.</Text>
        <Text style={styles.copy}>
          MVP multiplataforma para animales, visitas, vacunas, tratamientos, archivos, PetPass e IA asistida sin diagnóstico final.
        </Text>
      </View>
      <SectionHeader title="Elige tu rol" subtitle="Los datos son mock locales y están listos para conectarse después a Supabase." />
      <AppCard>
        <Text style={styles.cardTitle}>Tutor de mascota</Text>
        <Text style={styles.copy}>Administra animales, recordatorios, línea médica y comparte PetPass con QR, NFC simulado o enlace.</Text>
        <Link href="/owner" asChild>
          <AppButton title="Entrar como tutor" icon="person-outline" />
        </Link>
      </AppCard>
      <AppCard>
        <Text style={styles.cardTitle}>Clínica / Veterinario</Text>
        <Text style={styles.copy}>Gestiona pacientes, importa PetPass con aceptación, valida datos y crea registros clínicos.</Text>
        <Link href="/clinic" asChild>
          <AppButton title="Entrar como clínica" icon="business-outline" />
        </Link>
      </AppCard>
      <Link href="/onboarding" asChild>
        <AppButton title="Ver onboarding" icon="sparkles-outline" variant="secondary" />
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: colors.greenSoft,
    borderRadius: 8,
    padding: spacing.xl,
    gap: spacing.sm
  },
  brand: {
    color: colors.greenDark,
    fontSize: 18,
    fontWeight: "900"
  },
  title: {
    color: colors.slate,
    fontSize: typography.title,
    fontWeight: "900",
    lineHeight: 34
  },
  copy: {
    color: colors.slateMuted,
    fontSize: typography.body,
    lineHeight: 22
  },
  cardTitle: {
    color: colors.slate,
    fontSize: 18,
    fontWeight: "900"
  }
});
