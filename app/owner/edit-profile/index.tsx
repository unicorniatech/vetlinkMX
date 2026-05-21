import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Text } from "react-native";
import { AppButton } from "@/components/AppButton";
import { AppCard } from "@/components/AppCard";
import { AppShell } from "@/components/AppShell";
import { CameraCaptureCard } from "@/components/CameraCaptureCard";
import { FormInput } from "@/components/FormInput";
import { ImagePreviewCard } from "@/components/ImagePreviewCard";
import { useAuth } from "@/hooks/useAuth";
import { getOwnerProfile, upsertOwnerProfile } from "@/services/ownerProfileService";
import { getPublicUrl, uploadOwnerAvatar, UploadableFile } from "@/services/storageService";
import { colors } from "@/styles/theme";
import { PetOwnerProfileRow } from "@/types/supabase";

export default function EditOwnerProfileScreen() {
  const { user, isConfigured } = useAuth();
  const [profile, setProfile] = useState<Partial<PetOwnerProfileRow>>({});
  const [avatar, setAvatar] = useState<UploadableFile | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!isConfigured || !user) return;
    getOwnerProfile(user.id).then((data) => data && setProfile(data)).catch(() => undefined);
  }, [isConfigured, user]);

  async function save() {
    if (!user) {
      setMessage("Inicia sesión para guardar en Supabase.");
      return;
    }
    let avatarUrl = profile.avatar_url ?? null;
    if (avatar) {
      try {
        const path = await uploadOwnerAvatar(user.id, avatar);
        avatarUrl = getPublicUrl("owner-avatars", path);
      } catch {
        avatarUrl = avatar.uri ?? avatarUrl;
      }
    }
    await upsertOwnerProfile({
      ...profile,
      profile_id: user.id,
      email: user.email ?? profile.email ?? null,
      avatar_url: avatarUrl
    });
    setMessage("Perfil guardado.");
    router.push("/owner/profile" as never);
  }

  return (
    <AppShell title="Editar perfil" subtitle="Actualiza contacto, dirección, emergencia y foto de perfil.">
      <AppCard>
        <CameraCaptureCard title="Foto del tutor" onCapture={setAvatar} />
        <ImagePreviewCard uri={avatar?.uri ?? profile.avatar_url ?? undefined} title="Avatar" />
        <FormInput label="Nombre completo" value={profile.full_name ?? ""} onChangeText={(full_name) => setProfile({ ...profile, full_name })} />
        <FormInput label="Teléfono" value={profile.phone ?? ""} onChangeText={(phone) => setProfile({ ...profile, phone })} />
        <FormInput label="Correo" value={profile.email ?? user?.email ?? ""} onChangeText={(email) => setProfile({ ...profile, email })} />
        <FormInput label="Dirección" value={profile.address ?? ""} onChangeText={(address) => setProfile({ ...profile, address })} />
        <FormInput label="Ciudad" value={profile.city ?? ""} onChangeText={(city) => setProfile({ ...profile, city })} />
        <FormInput label="Estado" value={profile.state ?? ""} onChangeText={(state) => setProfile({ ...profile, state })} />
        <FormInput label="Contacto de emergencia" value={profile.emergency_contact_name ?? ""} onChangeText={(emergency_contact_name) => setProfile({ ...profile, emergency_contact_name })} />
        <FormInput label="Teléfono de emergencia" value={profile.emergency_contact_phone ?? ""} onChangeText={(emergency_contact_phone) => setProfile({ ...profile, emergency_contact_phone })} />
        <FormInput label="Notas" value={profile.notes ?? ""} onChangeText={(notes) => setProfile({ ...profile, notes })} multiline />
        {message ? <Text style={{ color: colors.greenDark, fontWeight: "900" }}>{message}</Text> : null}
        <AppButton title="Guardar perfil" icon="save-outline" onPress={save} />
      </AppCard>
    </AppShell>
  );
}
