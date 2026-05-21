import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { AppButton } from "@/components/AppButton";
import { AppShell } from "@/components/AppShell";
import { useAuth } from "@/hooks/useAuth";
import { colors, spacing } from "@/styles/theme";
import { ProfileRole } from "@/types/supabase";

const roles: Array<{ role: ProfileRole; title: string; description: string }> = [
  { role: "pet_owner", title: "Tutor de mascota", description: "Gestiona animales, fotos, PetPass y pre-reportes IA." },
  { role: "clinic", title: "Clínica", description: "Administra perfil, servicios, conexiones y pacientes." },
  { role: "veterinarian", title: "Veterinario", description: "Gestiona expedientes clínicos para tu clínica." },
  { role: "admin", title: "Administrador", description: "Placeholder para operación y soporte." }
];

export default function RoleOnboardingScreen() {
  const auth = useAuth();

  async function choose(role: ProfileRole) {
    await auth.setRole(role);
    router.replace(role === "pet_owner" ? "/owner" : "/clinic");
  }

  return (
    <AppShell title="Elige tu rol" subtitle="Puedes ajustar permisos avanzados después desde Supabase." showRoleSwitcher={false}>
      <View style={styles.grid}>
        {roles.map((item) => (
          <View key={item.role} style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.copy}>{item.description}</Text>
            <AppButton title="Seleccionar" icon="checkmark-circle-outline" onPress={() => choose(item.role)} />
          </View>
        ))}
      </View>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: "row", flexWrap: "wrap", gap: spacing.md },
  card: { flexGrow: 1, flexBasis: 240, backgroundColor: colors.white, borderColor: colors.line, borderWidth: 1, borderRadius: 16, padding: spacing.lg, gap: spacing.sm },
  title: { color: colors.slate, fontWeight: "900", fontSize: 18 },
  copy: { color: colors.slateMuted, lineHeight: 22 }
});
