import {
  ReproductiveStatus,
  Sex,
  Species,
  UrgencyLevel,
  VaccineCatalogItem,
  VerificationStatus
} from "@/types/domain";

export const speciesLabels: Record<Species, string> = {
  dog: "Perro",
  cat: "Gato",
  horse: "Caballo",
  cow: "Bovino",
  hamster: "Hámster",
  rabbit: "Conejo",
  bird: "Ave",
  reptile: "Reptil",
  other: "Otro"
};

export const sexLabels: Record<Sex, string> = {
  female: "Hembra",
  male: "Macho",
  unknown: "No especificado"
};

export const reproductiveStatusLabels: Record<ReproductiveStatus, string> = {
  intact: "Entero",
  sterilized: "Esterilizado",
  pregnant: "Gestante",
  lactating: "Lactando",
  unknown: "No especificado"
};

export const verificationStatusLabels: Record<VerificationStatus, string> = {
  "owner-declared": "Declarado por tutor",
  "clinic-verified": "Verificado por clínica"
};

export const urgencyLabels: Record<UrgencyLevel, string> = {
  Emergency: "Urgencia",
  Priority: "Prioritario",
  "Recommended visit": "Consulta recomendada",
  "Home monitoring": "Monitoreo en casa"
};

export const vaccineCategoryLabels: Record<VaccineCatalogItem["category"], string> = {
  core: "Esencial",
  "non-core": "No esencial",
  "risk-based": "Según riesgo",
  regulatory: "Regulatoria"
};

export const fileTypeLabels: Record<"image" | "lab" | "radiology" | "document", string> = {
  image: "Imagen",
  lab: "Laboratorio",
  radiology: "Radiología",
  document: "Documento"
};

export const petPassStatusLabels: Record<string, string> = {
  "pending-clinic-acceptance": "Pendiente de aceptación",
  accepted: "Aceptado",
  expired: "Expirado"
};

export function formatLabel(value: string) {
  return (
    speciesLabels[value as Species] ??
    sexLabels[value as Sex] ??
    reproductiveStatusLabels[value as ReproductiveStatus] ??
    verificationStatusLabels[value as VerificationStatus] ??
    urgencyLabels[value as UrgencyLevel] ??
    vaccineCategoryLabels[value as VaccineCatalogItem["category"]] ??
    fileTypeLabels[value as keyof typeof fileTypeLabels] ??
    petPassStatusLabels[value] ??
    value
  );
}
