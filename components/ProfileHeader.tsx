import { StyleSheet, Text, View } from "react-native";
import { AnimalPatient } from "@/types/domain";
import { colors, spacing } from "@/styles/theme";
import { PetAvatar } from "./PetAvatar";
import { SpeciesBadge } from "./SpeciesBadge";
import { VerificationBadge } from "./VerificationBadge";

type Props = {
  animal: AnimalPatient;
  actions?: React.ReactNode;
};

export function ProfileHeader({ animal, actions }: Props) {
  return (
    <View style={styles.wrap}>
      <PetAvatar name={animal.name} species={animal.species} />
      <View style={styles.info}>
        <Text style={styles.name}>{animal.name}</Text>
        <Text style={styles.meta}>{animal.breed} · {animal.ageLabel} · {animal.weightKg} kg</Text>
        <View style={styles.badges}>
          <SpeciesBadge species={animal.species} />
          <VerificationBadge status={animal.verificationStatus} />
        </View>
      </View>
      {actions ? <View style={styles.actions}>{actions}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: colors.white,
    borderColor: colors.line,
    borderWidth: 1,
    borderRadius: 18,
    padding: spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    flexWrap: "wrap"
  },
  info: {
    flex: 1,
    minWidth: 220,
    gap: 5
  },
  name: {
    color: colors.slate,
    fontSize: 28,
    fontWeight: "900"
  },
  meta: {
    color: colors.slateMuted,
    lineHeight: 22
  },
  badges: {
    flexDirection: "row",
    gap: spacing.sm,
    flexWrap: "wrap"
  },
  actions: {
    flexDirection: "row",
    gap: spacing.sm,
    flexWrap: "wrap"
  }
});
