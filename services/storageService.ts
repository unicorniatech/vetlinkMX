import { decode } from "base64-arraybuffer";
import { requireSupabase } from "@/lib/supabase";

export const storageBuckets = {
  petPhotos: "pet-photos",
  clinicLogos: "clinic-logos",
  medicalFiles: "medical-files",
  diagnosticImages: "diagnostic-images",
  radiographs: "radiographs",
  labResults: "lab-results",
  treatmentProgress: "treatment-progress",
  ownerAvatars: "owner-avatars",
  chatAttachments: "chat-attachments"
} as const;

export type UploadableFile = {
  uri?: string;
  base64?: string;
  mimeType?: string;
  fileName?: string;
};

function extensionFromMime(mimeType = "image/jpeg") {
  if (mimeType.includes("png")) return "png";
  if (mimeType.includes("pdf")) return "pdf";
  if (mimeType.includes("webp")) return "webp";
  return "jpg";
}

function cleanName(name: string) {
  return name.replace(/[^a-zA-Z0-9._-]/g, "-");
}

export function buildStoragePath(prefix: string, file: UploadableFile) {
  const fileName = file.fileName ? cleanName(file.fileName) : `${Date.now()}.${extensionFromMime(file.mimeType)}`;
  return `${prefix}/${fileName}`;
}

export async function uploadBase64File(bucket: string, path: string, base64: string, contentType: string) {
  const client = requireSupabase();
  const { data, error } = await client.storage.from(bucket).upload(path, decode(base64), {
    contentType,
    upsert: true
  });
  if (error) throw error;
  return data.path;
}

export async function uploadFile(bucket: string, path: string, file: UploadableFile) {
  if (file.base64) {
    return uploadBase64File(bucket, path, file.base64, file.mimeType ?? "application/octet-stream");
  }
  if (!file.uri) throw new Error("Archivo sin URI o base64.");
  const response = await fetch(file.uri);
  const blob = await response.blob();
  const client = requireSupabase();
  const { data, error } = await client.storage.from(bucket).upload(path, blob, {
    contentType: file.mimeType ?? blob.type ?? "application/octet-stream",
    upsert: true
  });
  if (error) throw error;
  return data.path;
}

export function getPublicUrl(bucket: string, path: string) {
  const client = requireSupabase();
  return client.storage.from(bucket).getPublicUrl(path).data.publicUrl;
}

export async function uploadOwnerAvatar(profileId: string, file: UploadableFile) {
  return uploadFile(storageBuckets.ownerAvatars, buildStoragePath(profileId, file), file);
}

export async function uploadPetPhoto(petId: string, file: UploadableFile) {
  return uploadFile(storageBuckets.petPhotos, buildStoragePath(petId, file), file);
}

export async function uploadDiagnosticImage(petId: string, file: UploadableFile) {
  return uploadFile(storageBuckets.diagnosticImages, buildStoragePath(petId, file), file);
}

export async function uploadRadiograph(petId: string, file: UploadableFile) {
  return uploadFile(storageBuckets.radiographs, buildStoragePath(petId, file), file);
}

export async function uploadLabResult(petId: string, file: UploadableFile) {
  return uploadFile(storageBuckets.labResults, buildStoragePath(petId, file), file);
}

export async function uploadTreatmentProgressImage(petId: string, file: UploadableFile) {
  return uploadFile(storageBuckets.treatmentProgress, buildStoragePath(petId, file), file);
}

export async function uploadClinicLogo(clinicId: string, file: UploadableFile) {
  return uploadFile(storageBuckets.clinicLogos, buildStoragePath(clinicId, file), file);
}

export async function uploadChatAttachment(threadId: string, file: UploadableFile) {
  return uploadFile(storageBuckets.chatAttachments, buildStoragePath(threadId, file), file);
}

export async function uploadUriPlaceholder(bucket: string, path: string, uri: string) {
  return `${bucket}/${path}?source=${encodeURIComponent(uri)}`;
}
