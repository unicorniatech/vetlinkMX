import { requireSupabase, supabase } from "@/lib/supabase";
import { AnimalPatient } from "@/types/domain";
import { PetPhotoRow, PetRow } from "@/types/supabase";
import { calculateAgeLabel } from "@/lib/patientUtils";

export function petRowToAnimal(row: PetRow): AnimalPatient {
  return {
    id: row.id,
    ownerId: row.owner_id,
    name: row.name,
    species: row.species,
    breed: row.breed ?? "",
    sex: (row.sex as AnimalPatient["sex"]) ?? "unknown",
    birthdate: row.birthdate ?? "",
    ageLabel: calculateAgeLabel(row.birthdate ?? undefined),
    weightKg: row.weight ?? 0,
    weightHistory: [],
    color: row.color ?? "",
    microchipId: row.microchip_id ?? "",
    tattooId: "",
    sterilized: row.sterilized,
    reproductiveStatus: row.sterilized ? "sterilized" : "unknown",
    allergies: row.allergies ?? [],
    chronicConditions: row.chronic_conditions ?? [],
    chronicDiseases: row.chronic_conditions ?? [],
    currentMedicines: [],
    vaccines: [],
    dewormingHistory: [],
    diagnoses: [],
    treatments: [],
    files: [],
    surgeries: [],
    diet: row.diet ?? "",
    behaviorNotes: row.behavior_notes ?? "",
    emergencyNotes: row.emergency_notes ?? "",
    insuranceInfo: "",
    primaryClinic: row.primary_clinic_id ?? "",
    primaryVeterinarian: "",
    ownerContact: "",
    additionalCaregivers: [],
    documents: [],
    notes: "",
    photos: [],
    timeline: [],
    verificationStatus: "owner-declared"
  };
}

export function animalToPetInsert(animal: AnimalPatient, ownerId: string) {
  return {
    owner_id: ownerId,
    name: animal.name,
    species: animal.species,
    breed: animal.breed,
    sex: animal.sex,
    birthdate: animal.birthdate || null,
    weight: animal.weightKg,
    color: animal.color,
    microchip_id: animal.microchipId || null,
    sterilized: animal.sterilized,
    allergies: animal.allergies,
    chronic_conditions: animal.chronicDiseases,
    current_medications: animal.currentMedicines.map((item) => item.name),
    diet: animal.diet,
    behavior_notes: animal.behaviorNotes,
    emergency_notes: animal.emergencyNotes,
    primary_clinic_id: animal.primaryClinic || null
  };
}

export async function listPets(ownerId?: string) {
  if (!supabase) return null;
  let query = supabase.from("pets").select("*").order("created_at", { ascending: false });
  if (ownerId) query = query.eq("owner_id", ownerId);
  const { data, error } = await query;
  if (error) throw error;
  return (data as PetRow[]).map(petRowToAnimal);
}

export async function createPet(animal: AnimalPatient, ownerId: string) {
  const client = requireSupabase();
  const { data, error } = await client.from("pets").insert(animalToPetInsert(animal, ownerId)).select().single();
  if (error) throw error;
  return petRowToAnimal(data as PetRow);
}

export async function updatePet(animal: AnimalPatient) {
  const client = requireSupabase();
  const { data, error } = await client.from("pets").update(animalToPetInsert(animal, animal.ownerId)).eq("id", animal.id).select().single();
  if (error) throw error;
  return petRowToAnimal(data as PetRow);
}

export async function deletePet(id: string) {
  const client = requireSupabase();
  const { error } = await client.from("pets").delete().eq("id", id);
  if (error) throw error;
}

export async function listPetPhotos(petId: string) {
  if (!supabase) return null;
  const { data, error } = await supabase.from("pet_photos").select("*").eq("pet_id", petId).order("created_at", { ascending: false });
  if (error) throw error;
  return data as PetPhotoRow[];
}

export async function addPetPhoto(input: Omit<PetPhotoRow, "id" | "created_at">) {
  const client = requireSupabase();
  const { data, error } = await client.from("pet_photos").insert(input).select().single();
  if (error) throw error;
  return data as PetPhotoRow;
}
