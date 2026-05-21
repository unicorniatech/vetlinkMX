import { StyleSheet, Text, View } from "react-native";
import { AIReport } from "@/types/domain";
import { colors, spacing } from "@/styles/theme";
import { AppButton } from "./AppButton";
import { AppCard } from "./AppCard";
import { StatusBadge } from "./StatusBadge";

type Props = {
  report: AIReport;
  onConvert?: () => void;
};

export function AIReportCard({ report, onConvert }: Props) {
  return (
    <AppCard>
      <View style={styles.head}>
        <Text style={styles.title}>Pre-reporte IA</Text>
        <StatusBadge label={report.urgencyLevel} />
      </View>
      <Text style={styles.copy}>{report.summary}</Text>
      {report.appetite || report.waterIntake || report.energyLevel ? (
        <Text style={styles.copy}>Apetito: {report.appetite ?? "N/D"} · Agua: {report.waterIntake ?? "N/D"} · Energía: {report.energyLevel ?? "N/D"}</Text>
      ) : null}
      {report.possibleConcerns?.length ? (
        <>
          <Text style={styles.subhead}>Posibles preocupaciones</Text>
          {report.possibleConcerns.map((item) => <Text key={item} style={styles.copy}>- {item}</Text>)}
        </>
      ) : null}
      {report.signsToMonitor?.length ? (
        <>
          <Text style={styles.subhead}>Signos a monitorear</Text>
          {report.signsToMonitor.map((item) => <Text key={item} style={styles.copy}>- {item}</Text>)}
        </>
      ) : null}
      {report.recommendedNextStep ? (
        <>
          <Text style={styles.subhead}>Siguiente paso recomendado</Text>
          <Text style={styles.copy}>{report.recommendedNextStep}</Text>
        </>
      ) : null}
      <Text style={styles.subhead}>Consideraciones clínicas</Text>
      {report.clinicalConsiderations.map((item) => (
        <Text key={item} style={styles.copy}>- {item}</Text>
      ))}
      <Text style={styles.subhead}>Preguntas sugeridas</Text>
      {report.suggestedQuestions.map((item) => (
        <Text key={item} style={styles.copy}>- {item}</Text>
      ))}
      {report.imageAnalysis ? <Text style={styles.copy}>{report.imageAnalysis}</Text> : null}
      <Text style={styles.disclaimer}>Esto no es un diagnóstico y no sustituye la atención veterinaria profesional.</Text>
      <Text style={styles.disclaimer}>{report.disclaimer}</Text>
      {onConvert ? (
        <AppButton
          title={report.convertedToClinicNote ? "Convertido a nota clínica" : "Convertir a nota clínica"}
          icon="document-text-outline"
          variant={report.convertedToClinicNote ? "secondary" : "primary"}
          onPress={report.convertedToClinicNote ? undefined : onConvert}
        />
      ) : null}
    </AppCard>
  );
}

const styles = StyleSheet.create({
  head: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.sm,
    flexWrap: "wrap"
  },
  title: {
    color: colors.slate,
    fontSize: 18,
    fontWeight: "900"
  },
  subhead: {
    color: colors.slate,
    fontWeight: "900",
    marginTop: spacing.sm
  },
  copy: {
    color: colors.slateMuted,
    lineHeight: 21
  },
  disclaimer: {
    color: colors.red,
    fontSize: 12,
    fontWeight: "800",
    lineHeight: 18
  }
});
