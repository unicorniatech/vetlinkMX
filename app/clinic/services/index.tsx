import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { AppButton } from "@/components/AppButton";
import { AppCard } from "@/components/AppCard";
import { AppShell } from "@/components/AppShell";
import { FormInput } from "@/components/FormInput";
import { useAuth } from "@/hooks/useAuth";
import { deleteClinicService, getMyClinic, listClinicServices, upsertClinicService } from "@/services/clinicsService";
import { colors, spacing } from "@/styles/theme";
import { ClinicRow, ClinicServiceRow } from "@/types/supabase";

export default function ClinicServicesScreen() {
  const { user, isConfigured } = useAuth();
  const [clinic, setClinic] = useState<ClinicRow | null>(null);
  const [services, setServices] = useState<ClinicServiceRow[]>([]);
  const [draft, setDraft] = useState({ name: "", description: "", price_min: "", price_max: "", duration_minutes: "" });

  useEffect(() => {
    if (!isConfigured || !user) return;
    getMyClinic(user.id).then(async (data) => {
      setClinic(data);
      if (data) setServices((await listClinicServices(data.id)) ?? []);
    }).catch(() => undefined);
  }, [isConfigured, user]);

  async function save() {
    if (!clinic) return;
    const saved = await upsertClinicService({
      clinic_id: clinic.id,
      name: draft.name,
      description: draft.description,
      price_min: Number(draft.price_min) || null,
      price_max: Number(draft.price_max) || null,
      duration_minutes: Number(draft.duration_minutes) || null,
      active: true
    });
    setServices((current) => [saved, ...current]);
    setDraft({ name: "", description: "", price_min: "", price_max: "", duration_minutes: "" });
  }

  return (
    <AppShell title="Servicios" subtitle="Alta, edición y baja de servicios de clínica.">
      <AppCard>
        <FormInput label="Servicio" value={draft.name} onChangeText={(name) => setDraft({ ...draft, name })} />
        <FormInput label="Descripción" value={draft.description} onChangeText={(description) => setDraft({ ...draft, description })} />
        <FormInput label="Precio mínimo" value={draft.price_min} onChangeText={(price_min) => setDraft({ ...draft, price_min })} keyboardType="numeric" />
        <FormInput label="Precio máximo" value={draft.price_max} onChangeText={(price_max) => setDraft({ ...draft, price_max })} keyboardType="numeric" />
        <FormInput label="Duración en minutos" value={draft.duration_minutes} onChangeText={(duration_minutes) => setDraft({ ...draft, duration_minutes })} keyboardType="numeric" />
        <AppButton title="Agregar servicio" icon="add-outline" onPress={save} />
      </AppCard>
      {services.map((service) => (
        <AppCard key={service.id}>
          <Text style={{ color: colors.slate, fontWeight: "900", fontSize: 18 }}>{service.name}</Text>
          <Text style={{ color: colors.slateMuted }}>{service.description}</Text>
          <Text style={{ color: colors.slateMuted }}>${service.price_min ?? 0} - ${service.price_max ?? 0} · {service.duration_minutes ?? 0} min</Text>
          <View style={{ flexDirection: "row", gap: spacing.sm }}><AppButton title="Eliminar" variant="danger" icon="trash-outline" onPress={async () => { await deleteClinicService(service.id); setServices((current) => current.filter((item) => item.id !== service.id)); }} /></View>
        </AppCard>
      ))}
    </AppShell>
  );
}
