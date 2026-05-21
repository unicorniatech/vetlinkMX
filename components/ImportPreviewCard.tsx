import { StyleSheet, Text, View } from "react-native";
import { AnimalPatient, SharedPetPass } from "@/types/domain";
import { colors, spacing } from "@/styles/theme";
import { AppButton } from "./AppButton";
import { AppCard } from "./AppCard";
import { PetAvatar } from "./PetAvatar";
import { StatusBadge } from "./StatusBadge";

type Props = {
  animal: AnimalPatient;
  pass: SharedPetPass;
  onAccept: () => void;
};

export function ImportPreviewCard({ animal, pass, onAccept }: Props) {
  return (
    <AppCard>
      <View style={styles.head}>
        <PetAvatar name={animal.name} species={animal.species} />
        <View style={styles.flex}>
          <Text style={styles.title}>{animal.name}</Text>
          <Text style={styles.copy}>{animal.species} - {animal.breed} - {animal.ageLabel}</Text>
          <StatusBadge label={animal.verificationStatus} />
        </View>
      </View>
      <Text style={styles.copy}>Alergias: {animal.allergies.join(", ") || "Sin alergias declaradas"}</Text>
      <Text style={styles.copy}>Condiciones crónicas: {animal.chronicConditions.join(", ") || "Sin condiciones declaradas"}</Text>
      <Text style={styles.copy}>Vacunas compartidas: {animal.vaccines.length}</Text>
      <Text style={styles.warning}>
        Estos datos están declarados por el tutor hasta que la clínica los acepte y valide.
      </Text>
      <AppButton
        title={pass.status === "accepted" ? "PetPass aceptado" : "Aceptar e importar"}
        icon="download-outline"
        onPress={pass.status === "accepted" ? undefined : onAccept}
        variant={pass.status === "accepted" ? "secondary" : "primary"}
      />
    </AppCard>
  );
}

const styles = StyleSheet.create({
  head: {
    flexDirection: "row",
    gap: spacing.md,
    alignItems: "center"
  },
  flex: {
    flex: 1,
    gap: 4
  },
  title: {
    color: colors.slate,
    fontSize: 18,
    fontWeight: "900"
  },
  copy: {
    color: colors.slateMuted,
    lineHeight: 21
  },
  warning: {
    color: colors.orange,
    fontWeight: "800",
    lineHeight: 20
  }
});
