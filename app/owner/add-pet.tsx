import { router } from "expo-router";
import { useState } from "react";
import { Text } from "react-native";
import { AppButton } from "@/components/AppButton";
import { AppCard } from "@/components/AppCard";
import { AppShell } from "@/components/AppShell";
import { PetProfileForm } from "@/components/PetProfileForm";
import { useAppState } from "@/lib/AppState";
import { calculateAgeLabel, isValidISODate } from "@/lib/patientUtils";
import { colors } from "@/styles/theme";
import { AnimalPatient } from "@/types/domain";

function createEmptyPatient(ownerId: string, ownerContact: string): AnimalPatient {
  return {
    id: `pet-${Date.now()}`,
    ownerId,
    name: "",
    species: "dog",
    breed: "",
    sex: "unknown",
    birthdate: "",
    ageLabel: "Edad por confirmar",
    weightKg: 0,
    weightHistory: [],
    color: "",
    microchipId: "",
    tattooId: "",
    sterilized: false,
    reproductiveStatus: "unknown",
    allergies: [],
    chronicConditions: [],
    chronicDiseases: [],
    currentMedicines: [],
    vaccines: [],
    dewormingHistory: [],
    diagnoses: [],
    treatments: [],
    files: [],
    surgeries: [],
    diet: "",
    behaviorNotes: "",
    emergencyNotes: "",
    insuranceInfo: "",
    primaryClinic: "",
    primaryVeterinarian: "",
    ownerContact,
    additionalCaregivers: [],
    documents: [],
    notes: "",
    photos: [],
    timeline: [],
    verificationStatus: "owner-declared"
  };
}

export default function AddPetScreen() {
  const { owner, addAnimal } = useAppState();
  const [animal, setAnimal] = useState(() => createEmptyPatient(owner.id, `${owner.name} · ${owner.phone} · ${owner.email}`));
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function save() {
    const nextErrors: Record<string, string> = {};
    if (!animal.name.trim()) nextErrors.name = "El nombre es obligatorio.";
    if (!isValidISODate(animal.birthdate ?? "")) nextErrors.birthdate = "Usa formato AAAA-MM-DD.";
    if (Number.isNaN(animal.weightKg) || animal.weightKg < 0) nextErrors.weight = "El peso no es válido.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    const saved = {
      ...animal,
      name: animal.name.trim(),
      ageLabel: calculateAgeLabel(animal.birthdate),
      weightHistory: animal.weightKg > 0
        ? [{ id: `weight-${Date.now()}`, date: new Date().toISOString().slice(0, 10), weightKg: animal.weightKg, verificationStatus: "owner-declared" as const }]
        : []
    };
    addAnimal(saved);
    setMessage("Animal guardado correctamente.");
    router.push(`/owner/pets/${saved.id}`);
  }

  return (
    <AppShell title="Agregar animal" subtitle="Perfil completo declarado por el tutor hasta la validación clínica.">
      <AppCard>
        <PetProfileForm value={animal} onChange={setAnimal} errors={errors} />
        {message ? <Text style={{ color: colors.greenDark, fontWeight: "900" }}>{message}</Text> : null}
        <AppButton title="Guardar animal" icon="save-outline" onPress={save} />
      </AppCard>
    </AppShell>
  );
}
