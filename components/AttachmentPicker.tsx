import * as ImagePicker from "expo-image-picker";
import { AppButton } from "@/components/AppButton";
import { UploadableFile } from "@/services/storageService";

export function AttachmentPicker({ onPick }: { onPick: (file: UploadableFile) => void }) {
  async function pick() {
    const result = await ImagePicker.launchImageLibraryAsync({ base64: true, quality: 0.7 });
    if (!result.canceled) {
      const asset = result.assets[0];
      onPick({ uri: asset.uri, base64: asset.base64 ?? undefined, mimeType: asset.mimeType ?? "image/jpeg", fileName: asset.fileName ?? undefined });
    }
  }
  return <AppButton title="Adjuntar" icon="attach-outline" variant="secondary" onPress={pick} />;
}
