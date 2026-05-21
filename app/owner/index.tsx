import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { AppButton } from "@/components/AppButton";
import { AppCard } from "@/components/AppCard";
import { AppShell } from "@/components/AppShell";
import { PetAvatar } from "@/components/PetAvatar";
import { ReminderCard } from "@/components/ReminderCard";
import { SpeciesBadge } from "@/components/SpeciesBadge";
import { VerificationBadge } from "@/components/VerificationBadge";
import { useAppState } from "@/lib/AppState";
import { colors, spacing } from "@/styles/theme";

export default function OwnerDashboard() {
  const { owner, animals } = useAppState();
  const reminders = animals.flatMap((animal) => [
    ...animal.vaccines.map((vaccine) => ({ title: `${animal.name}: ${vaccine.vaccineName}`, dueDate: vaccine.nextDueDate, type: "vaccine" as const })),
    ...animal.currentMedicines.map((medicine) => ({ title: `${animal.name}: ${medicine.name}`, dueDate: medicine.endDate ?? "Activo", type: "medicine" as const }))
  ]);

  return (
    <AppShell title={`Hola, ${owner.name}`} subtitle="Panel de tutor: animales, expedientes, PetPass y pre-reportes IA.">
      <View style={styles.actions}>
        <Link href={"/owner/profile" as never} asChild><AppButton title="Perfil" icon="person-circle-outline" variant="secondary" /></Link>
        <Link href="/owner/add-pet" asChild><AppButton title="Agregar animal" icon="add-outline" /></Link>
        <Link href={"/owner/clinics" as never} asChild><AppButton title="Buscar clínicas" icon="search-outline" variant="secondary" /></Link>
        <Link href={"/owner/messages" as never} asChild><AppButton title="Mensajes" icon="chatbubbles-outline" variant="secondary" /></Link>
        <Link href="/owner/share-petpass" asChild><AppButton title="Compartir PetPass" icon="qr-code-outline" variant="secondary" /></Link>
        <Link href="/owner/ai-pre-report" asChild><AppButton title="Pre-reporte IA" icon="sparkles-outline" variant="secondary" /></Link>
      </View>
      <View style={styles.grid}>
        {animals.map((animal) => (
          <Link key={animal.id} href={`/owner/pets/${animal.id}`} asChild>
            <AppCard style={styles.petCard}>
              <PetAvatar name={animal.name} species={animal.species} />
              <View style={styles.flex}>
                <Text style={styles.petName}>{animal.name}</Text>
                <Text style={styles.copy}>{animal.breed} · {animal.ageLabel} · {animal.weightKg} kg</Text>
                <View style={styles.badges}>
                  <SpeciesBadge species={animal.species} />
                  <VerificationBadge status={animal.verificationStatus} />
                </View>
              </View>
            </AppCard>
          </Link>
        ))}
      </View>
      <Text style={styles.sectionTitle}>Recordatorios próximos</Text>
      <View style={styles.grid}>
        <AppCard style={styles.petCard}><View style={styles.flex}><Text style={styles.petName}>Perfil</Text><Text style={styles.copy}>Completa contacto, emergencia y clínica preferida.</Text></View></AppCard>
        <AppCard style={styles.petCard}><View style={styles.flex}><Text style={styles.petName}>Mensajes no leídos</Text><Text style={styles.copy}>0 en modo demo local</Text></View></AppCard>
        <AppCard style={styles.petCard}><View style={styles.flex}><Text style={styles.petName}>Clínicas conectadas</Text><Text style={styles.copy}>Configura Supabase para ver conexiones reales.</Text></View></AppCard>
      </View>
      <View style={styles.grid}>
        {reminders.length ? reminders.slice(0, 6).map((reminder) => (
          <ReminderCard key={`${reminder.title}-${reminder.dueDate}`} title={reminder.title} dueDate={reminder.dueDate} type={reminder.type} />
        )) : <Text style={styles.copy}>Sin recordatorios activos.</Text>}
      </View>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  actions: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: spacing.md },
  petCard: { flexGrow: 1, flexBasis: 300, flexDirection: "row", alignItems: "center", borderRadius: 16 },
  flex: { flex: 1, gap: 5, marginLeft: spacing.md },
  petName: { color: colors.slate, fontSize: 20, fontWeight: "900" },
  copy: { color: colors.slateMuted, lineHeight: 21 },
  badges: { flexDirection: "row", gap: spacing.sm, flexWrap: "wrap" },
  sectionTitle: { color: colors.slate, fontSize: 20, fontWeight: "900" }
});
