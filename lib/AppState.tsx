import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, PropsWithChildren, useContext, useEffect, useMemo, useState } from "react";
import { mockAIReports, mockAnimals, mockClinic, mockOwner, mockSharedPasses, mockVet } from "@/data/mockData";
import {
  AIReport,
  AnimalPatient,
  Clinic,
  DewormingRecord,
  DiagnosisRecord,
  FileRecord,
  MedicationRecord,
  SharedPetPass,
  TreatmentRecord,
  VisitRecord,
  Veterinarian,
  VaccineRecord,
  VerificationStatus,
  WeightRecord
} from "@/types/domain";

const STORAGE_KEY = "vetlink-mx-state-v2";

type AppStateContextValue = {
  owner: typeof mockOwner;
  clinic: Clinic;
  vet: Veterinarian;
  animals: AnimalPatient[];
  aiReports: AIReport[];
  sharedPasses: SharedPetPass[];
  addAnimal: (animal: AnimalPatient) => void;
  updateAnimal: (animal: AnimalPatient) => void;
  deleteAnimal: (animalId: string) => void;
  createSharedPass: (animalId: string) => SharedPetPass;
  acceptSharedPass: (passId: string) => void;
  addAIReport: (report: AIReport) => void;
  convertReportToClinicNote: (reportId: string, animalId: string) => void;
  addVisit: (animalId: string, visit: VisitRecord) => void;
  updateVisit: (animalId: string, visit: VisitRecord) => void;
  deleteVisit: (animalId: string, visitId: string) => void;
  addVaccine: (animalId: string, vaccine: VaccineRecord) => void;
  updateVaccine: (animalId: string, vaccine: VaccineRecord) => void;
  deleteVaccine: (animalId: string, recordId: string) => void;
  addMedication: (animalId: string, medication: MedicationRecord) => void;
  updateMedication: (animalId: string, medication: MedicationRecord) => void;
  deleteMedication: (animalId: string, recordId: string) => void;
  addDeworming: (animalId: string, record: DewormingRecord) => void;
  updateDeworming: (animalId: string, record: DewormingRecord) => void;
  deleteDeworming: (animalId: string, recordId: string) => void;
  addDiagnosis: (animalId: string, record: DiagnosisRecord) => void;
  updateDiagnosis: (animalId: string, record: DiagnosisRecord) => void;
  deleteDiagnosis: (animalId: string, recordId: string) => void;
  addTreatment: (animalId: string, record: TreatmentRecord) => void;
  updateTreatment: (animalId: string, record: TreatmentRecord) => void;
  deleteTreatment: (animalId: string, recordId: string) => void;
  addWeight: (animalId: string, record: WeightRecord) => void;
  updateWeight: (animalId: string, record: WeightRecord) => void;
  deleteWeight: (animalId: string, recordId: string) => void;
  addFileRecord: (animalId: string, record: FileRecord) => void;
  updateFileRecord: (animalId: string, record: FileRecord) => void;
  deleteFileRecord: (animalId: string, recordId: string) => void;
  verifyAnimal: (animalId: string) => void;
  verifyRecord: (animalId: string, collection: MedicalCollection, recordId: string) => void;
  resetDemoData: () => void;
};

const AppStateContext = createContext<AppStateContextValue | undefined>(undefined);
export type MedicalCollection =
  | "vaccines"
  | "currentMedicines"
  | "dewormingHistory"
  | "diagnoses"
  | "treatments"
  | "weightHistory"
  | "files"
  | "documents"
  | "timeline";

type PersistedState = {
  animals: AnimalPatient[];
  sharedPasses: SharedPetPass[];
  aiReports: AIReport[];
};

function withAnimal(
  setAnimals: React.Dispatch<React.SetStateAction<AnimalPatient[]>>,
  animalId: string,
  updater: (animal: AnimalPatient) => AnimalPatient
) {
  setAnimals((current) => current.map((animal) => (animal.id === animalId ? updater(animal) : animal)));
}

function upsertRecord<T extends { id: string }>(records: T[], record: T) {
  return records.some((item) => item.id === record.id)
    ? records.map((item) => (item.id === record.id ? record : item))
    : [record, ...records];
}

function deleteRecord<T extends { id: string }>(records: T[], recordId: string) {
  return records.filter((item) => item.id !== recordId);
}

function markRecordVerified<T extends { id: string; verificationStatus: VerificationStatus }>(records: T[], recordId: string) {
  return records.map((item) =>
    item.id === recordId ? { ...item, verificationStatus: "clinic-verified" as const } : item
  );
}

