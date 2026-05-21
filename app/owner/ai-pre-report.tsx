import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { AIReportCard } from "@/components/AIReportCard";
import { AppButton } from "@/components/AppButton";
import { AppCard } from "@/components/AppCard";
import { AppShell } from "@/components/AppShell";
import { DiagnosticPhotoUploader } from "@/components/DiagnosticPhotoUploader";
import { FormInput } from "@/components/FormInput";
import { useAuth } from "@/hooks/useAuth";
import { generateGeminiPetReport } from "@/services/geminiService";
import { createAIReport } from "@/services/aiReportsService";
import { createMedicalFile } from "@/services/medicalFilesService";
import { storageBuckets, UploadableFile } from "@/services/storageService";
import { useAppState } from "@/lib/AppState";
import { colors, globalStyles, spacing } from "@/styles/theme";

const symptomChips = ["vómito", "diarrea", "tos", "cojera", "comezón", "dolor", "letargo", "no come", "ojos", "oído", "piel", "orina"];

export default function OwnerAIPreReportScreen() {
  const { animals, aiReports, addAIReport } = useAppState();
  const { user, isConfigured } = useAuth();
  const [animalId, setAnimalId] = useState(animals[0]?.id ?? "");
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>(["comezón"]);
  const [freeText, setFreeText] = useState("");
  const [duration, setDuration] = useState("1 día");
  const [severity, setSeverity] = useState<"leve" | "moderada" | "alta">("moderada");
  const [appetite, setAppetite] = useState("Disminuido");
  const [waterIntake, setWaterIntake] = useState("Normal");
  const [energyLevel, setEnergyLevel] = useState("Baja");
  const [flags, setFlags] = useState<string[]>([]);
  const [imageDescription, setImageDescription] = useState("");
  const [image, setImage] = useState<UploadableFile | null>(null);
  const [diagnosticPath, setDiagnosticPath] = useState<string | undefined>();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function toggle(value: string, list: string[], setter: (value: string[]) => void) {
    setter(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  }

  async function generate() {
    if (!animalId) {
      setError("Selecciona un paciente.");
      return;
    }
    const symptoms = [...selectedSymptoms, ...flags, ...freeText.split(",").map((item) => item.trim()).filter(Boolean)];
    if (symptoms.length === 0) {
      setError("Agrega al menos un síntoma.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const animal = animals.find((item) => item.id === animalId);
      const geminiReport = await generateGeminiPetReport({
        petName: animal?.name,
        species: animal?.species,
        symptoms,
        duration,
        severity,
        appetite,
        waterIntake,
        energyLevel,
        relevantHistory: animal?.notes,
        currentMedications: animal?.currentMedicines.map((item) => item.name),
        allergies: animal?.allergies,
        recentVaccines: animal?.vaccines.map((item) => item.vaccineName),
        previousReports: aiReports.filter((item) => item.animalId === animalId).slice(0, 3).map((item) => item.summary),
        imageBase64: image?.base64,
        imageMimeType: image?.mimeType
      });
      if (isConfigured && user) {
        let aiReportId: string | undefined;
        const saved = await createAIReport({
          pet_id: animalId,
          owner_id: user.id,
          clinic_id: null,
          image_url: diagnosticPath ?? null,
          symptoms,
          report_json: geminiReport,
          urgency_level: geminiReport.urgencyLevel,
          disclaimer: geminiReport.disclaimer
        });
        aiReportId = saved.id;
        if (diagnosticPath) {
          await createMedicalFile({
            pet_id: animalId,
            uploaded_by: user.id,
            bucket: storageBuckets.diagnosticImages,
            file_path: diagnosticPath,
            file_type: image?.mimeType ?? "image/jpeg",
            file_category: "diagnostic_image",
            title: "Imagen diagnóstica para pre-reporte IA",
            notes: imageDescription,
            ai_report_id: aiReportId
          });
        }
      }
      addAIReport({
        id: `ai-${Date.now()}`,
        animalId,
        createdAt: new Date().toISOString(),
        symptoms,
        duration,
        severity,
        urgencyLevel:
          geminiReport.urgencyLevel === "emergency" ? "Emergency" :
          geminiReport.urgencyLevel === "priority" ? "Priority" :
          geminiReport.urgencyLevel === "home_monitoring" ? "Home monitoring" :
          "Recommended visit",
        summary: geminiReport.summary,
        possibleConcerns: geminiReport.possibleConcerns,
        signsToMonitor: [...geminiReport.visibleObservations, ...geminiReport.redFlags],
        recommendedNextStep: geminiReport.recommendedNextStep,
        clinicalConsiderations: [...geminiReport.possibleConcerns, geminiReport.homeCareWarning],
        suggestedQuestions: geminiReport.questionsForVet,
        imageAnalysis: imageDescription || undefined,
        appetite,
        waterIntake,
        energyLevel,
        disclaimer: geminiReport.disclaimer
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppShell title="Pre-reporte IA" subtitle="Orientación inicial y documentación para la clínica. Nunca es diagnóstico final.">
      <AppCard style={styles.card}>
        <View style={styles.pickerWrap}>
          <Picker selectedValue={animalId} onValueChange={setAnimalId}>
            {animals.map((animal) => <Picker.Item key={animal.id} label={animal.name} value={animal.id} />)}
          </Picker>
        </View>
        <Text style={styles.label}>Síntomas</Text>
        <View style={styles.chips}>
          {symptomChips.map((chip) => (
            <Pressable key={chip} onPress={() => toggle(chip, selectedSymptoms, setSelectedSymptoms)} style={[styles.chip, selectedSymptoms.includes(chip) && styles.chipActive]}>
              <Text style={[styles.chipText, selectedSymptoms.includes(chip) && styles.chipTextActive]}>{chip}</Text>
            </Pressable>
          ))}
        </View>
        <FormInput label="Síntomas libres" value={freeText} onChangeText={setFreeText} placeholder="Separados por coma" />
        <FormInput label="Duración" value={duration} onChangeText={setDuration} />
        <View style={styles.pickerWrap}><Picker selectedValue={severity} onValueChange={setSeverity}><Picker.Item label="Leve" value="leve" /><Picker.Item label="Moderada" value="moderada" /><Picker.Item label="Alta" value="alta" /></Picker></View>
        <View style={styles.grid}>
          <FormInput label="Apetito" value={appetite} onChangeText={setAppetite} />
          <FormInput label="Agua" value={waterIntake} onChangeText={setWaterIntake} />
          <FormInput label="Energía" value={energyLevel} onChangeText={setEnergyLevel} />
        </View>
        <Text style={styles.label}>Signos específicos</Text>
        <View style={styles.chips}>
          {["vómito", "diarrea", "orina", "tos", "cojera", "piel", "ojos", "oídos"].map((chip) => (
            <Pressable key={chip} onPress={() => toggle(chip, flags, setFlags)} style={[styles.chip, flags.includes(chip) && styles.chipActive]}>
              <Text style={[styles.chipText, flags.includes(chip) && styles.chipTextActive]}>{chip}</Text>
            </Pressable>
          ))}
        </View>
        <DiagnosticPhotoUploader
          petId={animalId || "sin-paciente"}
          onReady={(file, storagePath) => {
            setImage(file);
            setDiagnosticPath(storagePath);
            setImageDescription(file.fileName ?? "Imagen diagnóstica seleccionada");
          }}
        />
        <TextInput style={globalStyles.input} value={imageDescription} onChangeText={setImageDescription} placeholder="Describe la imagen seleccionada" />
        {image ? <Text style={styles.label}>Imagen lista: {image.uri}</Text> : null}
        <Text style={styles.disclaimer}>Esto no es un diagnóstico y no sustituye la atención veterinaria profesional.</Text>
        <Text style={styles.disclaimer}>Apoyo de IA únicamente. El diagnóstico final y el tratamiento deben ser realizados por una médica o médico veterinario con cédula.</Text>
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <AppButton title={loading ? "Generando..." : "Generar y guardar pre-reporte"} icon="sparkles-outline" onPress={generate} />
      </AppCard>
      {aiReports.filter((report) => report.animalId === animalId).map((report) => <AIReportCard key={report.id} report={report} />)}
    </AppShell>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 16 },
  pickerWrap: { borderWidth: 1, borderColor: colors.line, borderRadius: 12, overflow: "hidden", backgroundColor: colors.white },
  label: { color: colors.slate, fontWeight: "900" },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  chip: { borderWidth: 1, borderColor: colors.line, backgroundColor: colors.white, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8 },
  chipActive: { backgroundColor: colors.green, borderColor: colors.green },
  chipText: { color: colors.slateMuted, fontWeight: "800" },
  chipTextActive: { color: colors.white },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: spacing.md },
  disclaimer: { color: colors.red, fontWeight: "800", lineHeight: 20 },
  error: { color: colors.red, fontWeight: "900" }
});
