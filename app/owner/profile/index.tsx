import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { AppButton } from "@/components/AppButton";
import { AppCard } from "@/components/AppCard";
import { AppShell } from "@/components/AppShell";
import { ImagePreviewCard } from "@/components/ImagePreviewCard";
import { useAuth } from "@/hooks/useAuth";
import { useAppState } from "@/lib/AppState";
import { getOwnerProfile, listOwnerConnections } from "@/services/ownerProfileService";
import { colors, spacing } from "@/styles/theme";
import { ClinicConnectionRow, PetOwnerProfileRow } from "@/types/supabase";

export default function OwnerProfileScreen() {
  const { user, isConfigured } = useAuth();
  const { owner, animals } = useAppState();
  const [profile, setProfile] = useState<PetOwnerProfileRow | null>(null);
  const [connections, setConnections] = useState<ClinicConnectionRow[]>([]);

  useEffect(() => {
    if (!isConfigured || !user) return;
    getOwnerProfile(user.id).then(setProfile).catch(() => undefined);
    listOwnerConnections(user.id).then((data) => setConnections(data ?? [])).catch(() => undefined);
  }, [isConfigured, user]);

  return (
    <AppShell title="Perfil del tutor" subtitle="Datos de contacto, emergencia, clínicas conectadas y mascotas vinculadas.">
      <AppCard>
        <ImagePreviewCard uri={profile?.avatar_url ?? undefined} title="Foto de perfil" />
        <Text style={{ color: colors.slate, fontSize: 22, fontWeight: "900" }}>{profile?.full_name ?? owner.name}</Text>
        <Text style={{ color: colors.slateMuted }}>{profile?.email ?? owner.email}</Text>
        <Text style={{ color: colors.slateMuted }}>{profile?.phone ?? owner.phone}</Text>
        <Text style={{ color: colors.slateMuted }}>{[profile?.address, profile?.city, profile?.state].filter(Boolean).join(", ") || "Dirección no registrada"}</Text>
        <Text style={{ color: colors.slateMuted }}>Emergencia: {profile?.emergency_contact_name ?? "Sin contacto"} · {profile?.emergency_contact_phone ?? ""}</Text>
        <Link href={"/owner/edit-profile" as never} asChild><AppButton title="Editar perfil" icon="create-outline" /></Link>
      </AppCard>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.md }}>
        <AppCard style={{ flex: 1, minWidth: 220 }}><Text style={{ color: colors.slate, fontWeight: "900" }}>Mascotas</Text><Text style={{ color: colors.slateMuted }}>{animals.length} vinculadas</Text></AppCard>
        <AppCard style={{ flex: 1, minWidth: 220 }}><Text style={{ color: colors.slate, fontWeight: "900" }}>Clínicas conectadas</Text><Text style={{ color: colors.slateMuted }}>{connections.filter((item) => item.status === "accepted").length}</Text></AppCard>
      </View>
      {animals.map((animal) => <AppCard key={animal.id}><Text style={{ color: colors.slate, fontWeight: "900" }}>{animal.name}</Text><Text style={{ color: colors.slateMuted }}>{animal.breed}</Text></AppCard>)}
    </AppShell>
  );
}
