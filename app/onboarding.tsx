import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text } from "react-native";
import { AppButton } from "@/components/AppButton";
import { AppCard } from "@/components/AppCard";
import { SectionHeader } from "@/components/SectionHeader";
import { colors, globalStyles } from "@/styles/theme";

export default function OnboardingScreen() {
  return (
    <ScrollView style={globalStyles.screen} contentContainerStyle={globalStyles.content}>
      <SectionHeader
        title="Bienvenido a VetLink MX"
        subtitle="Una plataforma local-first para historiales veterinarios, intercambio seguro y asistencia clínica responsable."
      />
      {[
        "Crea perfiles completos para múltiples especies desde el primer día.",
        "Comparte PetPass por QR, NFC simulado o enlace y espera aceptación de la clínica.",
        "Los datos del tutor se marcan como declarados por el tutor hasta la validación veterinaria.",
        "La IA ayuda a preparar reportes, pero nunca emite diagnóstico final."
      ].map((item) => (
        <AppCard key={item}>
          <Text style={styles.item}>{item}</Text>
        </AppCard>
      ))}
      <Link href="/" asChild>
        <AppButton title="Comenzar" icon="arrow-forward-outline" />
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  item: {
    color: colors.slate,
    fontWeight: "800",
    lineHeight: 22
  }
});
