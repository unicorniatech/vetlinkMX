import { Text } from "react-native";
import { AppCard } from "@/components/AppCard";
import { colors } from "@/styles/theme";

export function LinkedAIReportCard({ reportId }: { reportId?: string }) {
  return (
    <AppCard>
      <Text style={{ color: colors.slate, fontWeight: "900" }}>Pre-reporte IA vinculado</Text>
      <Text style={{ color: colors.slateMuted }}>{reportId ?? "Sin reporte adjunto"}</Text>
    </AppCard>
  );
}
