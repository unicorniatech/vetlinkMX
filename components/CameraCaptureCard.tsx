import * as ImagePicker from "expo-image-picker";
import { StyleSheet, Text, View } from "react-native";
import { AppButton } from "@/components/AppButton";
import { AppCard } from "@/components/AppCard";
import { colors, spacing } from "@/styles/theme";
import { UploadableFile } from "@/services/storageService";

type Props = {
  title?: string;
  onCapture: (file: UploadableFile) => void;
};

export function CameraCaptureCard({ title = "Captura de imagen", onCapture }: Props) {
  async function pick(useCamera: boolean) {
    const result = useCamera
      ? await ImagePicker.launchCameraAsync({ base64: true, quality: 0.7 })
      : await ImagePicker.launchImageLibraryAsync({ base64: true, quality: 0.7, mediaTypes: ImagePicker.MediaTypeOptions.Images });
    if (!result.canceled) {
      const asset = result.assets[0];
      onCapture({
        uri: asset.uri,
        base64: asset.base64 ?? undefined,
        mimeType: asset.mimeType ?? "image/jpeg",
        fileName: asset.fileName ?? undefined
      });
    }
  }

  return (
    <AppCard style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.copy}>Toma una foto o selecciona una imagen de galería antes de enviar el pre-reporte.</Text>
      <View style={styles.actions}>
        <AppButton title="Tomar foto" icon="camera-outline" onPress={() => pick(true)} />
        <AppButton title="Elegir de galería" icon="image-outline" variant="secondary" onPress={() => pick(false)} />
      </View>
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 16 },
  title: { color: colors.slate, fontWeight: "900", fontSize: 18 },
  copy: { color: colors.slateMuted, lineHeight: 22 },
  actions: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm }
});
