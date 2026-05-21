import { useEffect, useState } from "react";
import { Text } from "react-native";
import { AppCard } from "@/components/AppCard";
import { AppShell } from "@/components/AppShell";
import { useAuth } from "@/hooks/useAuth";
import { getMyClinic, listClinicFeedback } from "@/services/clinicsService";
import { colors } from "@/styles/theme";
import { ClinicFeedbackRow } from "@/types/supabase";

export default function ClinicFeedbackScreen() {
  const { user, isConfigured } = useAuth();
  const [feedback, setFeedback] = useState<ClinicFeedbackRow[]>([]);
  useEffect(() => {
    if (!isConfigured || !user) return;
    getMyClinic(user.id).then(async (clinic) => clinic && setFeedback((await listClinicFeedback(clinic.id)) ?? [])).catch(() => undefined);
  }, [isConfigured, user]);
  return (
    <AppShell title="Opiniones" subtitle="Comentarios de tutores conectados.">
      {feedback.length === 0 ? <AppCard><Text style={{ color: colors.slateMuted }}>Aún no hay opiniones.</Text></AppCard> : feedback.map((item) => (
        <AppCard key={item.id}><Text style={{ color: colors.slate, fontWeight: "900" }}>{item.rating}/5</Text><Text style={{ color: colors.slateMuted }}>{item.comment}</Text></AppCard>
      ))}
    </AppShell>
  );
}
