import { generateOwnerPreReport } from "@/services/aiAssistant";
import { buildPetReportPrompt, GEMINI_VET_DISCLAIMER, GeminiPetReportInput } from "@/services/aiPromptTemplates";

export type GeminiPetReport = {
  summary: string;
  visibleObservations: string[];
  possibleConcerns: string[];
  urgencyLevel: "emergency" | "priority" | "recommended_visit" | "home_monitoring";
  visualObservations: string[];
  redFlags: string[];
  questionsForVet: string[];
  recommendedNextStep: string;
  homeCareWarning: string;
  disclaimer: string;
};

export function normalizeGeminiReport(value: Partial<GeminiPetReport>): GeminiPetReport {
  return {
    summary: value.summary ?? "Reporte generado sin resumen disponible.",
    visibleObservations: value.visibleObservations ?? value.visualObservations ?? [],
    possibleConcerns: value.possibleConcerns ?? [],
    urgencyLevel: value.urgencyLevel ?? "recommended_visit",
    visualObservations: value.visualObservations ?? value.visibleObservations ?? [],
    redFlags: value.redFlags ?? [],
    questionsForVet: value.questionsForVet ?? [],
    recommendedNextStep: value.recommendedNextStep ?? "Consultar con una médica o médico veterinario.",
    homeCareWarning: value.homeCareWarning ?? "No administres medicamentos ni remedios sin indicación veterinaria.",
    disclaimer: value.disclaimer ?? GEMINI_VET_DISCLAIMER
  };
}

export async function generateGeminiPetReport(input: GeminiPetReportInput) {
  try {
    const response = await fetch("/api/gemini-pet-report", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...input, prompt: buildPetReportPrompt(input) })
    });
    if (!response.ok) throw new Error(await response.text());
    const json = await response.json();
    return normalizeGeminiReport(json.report);
  } catch {
    const fallback = generateOwnerPreReport({
      animalId: "fallback",
      symptoms: input.symptoms,
      duration: input.duration ?? "sin duración",
      severity: input.severity === "alta" ? "alta" : input.severity === "leve" ? "leve" : "moderada",
      appetite: input.appetite,
      waterIntake: input.waterIntake,
      energyLevel: input.energyLevel,
      imageDescription: input.imageBase64 ? "Imagen cargada para análisis simulado" : undefined
    });
    return normalizeGeminiReport({
      summary: fallback.summary,
      possibleConcerns: fallback.possibleConcerns ?? fallback.clinicalConsiderations,
      urgencyLevel:
        fallback.urgencyLevel === "Emergency" ? "emergency" :
        fallback.urgencyLevel === "Priority" ? "priority" :
        fallback.urgencyLevel === "Home monitoring" ? "home_monitoring" :
        "recommended_visit",
      visualObservations: fallback.imageAnalysis ? [fallback.imageAnalysis] : [],
      visibleObservations: fallback.imageAnalysis ? [fallback.imageAnalysis] : [],
      redFlags: ["Dificultad respiratoria", "Sangrado", "Convulsiones", "Deterioro rápido"],
      questionsForVet: fallback.suggestedQuestions,
      recommendedNextStep: fallback.recommendedNextStep,
      homeCareWarning: "No administres medicamentos sin indicación veterinaria.",
      disclaimer: fallback.disclaimer
    });
  }
}
