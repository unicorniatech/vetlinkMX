export type GeminiPetReportInput = {
  petName?: string;
  species?: string;
  symptoms: string[];
  duration?: string;
  severity?: string;
  appetite?: string;
  waterIntake?: string;
  energyLevel?: string;
  relevantHistory?: string;
  currentMedications?: string[];
  allergies?: string[];
  recentVaccines?: string[];
  previousReports?: string[];
  imageBase64?: string;
  imageMimeType?: string;
};

export const GEMINI_VET_DISCLAIMER =
  "AI support only. Final diagnosis and treatment must be performed by a licensed veterinarian.";

export function buildPetReportPrompt(input: GeminiPetReportInput) {
  return `
You are a veterinary triage and documentation assistant for VetLink MX.
You must never provide a final diagnosis or treatment plan.
Return only valid JSON matching this shape:
{
  "summary": "...",
  "visibleObservations": [],
  "possibleConcerns": [],
  "urgencyLevel": "emergency | priority | recommended_visit | home_monitoring",
  "redFlags": [],
  "questionsForVet": [],
  "recommendedNextStep": "...",
  "homeCareWarning": "...",
  "disclaimer": "${GEMINI_VET_DISCLAIMER}"
}

Context:
- Pet: ${input.petName ?? "unknown"}
- Species: ${input.species ?? "unknown"}
- Symptoms: ${input.symptoms.join(", ")}
- Duration: ${input.duration ?? "not provided"}
- Severity: ${input.severity ?? "not provided"}
- Appetite: ${input.appetite ?? "not provided"}
- Water intake: ${input.waterIntake ?? "not provided"}
- Energy level: ${input.energyLevel ?? "not provided"}
- Relevant history: ${input.relevantHistory ?? "not provided"}
- Current medications: ${input.currentMedications?.join(", ") ?? "not provided"}
- Allergies: ${input.allergies?.join(", ") ?? "not provided"}
- Recent vaccines: ${input.recentVaccines?.join(", ") ?? "not provided"}
- Previous AI reports: ${input.previousReports?.join(" | ") ?? "not provided"}

Safety:
- Use cautious language: "possible", "could be", "monitor".
- Include urgent escalation signs when relevant.
- Recommend veterinarian evaluation when appropriate.
- Never prescribe medication.
- If emergency signs are present, strongly recommend immediate veterinary attention.
`.trim();
}

export function buildClinicSummaryPrompt(reportJson: Record<string, unknown>) {
  return `
Summarize this owner AI pre-report into a concise veterinary clinic note in Spanish.
Do not diagnose. Preserve safety caveats.
Return JSON with: summary, clinicNote, questionsForOwner, disclaimer.

Report:
${JSON.stringify(reportJson)}
`.trim();
}
