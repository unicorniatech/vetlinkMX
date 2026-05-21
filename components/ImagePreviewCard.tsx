import { Image, StyleSheet, Text } from "react-native";
import { AppCard } from "@/components/AppCard";
import { colors, spacing } from "@/styles/theme";

type Props = {
  uri?: string;
  title?: string;
  notes?: string;
};

export function ImagePreviewCard({ uri, title = "Vista previa", notes }: Props) {
  return (
    <AppCard style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      {uri ? <Image source={{ uri }} style={styles.image} resizeMode="cover" /> : <Text style={styles.empty}>Sin imagen seleccionada.</Text>}
      {notes ? <Text style={styles.copy}>{notes}</Text> : null}
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 16 },
  title: { color: colors.slate, fontWeight: "900", fontSize: 16 },
  image: { width: "100%", height: 220, borderRadius: 12, backgroundColor: colors.gray, marginTop: spacing.sm },
  empty: { color: colors.slateMuted, lineHeight: 22 },
  copy: { color: colors.slateMuted, lineHeight: 22 }
});
