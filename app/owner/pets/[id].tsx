import { useLocalSearchParams } from "expo-router";
import { AppShell } from "@/components/AppShell";
import { PatientClinicalFile } from "@/components/PatientClinicalFile";
import { useAppState } from "@/lib/AppState";

export default function PetDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { animals } = useAppState();
  const animal = animals.find((item) => item.id === id) ?? animals[0];

  return (
    <AppShell title="Expediente del tutor" subtitle="Perfil completo, secciones médicas y CRUD local persistente.">
      <PatientClinicalFile animal={animal} mode="owner" />
    </AppShell>
  );
}
