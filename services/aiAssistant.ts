import { AIReport, MedicationRecord, TreatmentRecord, UrgencyLevel, VisitRecord } from "@/types/domain";
import { urgencyLabels } from "@/lib/labels";

export const AI_SAFETY_DISCLAIMER =
  "Apoyo de IA únicamente. El diagnóstico final y el tratamiento deben ser realizados por una médica o médico veterinario con cédula.";

type OwnerPreReportInput = {
  animalId: string;
  symptoms: string[];
  duration: string;
  severity: "leve" | "moderada" | "alta";
  appetite?: string;
  waterIntake?: string;
  energyLevel?: string;
  imageDescription?: string;
};

export function suggestUrgencyLevel(symptoms: string[]): UrgencyLevel {
  const text = symptoms.join(" ").toLowerCase();
  if (/(no respira|convuls|sangrado|inconsciente|atropell|veneno|intoxic)/.test(text)) {
    return "Emergency";
  }
  if (/(v[oó]mito|diarrea|dolor|fiebre|no come|letargo|cojera severa)/.test(text)) {
    return "Priority";
  }
  if (/(tos|comez[oó]n|cojera|secreci[oó]n|herida menor)/.test(text)) {
    return "Recommended visit";
  }
  return "Home monitoring";
}

export function analyzePetImagePlaceholder(input: { imageDescription?: string }) {
  if (!input.imageDescription) {
    return "Imagen pendiente de revisión. El módulo de visión se conectará después a Gemini u OpenAI Vision.";
  }
  return `Análisis visual simulado: se registró "${input.imageDescription}". Requiere revisión clínica presencial.`;
}

export function generateOwnerPreReport(input: OwnerPreReportInput): AIReport {
  const urgencyLevel = suggestUrgencyLevel(input.symptoms);
  const createdAt = new Date().toISOString();
  return {
    id: `ai-${Date.now()}`,
    animalId: input.animalId,
    createdAt,
    symptoms: input.symptoms,
    duration: input.duration,
    severity: input.severity,
    urgencyLevel,
    summary: `El tutor reporta ${input.symptoms.join(", ")} con duración de ${input.duration} y severidad ${input.severity}. Nivel sugerido: ${urgencyLabels[urgencyLevel]}.`,
    appetite: input.appetite,
    waterIntake: input.waterIntake,
    energyLevel: input.energyLevel,
    possibleConcerns: [
      "Cambios metabólicos, gastrointestinales, dermatológicos o respiratorios según signos reportados.",
      "El contexto clínico, constantes y exploración física son indispensables para orientar el caso."
    ],
    signsToMonitor: [
      "Respiración, hidratación, apetito, actividad, dolor, vómito/diarrea y cambios de coloración.",
      "Empeoramiento rápido, sangrado, convulsiones o dificultad respiratoria requieren atención inmediata."
    ],
    recommendedNextStep:
      urgencyLevel === "Emergency"
        ? "Acudir a urgencias veterinarias ahora."
        : urgencyLevel === "Priority"
          ? "Agendar valoración veterinaria prioritaria en las próximas 24 horas."
          : urgencyLevel === "Recommended visit"
            ? "Programar consulta veterinaria y llevar fotos, medicamentos y antecedentes."
            : "Monitorear en casa y consultar si persiste, empeora o aparecen signos de alarma.",
    clinicalConsiderations: [
      "Confirmar signos vitales, hidratación, dolor y cambios de conducta.",
      "Revisar antecedentes de vacunas, medicamentos actuales y alergias.",
      "Escalar a atención inmediata si aparecen dificultad respiratoria, sangrado o deterioro rápido."
    ],
    suggestedQuestions: [
      "¿Cuándo fue la última comida y toma de agua?",
      "¿Hubo exposición a toxinas, plantas, químicos o alimento nuevo?",
      "¿El paciente tiene vacunas y desparasitación al día?"
    ],
    imageAnalysis: analyzePetImagePlaceholder({ imageDescription: input.imageDescription }),
    disclaimer: AI_SAFETY_DISCLAIMER
  };
}

export function summarizeMedicalTimeline(records: VisitRecord[]) {
  if (records.length === 0) {
    return `${AI_SAFETY_DISCLAIMER} No hay visitas registradas para resumir.`;
  }
  const latest = records[0];
  return `${AI_SAFETY_DISCLAIMER} Resumen: ${records.length} visita(s). Última visita el ${latest.date} por ${latest.reason}. Seguimiento: ${latest.followUpDate ?? "sin fecha registrada"}.`;
}

export function explainTreatmentForOwner(treatment: TreatmentRecord) {
  return `${AI_SAFETY_DISCLAIMER} Tratamiento: ${treatment.title}. ${treatment.ownerInstructions} Si hay reacción adversa o empeoramiento, contacte a su veterinario.`;
}

export function explainMedicationForOwner(medication: MedicationRecord) {
  return `${AI_SAFETY_DISCLAIMER} Medicamento: ${medication.name}, ${medication.dosage}, ${medication.frequency}. No modifique dosis sin indicación veterinaria.`;
}
