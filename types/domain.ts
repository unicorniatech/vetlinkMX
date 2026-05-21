export type Role = "owner" | "clinic";

export type Species =
  | "dog"
  | "cat"
  | "horse"
  | "cow"
  | "hamster"
  | "rabbit"
  | "bird"
  | "reptile"
  | "other";

export type VerificationStatus = "owner-declared" | "clinic-verified";

export type Sex = "female" | "male" | "unknown";
export type ReproductiveStatus = "intact" | "sterilized" | "pregnant" | "lactating" | "unknown";

export type UrgencyLevel =
  | "Emergency"
  | "Priority"
  | "Recommended visit"
  | "Home monitoring";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: Role;
}

export interface PetOwner extends User {
  role: "owner";
  address: string;
  preferredClinicId?: string;
}

export interface Clinic {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  verificationStatus: VerificationStatus;
}

export interface Veterinarian extends User {
  role: "clinic";
  clinicId: string;
  licenseNumber: string;
  specialties: string[];
}

export interface VaccineRecord {
  id: string;
  vaccineName: string;
  species: Species;
  dateApplied: string;
  nextDueDate: string;
  category?: VaccineCatalogItem["category"];
  recommendedAge?: string;
  boosterSchedule?: string;
  nextDoseSuggestion?: string;
  lotNumber?: string;
  manufacturer?: string;
  route?: string;
  site?: string;
  notes?: string;
  verificationStatus: VerificationStatus;
}

export interface MedicationRecord {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  startDate: string;
  endDate?: string;
  notes?: string;
  verificationStatus: VerificationStatus;
}

export interface DewormingRecord {
  id: string;
  productName: string;
  dateApplied: string;
  nextDueDate?: string;
  notes?: string;
  verificationStatus: VerificationStatus;
}

export interface DiagnosisRecord {
  id: string;
  title: string;
  date: string;
  notes: string;
  verificationStatus: VerificationStatus;
}

export interface TreatmentRecord {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate?: string;
  ownerInstructions: string;
  verificationStatus: VerificationStatus;
}

export interface WeightRecord {
  id: string;
  date: string;
  weightKg: number;
  verificationStatus: VerificationStatus;
}

export interface FileRecord {
  id: string;
  type: "image" | "lab" | "radiology" | "document";
  title: string;
  date: string;
  uri?: string;
  notes?: string;
  verificationStatus: VerificationStatus;
}

export interface VisitRecord {
  id: string;
  date: string;
  reason: string;
  veterinarianId: string;
  diagnosis: DiagnosisRecord[];
  treatments: TreatmentRecord[];
  medications: MedicationRecord[];
  vaccines: VaccineRecord[];
  deworming: DewormingRecord[];
  weightRecords: WeightRecord[];
  files: FileRecord[];
  notes: string;
  followUpDate?: string;
  verificationStatus: VerificationStatus;
}

export interface AIReport {
  id: string;
  animalId: string;
  createdAt: string;
  symptoms: string[];
  duration: string;
  severity: "leve" | "moderada" | "alta";
  urgencyLevel: UrgencyLevel;
  summary: string;
  appetite?: string;
  waterIntake?: string;
  energyLevel?: string;
  possibleConcerns?: string[];
  signsToMonitor?: string[];
  recommendedNextStep?: string;
  clinicalConsiderations: string[];
  suggestedQuestions: string[];
  imageAnalysis?: string;
  disclaimer: string;
  convertedToClinicNote?: boolean;
}

export interface AnimalPatient {
  id: string;
  ownerId: string;
  name: string;
  species: Species;
  breed: string;
  sex: Sex;
  birthdate?: string;
  ageLabel: string;
  weightKg: number;
  weightHistory: WeightRecord[];
  color: string;
  microchipId?: string;
  tattooId?: string;
  sterilized: boolean;
  reproductiveStatus: ReproductiveStatus;
  allergies: string[];
  chronicConditions: string[];
  chronicDiseases: string[];
  currentMedicines: MedicationRecord[];
  vaccines: VaccineRecord[];
  dewormingHistory: DewormingRecord[];
  diagnoses: DiagnosisRecord[];
  treatments: TreatmentRecord[];
  files: FileRecord[];
  surgeries: string[];
  diet: string;
  behaviorNotes: string;
  emergencyNotes: string;
  insuranceInfo?: string;
  primaryClinic?: string;
  primaryVeterinarian?: string;
  ownerContact: string;
  additionalCaregivers: string[];
  documents: FileRecord[];
  notes: string;
  photos: string[];
  timeline: VisitRecord[];
  verificationStatus: VerificationStatus;
}

export interface SharedPetPass {
  id: string;
  animalId: string;
  ownerId: string;
  createdAt: string;
  expiresAt: string;
  shareUrl: string;
  qrPayload: string;
  status: "pending-clinic-acceptance" | "accepted" | "expired";
  verificationStatus: VerificationStatus;
}

export interface VaccineCatalogItem {
  id: string;
  name: string;
  species: Species;
  category: "core" | "non-core" | "risk-based" | "regulatory";
  recommendedAge: string;
  boosterSchedule: string;
  nextDoseSuggestion: string;
  notes: string;
  sourceLabel: string;
}
