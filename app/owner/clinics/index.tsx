import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { AppButton } from "@/components/AppButton";
import { AppCard } from "@/components/AppCard";
import { AppShell } from "@/components/AppShell";
import { SearchBar } from "@/components/SearchBar";
import { useAuth } from "@/hooks/useAuth";
import { listClinics, requestClinicConnection } from "@/services/clinicsService";
import { colors, spacing } from "@/styles/theme";
import { ClinicRow } from "@/types/supabase";

export default function ClinicDirectoryScreen() {
  const { user, isConfigured } = useAuth();
  const [clinics, setClinics] = useState<ClinicRow[]>([]);
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!isConfigured) return;
    listClinics().then((data) => setClinics(data ?? [])).catch(() => undefined);
  }, [isConfigured]);

  const filtered = clinics.filter((clinic) => `${clinic.name} ${clinic.city} ${clinic.state}`.toLowerCase().includes(query.toLowerCase()));

  async function connect(clinicId: string) {
    if (!user) {
      setMessage("Inicia sesión para solicitar conexión.");
      return;
    }
    await requestClinicConnection({ owner_id: user.id, clinic_id: clinicId });
    setMessage("Solicitud enviada.");
  }

  return (
    <AppShell title="Directorio de clínicas" subtitle="Busca clínicas, revisa servicios y solicita conexión.">
      <SearchBar value={query} onChangeText={setQuery} placeholder="Buscar por nombre, ciudad o estado" />
      {message ? <Text style={{ color: colors.greenDark, fontWeight: "900" }}>{message}</Text> : null}
      {filtered.length === 0 ? <AppCard><Text style={{ color: colors.slateMuted }}>No hay clínicas publicadas o Supabase no está configurado.</Text></AppCard> : filtered.map((clinic) => (
        <AppCard key={clinic.id}>
          <Text style={{ color: colors.slate, fontWeight: "900", fontSize: 20 }}>{clinic.name}</Text>
          <Text style={{ color: colors.slateMuted, lineHeight: 22 }}>{clinic.description}</Text>
          <Text style={{ color: colors.slateMuted }}>{clinic.city}, {clinic.state} · {clinic.phone}</Text>
          <View style={{ flexDirection: "row", gap: spacing.sm }}>
            <AppButton title="Solicitar conexión" icon="link-outline" onPress={() => connect(clinic.id)} />
            <AppButton title="Compartir PetPass" icon="qr-code-outline" variant="secondary" onPress={() => setMessage("Selecciona una mascota desde PetPass para compartir con esta clínica.")} />
          </View>
        </AppCard>
      ))}
    </AppShell>
  );
}