export function AppStateProvider({ children }: PropsWithChildren) {
  const [animals, setAnimals] = useState<AnimalPatient[]>(mockAnimals);
  const [sharedPasses, setSharedPasses] = useState<SharedPetPass[]>(mockSharedPasses);
  const [aiReports, setAIReports] = useState<AIReport[]>(mockAIReports);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((value) => {
        if (!value) return;
        const parsed = JSON.parse(value) as PersistedState;
        setAnimals(parsed.animals ?? mockAnimals);
        setSharedPasses(parsed.sharedPasses ?? mockSharedPasses);
        setAIReports(parsed.aiReports ?? mockAIReports);
      })
      .catch(() => undefined)
      .finally(() => setHydrated(true));
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const payload: PersistedState = { animals, sharedPasses, aiReports };
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(payload)).catch(() => undefined);
  }, [animals, sharedPasses, aiReports, hydrated]);

  const value = useMemo<AppStateContextValue>(
    () => ({
      owner: mockOwner,
      clinic: mockClinic,
      vet: mockVet,
      animals,
      aiReports,
      sharedPasses,
      addAnimal: (animal) => setAnimals((current) => [animal, ...current]),
      updateAnimal: (animal) =>
        setAnimals((current) => current.map((item) => (item.id === animal.id ? animal : item))),
      deleteAnimal: (animalId) => {
        setAnimals((current) => current.filter((item) => item.id !== animalId));
        setAIReports((current) => current.filter((item) => item.animalId !== animalId));
        setSharedPasses((current) => current.filter((item) => item.animalId !== animalId));
      },
      createSharedPass: (animalId) => {
        const pass: SharedPetPass = {
          id: `pass-${Date.now()}`,
          animalId,
          ownerId: mockOwner.id,
          createdAt: new Date().toISOString(),
          expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
          shareUrl: `https://vetlink.mx/pass/${animalId}-${Date.now()}`,
          qrPayload: `vetlinkmx://petpass/${animalId}-${Date.now()}`,
          status: "pending-clinic-acceptance",
          verificationStatus: "owner-declared"
        };
        setSharedPasses((current) => [pass, ...current]);
        return pass;
      },
      acceptSharedPass: (passId) => {
        setSharedPasses((current) =>
          current.map((pass) => (pass.id === passId ? { ...pass, status: "accepted" } : pass))
        );
      },
      addAIReport: (report) => setAIReports((current) => [report, ...current]),
      convertReportToClinicNote: (reportId, animalId) => {
        const report = aiReports.find((item) => item.id === reportId);
        if (!report) return;
        const noteVisit: VisitRecord = {
          id: `visit-ai-${Date.now()}`,
          date: new Date().toISOString().slice(0, 10),
          reason: "Nota generada desde pre-reporte del tutor",
          veterinarianId: mockVet.id,
          diagnosis: [],
          treatments: [],
          medications: [],
          vaccines: [],
          deworming: [],
          weightRecords: [],
          files: [],
          notes: `${report.summary}\n\nConsideraciones: ${report.clinicalConsiderations.join("; ")}`,
          verificationStatus: "clinic-verified"
        };
        setAnimals((current) =>
          current.map((animal) =>
              animal.id === animalId ? { ...animal, timeline: [noteVisit, ...animal.timeline] } : animal
          )
        );
        setAIReports((current) =>
          current.map((item) => (item.id === reportId ? { ...item, convertedToClinicNote: true } : item))
        );
      },
      addVisit: (animalId, visit) =>
        withAnimal(setAnimals, animalId, (animal) => ({ ...animal, timeline: upsertRecord(animal.timeline, visit) })),
      updateVisit: (animalId, visit) =>
        withAnimal(setAnimals, animalId, (animal) => ({ ...animal, timeline: upsertRecord(animal.timeline, visit) })),
      deleteVisit: (animalId, visitId) =>
        withAnimal(setAnimals, animalId, (animal) => ({ ...animal, timeline: deleteRecord(animal.timeline, visitId) })),
      addVaccine: (animalId, vaccine) =>
        withAnimal(setAnimals, animalId, (animal) => ({ ...animal, vaccines: upsertRecord(animal.vaccines, vaccine) })),
      updateVaccine: (animalId, vaccine) =>
        withAnimal(setAnimals, animalId, (animal) => ({ ...animal, vaccines: upsertRecord(animal.vaccines, vaccine) })),
      deleteVaccine: (animalId, recordId) =>
        withAnimal(setAnimals, animalId, (animal) => ({ ...animal, vaccines: deleteRecord(animal.vaccines, recordId) })),
      addMedication: (animalId, medication) =>
        withAnimal(setAnimals, animalId, (animal) => ({ ...animal, currentMedicines: upsertRecord(animal.currentMedicines, medication) })),
      updateMedication: (animalId, medication) =>
        withAnimal(setAnimals, animalId, (animal) => ({ ...animal, currentMedicines: upsertRecord(animal.currentMedicines, medication) })),
      deleteMedication: (animalId, recordId) =>
        withAnimal(setAnimals, animalId, (animal) => ({ ...animal, currentMedicines: deleteRecord(animal.currentMedicines, recordId) })),
      addDeworming: (animalId, record) =>
        withAnimal(setAnimals, animalId, (animal) => ({ ...animal, dewormingHistory: upsertRecord(animal.dewormingHistory, record) })),
      updateDeworming: (animalId, record) =>
        withAnimal(setAnimals, animalId, (animal) => ({ ...animal, dewormingHistory: upsertRecord(animal.dewormingHistory, record) })),
      deleteDeworming: (animalId, recordId) =>
        withAnimal(setAnimals, animalId, (animal) => ({ ...animal, dewormingHistory: deleteRecord(animal.dewormingHistory, recordId) })),
      addDiagnosis: (animalId, record) =>
        withAnimal(setAnimals, animalId, (animal) => ({ ...animal, diagnoses: upsertRecord(animal.diagnoses, record) })),
      updateDiagnosis: (animalId, record) =>
        withAnimal(setAnimals, animalId, (animal) => ({ ...animal, diagnoses: upsertRecord(animal.diagnoses, record) })),
      deleteDiagnosis: (animalId, recordId) =>
        withAnimal(setAnimals, animalId, (animal) => ({ ...animal, diagnoses: deleteRecord(animal.diagnoses, recordId) })),
      addTreatment: (animalId, record) =>
        withAnimal(setAnimals, animalId, (animal) => ({ ...animal, treatments: upsertRecord(animal.treatments, record) })),
      updateTreatment: (animalId, record) =>
        withAnimal(setAnimals, animalId, (animal) => ({ ...animal, treatments: upsertRecord(animal.treatments, record) })),
      deleteTreatment: (animalId, recordId) =>
        withAnimal(setAnimals, animalId, (animal) => ({ ...animal, treatments: deleteRecord(animal.treatments, recordId) })),
      addWeight: (animalId, record) =>
        withAnimal(setAnimals, animalId, (animal) => ({ ...animal, weightKg: record.weightKg, weightHistory: upsertRecord(animal.weightHistory, record) })),
      updateWeight: (animalId, record) =>
        withAnimal(setAnimals, animalId, (animal) => ({ ...animal, weightKg: record.weightKg, weightHistory: upsertRecord(animal.weightHistory, record) })),
      deleteWeight: (animalId, recordId) =>
        withAnimal(setAnimals, animalId, (animal) => ({ ...animal, weightHistory: deleteRecord(animal.weightHistory, recordId) })),
      addFileRecord: (animalId, record) =>
        withAnimal(setAnimals, animalId, (animal) => ({ ...animal, files: upsertRecord(animal.files, record) })),
      updateFileRecord: (animalId, record) =>
        withAnimal(setAnimals, animalId, (animal) => ({ ...animal, files: upsertRecord(animal.files, record) })),
      deleteFileRecord: (animalId, recordId) =>
        withAnimal(setAnimals, animalId, (animal) => ({ ...animal, files: deleteRecord(animal.files, recordId) })),
      verifyAnimal: (animalId) =>
        withAnimal(setAnimals, animalId, (animal) => ({ ...animal, verificationStatus: "clinic-verified" })),
      verifyRecord: (animalId, collection, recordId) =>
        withAnimal(setAnimals, animalId, (animal) => {
          if (collection === "timeline") {
            return { ...animal, timeline: markRecordVerified(animal.timeline, recordId) };
          }
          return {
            ...animal,
            [collection]: markRecordVerified(
              animal[collection] as Array<{ id: string; verificationStatus: VerificationStatus }>,
              recordId
            )
          };
        }),
      resetDemoData: () => {
        setAnimals(mockAnimals);
        setSharedPasses(mockSharedPasses);
        setAIReports(mockAIReports);
        AsyncStorage.removeItem(STORAGE_KEY).catch(() => undefined);
      }
    }),
    [animals, aiReports, sharedPasses, hydrated]
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error("useAppState must be used inside AppStateProvider");
  }
  return context;
}
