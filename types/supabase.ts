import { Species, VerificationStatus } from "@/types/domain";

export type ProfileRole = "pet_owner" | "clinic" | "veterinarian" | "admin";

export type ProfileRow = {
  id: string;
  role: ProfileRole | null;
  full_name: string | null;
  phone: string | null;
  avatar_url: string | null;
  created_at: string;
};

export type ClinicRow = {
  id: string;
  owner_id: string;
  name: string;
  description: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  logo_url: string | null;
  opening_hours: string | null;
  emergency_available: boolean;
  public_directory_enabled?: boolean;
  created_at: string;
};

export type ClinicServiceRow = {
  id: string;
  clinic_id: string;
  name: string;
  description: string | null;
  price_min: number | null;
  price_max: number | null;
  duration_minutes: number | null;
  active: boolean;
};

export type ClinicFeedbackRow = {
  id: string;
  clinic_id: string;
  owner_id: string;
  rating: number;
  comment: string | null;
  created_at: string;
};

export type VeterinarianRow = {
  id: string;
  profile_id: string;
  clinic_id: string;
  full_name: string;
  license_number: string | null;
  specialties: string[] | null;
  bio: string | null;
  active: boolean;
};

export type PetRow = {
  id: string;
  owner_id: string;
  name: string;
  species: Species;
  breed: string | null;
  sex: string | null;
  birthdate: string | null;
  weight: number | null;
  color: string | null;
  microchip_id: string | null;
  sterilized: boolean;
  allergies: string[] | null;
  chronic_conditions: string[] | null;
  current_medications: string[] | null;
  diet: string | null;
  behavior_notes: string | null;
  emergency_notes: string | null;
  primary_clinic_id: string | null;
  created_at: string;
};

export type PetPhotoRow = {
  id: string;
  pet_id: string;
  owner_id: string;
  image_url: string;
  notes: string | null;
  ai_report_id: string | null;
  created_at: string;
};

export type MedicalRecordRow = {
  id: string;
  pet_id: string;
  clinic_id: string | null;
  veterinarian_id: string | null;
  created_by: string;
  record_type: string;
  title: string;
  description: string | null;
  verification_status: "owner_declared" | "clinic_verified";
  record_date: string;
  created_at: string;
};

export type VaccineRow = {
  id: string;
  pet_id: string;
  clinic_id: string | null;
  vaccine_name: string;
  species: Species;
  application_date: string;
  next_due_date: string | null;
  lot_number: string | null;
  manufacturer: string | null;
  route: string | null;
  application_site: string | null;
  notes: string | null;
  verification_status: VerificationStatus;
  created_at: string;
};

export type AIReportRow = {
  id: string;
  pet_id: string;
  owner_id: string;
  clinic_id: string | null;
  image_url: string | null;
  symptoms: string[] | null;
  report_json: Record<string, unknown>;
  urgency_level: string;
  disclaimer: string;
  reviewed_at?: string | null;
  reviewed_by?: string | null;
  created_at: string;
};

export type PetPassShareRow = {
  id: string;
  pet_id: string;
  owner_id: string;
  target_clinic_id: string | null;
  share_token: string;
  expires_at: string;
  accepted_at: string | null;
  created_at: string;
};

export type ClinicConnectionRow = {
  id: string;
  owner_id: string;
  clinic_id: string;
  pet_id: string | null;
  status: "pending" | "accepted" | "revoked";
  created_at: string;
};

export type PetOwnerProfileRow = {
  id: string;
  profile_id: string;
  full_name: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  emergency_contact_name: string | null;
  emergency_contact_phone: string | null;
  preferred_clinic_id: string | null;
  avatar_url: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
};

export type MedicalFileCategory =
  | "pet_photo"
  | "diagnostic_image"
  | "radiograph"
  | "lab_result"
  | "treatment_progress"
  | "prescription"
  | "other";

export type MedicalFileRow = {
  id: string;
  pet_id: string;
  clinic_id: string | null;
  uploaded_by: string;
  bucket: string;
  file_path: string;
  file_type: string | null;
  file_category: MedicalFileCategory;
  title: string | null;
  notes: string | null;
  verification_status: "owner_declared" | "clinic_verified";
  ai_report_id: string | null;
  created_at: string;
};

export type ConversationThreadRow = {
  id: string;
  pet_id: string | null;
  clinic_id: string;
  owner_id: string;
  veterinarian_id: string | null;
  subject: string | null;
  status: "open" | "closed";
  created_at: string;
  updated_at: string;
};

export type MessageRow = {
  id: string;
  thread_id: string;
  sender_id: string;
  body: string;
  attachment_url: string | null;
  attachment_type: string | null;
  read_at: string | null;
  created_at: string;
};
