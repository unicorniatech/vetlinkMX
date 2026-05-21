import { useEffect, useState } from "react";
import { Text } from "react-native";
import { AppCard } from "@/components/AppCard";
import { AppShell } from "@/components/AppShell";
import { useAuth } from "@/hooks/useAuth";
import { getMyClinic, listClinicConnections } from "@/services/clinicsService";
import { colors } from "@/styles/theme";
import { ClinicConnectionRow } from "@/types/supabase";

export default function ClinicConnectionsScreen() {
  const { user, isConfigured } = useAuth();
  const [connections, setConnections] = useState<ClinicConnectionRow[]>([]);
  useEffect(() => {
    if (!isConfigured || !user) return;
    getMyClinic(user.id).then(async (clinic) => clinic && setConnections((await listClinicConnections(clinic.id)) ?? [])).catch(() => undefined);
  }, [isConfigured, user]);
  return (
    <AppShell title="Conexiones" subtitle="Tutores y pacientes aceptados por PetPass o solicitud.">
      {connections.length === 0 ? <AppCard><Text style={{ color: colors.slateMuted }}>Sin conexiones todavía.</Text></AppCard> : connections.map((item) => (
        <AppCard key={item.id}><Text style={{ color: colors.slate, fontWeight: "900" }}>Estado: {item.status}</Text><Text style={{ color: colors.slateMuted }}>Paciente: {item.pet_id ?? "sin paciente específico"}</Text></AppCard>
      ))}
    </AppShell>
  );
}
