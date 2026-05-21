import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import { Text } from "react-native";
import { AppButton } from "@/components/AppButton";
import { AppCard } from "@/components/AppCard";
import { AppShell } from "@/components/AppShell";
import { PetProfileForm } from "@/components/PetProfileForm";
import { useAppState } from "@/lib/AppState";
import { calculateAgeLabel, isValidISODate } from "@/lib/patientUtils";
import { colors } from "@/styles/theme";

export default function EditPetScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { animals, updateAnimal } = useAppState();
  const source = useMemo(() => animals.find((item) => item.id === id) ?? animals[0], [animals, id]);
  const [animal, setAnimal] = useState(source);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function save() {
    const nextErrors: Record<string, string> = {};
    if (!animal.name.trim()) nextErrors.name = "El nombre es obligatorio.";
    if (!isValidISODate(animal.birthdate ?? "")) nextErrors.birthdate = "Usa formato AAAA-MM-DD.";
    if (Number.isNaN(animal.weightKg) || animal.weightKg < 0) nextErrors.weight = "El peso no es válido.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    const saved = { ...animal, ageLabel: calculateAgeLabel(animal.birthdate) };
    updateAnimal(saved);
    setMessage("Cambios guardados.");
    router.push(`/owner/pets/${animal.id}`);
  }

  return (
    <AppShell title={`Editar ${source.name}`} subtitle="Los cambios del tutor permanecen como declarados por el tutor hasta su verificación.">
      <AppCard>
        <PetProfileForm value={animal} onChange={setAnimal} errors={errors} />
        {message ? <Text style={{ color: colors.greenDark, fontWeight: "900" }}>{message}</Text> : null}
        <AppButton title="Guardar cambios" icon="save-outline" onPress={save} />
      </AppCard>
    </AppShell>
  );
}
