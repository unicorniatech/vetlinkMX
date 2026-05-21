import {
  AIReport,
  AnimalPatient,
  Clinic,
  PetOwner,
  SharedPetPass,
  Veterinarian,
  VisitRecord
} from "@/types/domain";
import { generateOwnerPreReport } from "@/services/aiAssistant";

export const mockOwner: PetOwner = {
  id: "owner-1",
  name: "Mariana López",
  email: "mariana@vetlink.mx",
  phone: "+52 55 1234 5678",
  role: "owner",
  address: "Coyoacán, CDMX",
  preferredClinicId: "clinic-1"
};

export const mockClinic: Clinic = {
  id: "clinic-1",
  name: "Clínica VerdeVet",
  address: "Av. Universidad 123, CDMX",
  phone: "+52 55 2222 9000",
  email: "hola@verde.vet",
  verificationStatus: "clinic-verified"
};

export const mockVet: Veterinarian = {
  id: "vet-1",
  name: "Dra. Sofía Hernández",
  email: "sofia@verde.vet",
  phone: "+52 55 2222 9001",
  role: "clinic",
  clinicId: "clinic-1",
  licenseNumber: "CED-998877",
  specialties: ["Medicina interna", "Dermatología"]
};

const lunaVisit: VisitRecord = {
  id: "visit-1",
  date: "2026-04-10",
  reason: "Revisión anual y vacuna",
  veterinarianId: "vet-1",
  diagnosis: [
    {
      id: "diag-1",
      title: "Paciente clínicamente estable",
      date: "2026-04-10",
      notes: "Exploración general sin hallazgos relevantes.",
      verificationStatus: "clinic-verified"
    }
  ],
  treatments: [],
  medications: [],
  vaccines: [
    {
      id: "vac-1",
      vaccineName: "Rabia",
      species: "dog",
      dateApplied: "2026-04-10",
      nextDueDate: "2027-04-10",
      lotNumber: "RB-2026-88",
      manufacturer: "VetBio",
      route: "Subcutánea",
      site: "Escápula derecha",
      notes: "Aplicación sin reacción inmediata.",
      verificationStatus: "clinic-verified"
    }
  ],
  deworming: [
    {
      id: "dew-1",
      productName: "Praziquantel + febantel",
      dateApplied: "2026-03-18",
      nextDueDate: "2026-06-18",
      verificationStatus: "clinic-verified"
    }
  ],
  weightRecords: [
    {
      id: "weight-1",
      date: "2026-04-10",
      weightKg: 18.7,
      verificationStatus: "clinic-verified"
    }
  ],
  files: [
    {
      id: "file-1",
      type: "lab",
      title: "Biometría hemática",
      date: "2026-04-10",
      notes: "Valores dentro de rango.",
      verificationStatus: "clinic-verified"
    }
  ],
  notes: "Continuar prevención mensual de ectoparásitos.",
  followUpDate: "2026-10-10",
  verificationStatus: "clinic-verified"
};

export const mockAnimals: AnimalPatient[] = [
  {
    id: "pet-1",
    ownerId: "owner-1",
    name: "Luna",
    species: "dog",
    breed: "Mestiza",
    sex: "female",
    birthdate: "2021-09-12",
    ageLabel: "4 años",
    weightKg: 18.7,
    weightHistory: lunaVisit.weightRecords,
    color: "Canela con blanco",
    microchipId: "MX-LUNA-00991",
    tattooId: "",
    sterilized: true,
    reproductiveStatus: "sterilized",
    allergies: ["Polen"],
    chronicConditions: ["Dermatitis estacional"],
    chronicDiseases: ["Dermatitis estacional"],
    currentMedicines: [
      {
        id: "med-1",
        name: "Omega 3",
        dosage: "1 cápsula",
        frequency: "Cada 24 h",
        startDate: "2026-04-10",
        notes: "Con alimento",
        verificationStatus: "clinic-verified"
      }
    ],
    vaccines: lunaVisit.vaccines,
    dewormingHistory: lunaVisit.deworming,
    diagnoses: lunaVisit.diagnosis,
    treatments: lunaVisit.treatments,
    files: lunaVisit.files,
    surgeries: ["Ovariohisterectomía 2023"],
    diet: "Croqueta dermatológica, 2 porciones al día",
    behaviorNotes: "Nerviosa en consulta, responde bien a premios.",
    emergencyNotes: "Contactar a Mariana antes de sedación. Alergia estacional documentada.",
    insuranceInfo: "Placeholder: sin póliza registrada",
    primaryClinic: "Clínica VerdeVet",
    primaryVeterinarian: "Dra. Sofía Hernández",
    ownerContact: "Mariana López · +52 55 1234 5678 · mariana@vetlink.mx",
    additionalCaregivers: ["Carlos López · +52 55 3333 4444"],
    documents: lunaVisit.files,
    notes: "Nerviosa en consulta, responde bien a premios.",
    photos: [],
    timeline: [lunaVisit],
    verificationStatus: "clinic-verified"
  },
  {
    id: "pet-2",
    ownerId: "owner-1",
    name: "Milo",
    species: "cat",
    breed: "Doméstico pelo corto",
    sex: "male",
    birthdate: "2023-01-20",
    ageLabel: "3 años",
    weightKg: 5.1,
    weightHistory: [],
    color: "Gris",
    microchipId: "",
    tattooId: "",
    sterilized: true,
    reproductiveStatus: "sterilized",
    allergies: [],
    chronicConditions: [],
    chronicDiseases: [],
    currentMedicines: [],
    vaccines: [
      {
        id: "vac-2",
        vaccineName: "FVRCP",
        species: "cat",
        dateApplied: "2026-02-02",
        nextDueDate: "2027-02-02",
        verificationStatus: "owner-declared"
      }
    ],
    dewormingHistory: [],
    diagnoses: [],
    treatments: [],
    files: [],
    surgeries: [],
    diet: "Alimento seco para gato adulto",
    behaviorNotes: "Se estresa con transportadora.",
    emergencyNotes: "No sale de casa. Tutor reporta buen manejo en brazos.",
    insuranceInfo: "Placeholder: sin póliza registrada",
    primaryClinic: "Clínica VerdeVet",
    primaryVeterinarian: "Dra. Sofía Hernández",
    ownerContact: "Mariana López · +52 55 1234 5678 · mariana@vetlink.mx",
    additionalCaregivers: [],
    documents: [],
    notes: "Vive dentro de casa.",
    photos: [],
    timeline: [],
    verificationStatus: "owner-declared"
  }
];

export const mockSharedPasses: SharedPetPass[] = [
  {
    id: "pass-1",
    animalId: "pet-1",
    ownerId: "owner-1",
    createdAt: "2026-05-20T12:00:00.000Z",
    expiresAt: "2026-05-27T12:00:00.000Z",
    shareUrl: "https://vetlink.mx/pass/pass-1",
    qrPayload: "vetlinkmx://petpass/pass-1",
    status: "pending-clinic-acceptance",
    verificationStatus: "owner-declared"
  }
];

export const mockAIReports: AIReport[] = [
  generateOwnerPreReport({
    animalId: "pet-1",
    symptoms: ["comezón intensa", "enrojecimiento en abdomen"],
    duration: "2 días",
    severity: "moderada",
    imageDescription: "Foto placeholder de zona irritada"
  })
];
