import { Platform, StyleSheet, Text, View } from "react-native";
import QRCode from "react-native-qrcode-svg";
import { SharedPetPass } from "@/types/domain";
import { colors, spacing } from "@/styles/theme";
import { AppCard } from "./AppCard";
import { StatusBadge } from "./StatusBadge";

export function PetPassShareCard({ pass }: { pass: SharedPetPass }) {
  return (
    <AppCard>
      <View style={styles.head}>
        <Text style={styles.title}>PetPass compartible</Text>
        <StatusBadge label={pass.status} tone={pass.status === "accepted" ? "green" : "orange"} />
      </View>
      <View style={styles.qrWrap}>
        <QRCode value={pass.qrPayload} size={150} />
      </View>
      <Text style={styles.copy}>QR: {pass.qrPayload}</Text>
      <Text style={styles.copy}>WhatsApp/enlace: {pass.shareUrl}</Text>
      <Text style={styles.copy}>NFC: flujo simulado listo para enlazar una etiqueta física.</Text>
      <Text style={styles.disclaimer}>
        La clínica debe aceptar este PetPass antes de importarlo a expedientes oficiales.
      </Text>
      {Platform.OS === "web" ? <Text style={styles.copy}>En web se puede copiar el enlace manualmente.</Text> : null}
    </AppCard>
  );
}

const styles = StyleSheet.create({
  head: {
    flexDirection: "row",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: spacing.sm
  },
  title: {
    color: colors.slate,
    fontSize: 18,
    fontWeight: "900"
  },
  qrWrap: {
    alignSelf: "center",
    padding: spacing.md,
    backgroundColor: colors.white,
    borderRadius: 8
  },
  copy: {
    color: colors.slateMuted,
    lineHeight: 21
  },
  disclaimer: {
    color: colors.orange,
    fontWeight: "800",
    lineHeight: 20
  }
});
