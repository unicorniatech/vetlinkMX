import { Text } from "react-native";
import { AppCard } from "@/components/AppCard";
import { colors } from "@/styles/theme";

export function LinkedPetContextCard({ petName, subject }: { petName?: string; subject?: string | null }) {
  return (
    <AppCard>
      <Text style={{ color: colors.slate, fontWeight: "900" }}>{subject || "Conversación clínica"}</Text>
      <Text style={{ color: colors.slateMuted }}>Paciente: {petName || "Sin paciente vinculado"}</Text>
    </AppCard>
  );
}
