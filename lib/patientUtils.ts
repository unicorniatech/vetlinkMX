import { AnimalPatient } from "@/types/domain";

export function calculateAgeLabel(birthdate?: string) {
  if (!birthdate) return "Edad por confirmar";
  const date = new Date(birthdate);
  if (Number.isNaN(date.getTime())) return "Fecha inválida";
  const now = new Date();
  let years = now.getFullYear() - date.getFullYear();
  const monthDelta = now.getMonth() - date.getMonth();
  if (monthDelta < 0 || (monthDelta === 0 && now.getDate() < date.getDate())) {
    years -= 1;
  }
  if (years <= 0) {
    const months = Math.max(0, monthDelta + 12 * (now.getFullYear() - date.getFullYear()));
    return `${months} mes(es)`;
  }
  return `${years} año(s)`;
}

export function isValidISODate(value: string) {
  if (!value) return true;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00`);
  return !Number.isNaN(date.getTime());
}

export function csvToList(value: string) {
  return value.split(",").map((item) => item.trim()).filter(Boolean);
}

export function listToCsv(value: string[]) {
  return value.join(", ");
}

export function getPatientSearchText(animal: AnimalPatient) {
  return [
    animal.name,
    animal.species,
    animal.breed,
    animal.ownerContact,
    animal.verificationStatus,
    animal.primaryClinic,
    animal.primaryVeterinarian
  ]
    .join(" ")
    .toLowerCase();
}
