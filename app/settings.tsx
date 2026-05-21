import { ScrollView, StyleSheet, Text } from "react-native";
import { AppCard } from "@/components/AppCard";
import { SectionHeader } from "@/components/SectionHeader";
import { colors, globalStyles } from "@/styles/theme";

export default function SettingsScreen() {
  return (
    <ScrollView style={globalStyles.screen} contentContainerStyle={globalStyles.content}>
      <SectionHeader title="Configuración" subtitle="Preparado para autenticación, notificaciones push, Supabase y proveedores de IA." />
      <AppCard>
        <Text style={styles.title}>es-MX</Text>
        <Text style={styles.copy}>La interfaz, datos mock y flujos están localizados para México.</Text>
      </AppCard>
      <AppCard>
        <Text style={styles.title}>Integraciones futuras</Text>
        <Text style={styles.copy}>Supabase para backend, Expo Notifications para recordatorios, Gemini/OpenAI Vision para análisis de imágenes.</Text>
      </AppCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  title: { color: colors.slate, fontWeight: "900", fontSize: 18 },
  copy: { color: colors.slateMuted, lineHeight: 22 }
});
