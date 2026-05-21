import { useEffect, useState } from "react";
import { Switch, Text, View } from "react-native";
import { AppButton } from "@/components/AppButton";
import { AppCard } from "@/components/AppCard";
import { AppShell } from "@/components/AppShell";
import { FormInput } from "@/components/FormInput";
import { useAuth } from "@/hooks/useAuth";
import { getMyClinic, upsertClinic } from "@/services/clinicsService";
import { colors, spacing } from "@/styles/theme";
import { ClinicRow } from "@/types/supabase";

export default function ClinicProfileScreen() {
  const { user, isConfigured } = useAuth();
  const [clinic, setClinic] = useState<Partial<ClinicRow>>({ name: "", emergency_available: false });
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!isConfigured || !user) return;
    getMyClinic(user.id).then((data) => data && setClinic(data)).catch(() => undefined);
  }, [isConfigured, user]);

  async function save() {
    if (!user) {
      setMessage("Inicia sesión para guardar en Supabase.");
      return;
    }
    const saved = await upsertClinic({
      ...clinic,
      owner_id: user.id,
      name: clinic.name || "Nueva clínica",
      emergency_available: Boolean(clinic.emergency_available)
    });
    setClinic(saved);
    setMessage("Perfil de clínica guardado.");
  }

  return (
    <AppShell title="Perfil de clínica" subtitle="Información pública, contacto, logo y disponibilidad de urgencias.">
      <AppCard>
        <FormInput label="Nombre" value={clinic.name ?? ""} onChangeText={(name) => setClinic({ ...clinic, name })} />
        <FormInput label="Descripción" value={clinic.description ?? ""} onChangeText={(description) => setClinic({ ...clinic, description })} multiline />
        <FormInput label="Teléfono" value={clinic.phone ?? ""} onChangeText={(phone) => setClinic({ ...clinic, phone })} />
        <FormInput label="Correo" value={clinic.email ?? ""} onChangeText={(email) => setClinic({ ...clinic, email })} />
        <FormInput label="Dirección" value={clinic.address ?? ""} onChangeText={(address) => setClinic({ ...clinic, address })} />
        <View style={{ flexDirection: "row", gap: spacing.md }}>
          <View style={{ flex: 1 }}><FormInput label="Ciudad" value={clinic.city ?? ""} onChangeText={(city) => setClinic({ ...clinic, city })} /></View>
          <View style={{ flex: 1 }}><FormInput label="Estado" value={clinic.state ?? ""} onChangeText={(state) => setClinic({ ...clinic, state })} /></View>
        </View>
        <FormInput label="URL de logo" value={clinic.logo_url ?? ""} onChangeText={(logo_url) => setClinic({ ...clinic, logo_url })} placeholder="Subida a bucket clinic-logos" />
        <FormInput label="Horario" value={clinic.opening_hours ?? ""} onChangeText={(opening_hours) => setClinic({ ...clinic, opening_hours })} />
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          <Text style={{ color: colors.slate, fontWeight: "900" }}>Atiende urgencias</Text>
          <Switch value={Boolean(clinic.emergency_available)} onValueChange={(emergency_available) => setClinic({ ...clinic, emergency_available })} />
        </View>
        {message ? <Text style={{ color: colors.greenDark, fontWeight: "900" }}>{message}</Text> : null}
        <AppButton title="Guardar perfil" icon="save-outline" onPress={save} />
      </AppCard>
    </AppShell>
  );
}
