import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { AppButton } from "@/components/AppButton";
import { AppCard } from "@/components/AppCard";
import { SectionHeader } from "@/components/SectionHeader";
import { useAppState } from "@/lib/AppState";
import { colors, globalStyles, spacing } from "@/styles/theme";

export default function ClinicDashboard() {
  const { clinic, animals, aiReports, sharedPasses } = useAppState();
  const pending = sharedPasses.filter((pass) => pass.status === "pending-clinic-acceptance").length;

  return (
    <ScrollView style={globalStyles.screen} contentContainerStyle={globalStyles.content}>
      <SectionHeader title={clinic.name} subtitle="Panel clínico para pacientes, expedientes, visitas, vacunas e IA asistida." />
      <View style={styles.grid}>
        <Metric title="Pacientes" value={animals.length} />
        <Metric title="PetPass pendientes" value={pending} />
        <Metric title="Pre-reportes IA" value={aiReports.length} />
      </View>
      <View style={styles.actions}>
        <Link href="/clinic/patients" asChild><AppButton title="Pacientes" icon="people-outline" /></Link>
        <Link href={"/clinic/profile" as never} asChild><AppButton title="Perfil" icon="storefront-outline" variant="secondary" /></Link>
        <Link href={"/clinic/services" as never} asChild><AppButton title="Servicios" icon="list-outline" variant="secondary" /></Link>
        <Link href={"/clinic/connections" as never} asChild><AppButton title="Conexiones" icon="link-outline" variant="secondary" /></Link>
        <Link href={"/clinic/messages" as never} asChild><AppButton title="Mensajes" icon="chatbubbles-outline" variant="secondary" /></Link>
        <Link href="/clinic/import-petpass" asChild><AppButton title="Importar PetPass" icon="download-outline" variant="secondary" /></Link>
        <Link href="/clinic/vaccines" asChild><AppButton title="Vacunas" icon="medical-outline" variant="secondary" /></Link>
        <Link href="/clinic/ai-reports" asChild><AppButton title="Reportes IA" icon="sparkles-outline" variant="secondary" /></Link>
      </View>
      <AppCard>
        <Text style={styles.title}>Reglas de producto</Text>
        <Text style={styles.copy}>Información del tutor: declarada por el tutor. Validación clínica: verificada por clínica. PetPass requiere aceptación antes de importarse.</Text>
      </AppCard>
    </ScrollView>
  );
}

function Metric({ title, value }: { title: string; value: number }) {
  return (
    <AppCard style={styles.metric}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.copy}>{title}</Text>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  metric: { minWidth: 150, flex: 1 },
  value: { color: colors.greenDark, fontWeight: "900", fontSize: 30 },
  title: { color: colors.slate, fontWeight: "900", fontSize: 18 },
  copy: { color: colors.slateMuted, lineHeight: 22 },
  actions: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm }
});
