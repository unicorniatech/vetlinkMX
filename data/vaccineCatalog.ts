import { VaccineCatalogItem } from "@/types/domain";

export const vaccineCatalog: VaccineCatalogItem[] = [
  {
    id: "dog-rabies",
    name: "Rabia",
    species: "dog",
    category: "regulatory",
    recommendedAge: "Desde 12 semanas",
    boosterSchedule: "Refuerzo anual o según norma local",
    nextDoseSuggestion: "12 meses después de la aplicación",
    notes: "Validar requisitos municipales y certificado oficial.",
    sourceLabel: "Referencia local por validar"
  },
  {
    id: "dog-dhpp",
    name: "DHPP",
    species: "dog",
    category: "core",
    recommendedAge: "6-8 semanas, serie inicial",
    boosterSchedule: "Cada 3-4 semanas hasta 16 semanas; después anual",
    nextDoseSuggestion: "3-4 semanas si está en serie inicial",
    notes: "Moquillo, hepatitis, parvovirus y parainfluenza.",
    sourceLabel: "WSAVA/AAHA por validar"
  },
  {
    id: "dog-bordetella",
    name: "Bordetella",
    species: "dog",
    category: "risk-based",
    recommendedAge: "Según exposición",
    boosterSchedule: "Cada 6-12 meses si hay riesgo",
    nextDoseSuggestion: "6 meses en guardería o estética frecuente",
    notes: "Revisar exposición a pensiones, parques y viajes.",
    sourceLabel: "AAHA por validar"
  },
  {
    id: "dog-lepto",
    name: "Leptospirosis",
    species: "dog",
    category: "risk-based",
    recommendedAge: "Desde 8-12 semanas",
    boosterSchedule: "Inicial de 2 dosis; refuerzo anual",
    nextDoseSuggestion: "2-4 semanas si es primera dosis",
    notes: "Considerar riesgo ambiental y zoonótico.",
    sourceLabel: "AAHA por validar"
  },
  {
    id: "cat-rabies",
    name: "Rabia",
    species: "cat",
    category: "regulatory",
    recommendedAge: "Desde 12 semanas",
    boosterSchedule: "Anual o según etiqueta/norma",
    nextDoseSuggestion: "12 meses después de la aplicación",
    notes: "Validar si el paciente sale de casa o viaja.",
    sourceLabel: "AAFP por validar"
  },
  {
    id: "cat-fvrcp",
    name: "FVRCP",
    species: "cat",
    category: "core",
    recommendedAge: "6-8 semanas, serie inicial",
    boosterSchedule: "Cada 3-4 semanas hasta 16-20 semanas; después refuerzo",
    nextDoseSuggestion: "3-4 semanas si está en serie inicial",
    notes: "Rinotraqueitis, calicivirus y panleucopenia.",
    sourceLabel: "AAFP por validar"
  },
  {
    id: "cat-felv",
    name: "FeLV",
    species: "cat",
    category: "risk-based",
    recommendedAge: "Desde 8 semanas si hay riesgo",
    boosterSchedule: "Serie inicial de 2 dosis; refuerzo según riesgo",
    nextDoseSuggestion: "3-4 semanas para segunda dosis",
    notes: "Probar FeLV antes de iniciar cuando sea clínicamente indicado.",
    sourceLabel: "AAFP por validar"
  },
  {
    id: "horse-tetanus",
    name: "Tétanos",
    species: "horse",
    category: "core",
    recommendedAge: "Potro según protocolo veterinario",
    boosterSchedule: "Anual; refuerzo ante heridas de riesgo",
    nextDoseSuggestion: "12 meses después o antes si hay herida",
    notes: "Registrar heridas recientes y estado reproductivo.",
    sourceLabel: "AAEP por validar"
  },
  {
    id: "horse-influenza",
    name: "Influenza",
    species: "horse",
    category: "risk-based",
    recommendedAge: "Según movilidad y exposición",
    boosterSchedule: "Cada 6-12 meses según riesgo",
    nextDoseSuggestion: "6 meses si compite o viaja",
    notes: "Importante para caballos con traslados frecuentes.",
    sourceLabel: "AAEP por validar"
  },
  {
    id: "horse-rabies",
    name: "Rabia",
    species: "horse",
    category: "core",
    recommendedAge: "Según criterio veterinario",
    boosterSchedule: "Anual",
    nextDoseSuggestion: "12 meses después de la aplicación",
    notes: "Validar riesgo regional y normativa.",
    sourceLabel: "AAEP por validar"
  },
  {
    id: "cow-clostridial",
    name: "Clostridial",
    species: "cow",
    category: "core",
    recommendedAge: "Becerros según calendario productivo",
    boosterSchedule: "Refuerzos según biológico y sistema",
    nextDoseSuggestion: "2-4 semanas si el producto requiere segunda dosis",
    notes: "Ajustar por edad, lote, preñez y manejo.",
    sourceLabel: "Buiatría por validar"
  },
  {
    id: "cow-brucellosis",
    name: "Brucelosis por validar",
    species: "cow",
    category: "regulatory",
    recommendedAge: "Según norma sanitaria aplicable",
    boosterSchedule: "Validar con autoridad y MVZ acreditado",
    nextDoseSuggestion: "No sugerir sin validación normativa",
    notes: "Flujo por validar: requiere validación oficial.",
    sourceLabel: "SENASICA por validar"
  },
  {
    id: "cow-respiratory",
    name: "Complejo respiratorio por validar",
    species: "cow",
    category: "risk-based",
    recommendedAge: "Según etapa productiva y riesgo",
    boosterSchedule: "Según biológico, lote y presión de infección",
    nextDoseSuggestion: "Programar con base en protocolo de hato",
    notes: "Considerar IBR, BVD, PI3 y BRSV según región.",
    sourceLabel: "Buiatría por validar"
  }
];

export function findVaccineCatalogItem(name: string, species?: string) {
  const normalized = name.trim().toLowerCase();
  return vaccineCatalog.find(
    (item) =>
      item.name.toLowerCase().includes(normalized) &&
      (!species || item.species === species)
  );
}

export function searchVaccineCatalog(name: string, species?: string) {
  const normalized = name.trim().toLowerCase();
  if (!normalized) {
    return vaccineCatalog.filter((item) => !species || item.species === species).slice(0, 6);
  }
  return vaccineCatalog
    .filter((item) => {
      const haystack = `${item.name} ${item.category} ${item.notes}`.toLowerCase();
      return haystack.includes(normalized) && (!species || item.species === species);
    })
    .slice(0, 8);
}
