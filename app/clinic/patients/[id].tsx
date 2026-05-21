import { useLocalSearchParams } from "expo-router";
import { AppShell } from "@/components/AppShell";
import { PatientClinicalFile } from "@/components/PatientClinicalFile";
import { useAppState } from "@/lib/AppState";

export default function ClinicPatientDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { animals } = useAppState();
  const animal = animals.find((item) => item.id === id) ?? animals[0];

  return (
    <AppShell title="Expediente clínico" subtitle="Archivo completo con verificación veterinaria y autoridad clínica.">
      <PatientClinicalFile animal={animal} mode="clinic" />
    </AppShell>
  );
}
