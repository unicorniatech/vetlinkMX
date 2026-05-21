import { useState } from "react";
import { Text } from "react-native";
import { CameraCaptureCard } from "@/components/CameraCaptureCard";
import { ImagePreviewCard } from "@/components/ImagePreviewCard";
import { colors } from "@/styles/theme";
import { UploadableFile, uploadDiagnosticImage } from "@/services/storageService";

type Props = {
  petId: string;
  onReady: (file: UploadableFile, storagePath?: string) => void;
};

export function DiagnosticPhotoUploader({ petId, onReady }: Props) {
  const [file, setFile] = useState<UploadableFile | null>(null);
  const [message, setMessage] = useState("");

  async function handleCapture(nextFile: UploadableFile) {
    setFile(nextFile);
    try {
      const path = await uploadDiagnosticImage(petId, nextFile);
      setMessage("Imagen diagnóstica subida a Supabase Storage.");
      onReady(nextFile, path);
    } catch {
      setMessage("Imagen lista en modo local. Se subirá cuando Supabase Storage esté configurado.");
      onReady(nextFile);
    }
  }

  return (
    <>
      <CameraCaptureCard title="Imagen para apoyo diagnóstico" onCapture={handleCapture} />
      <ImagePreviewCard uri={file?.uri} title="Previsualización diagnóstica" notes={message} />
      {message ? <Text style={{ color: colors.greenDark, fontWeight: "900" }}>{message}</Text> : null}
    </>
  );
}
