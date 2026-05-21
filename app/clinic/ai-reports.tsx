import { ScrollView } from "react-native";
import { AIReportCard } from "@/components/AIReportCard";
import { SectionHeader } from "@/components/SectionHeader";
import { useAppState } from "@/lib/AppState";
import { globalStyles } from "@/styles/theme";

export default function ClinicAIReportsScreen() {
  const { aiReports, animals, convertReportToClinicNote } = useAppState();
  return (
    <ScrollView style={globalStyles.screen} contentContainerStyle={globalStyles.content}>
      <SectionHeader title="Pre-reportes IA" subtitle="Reportes del tutor visibles para triage. Convertibles a nota clínica verificada." />
      {aiReports.map((report) => {
        const animal = animals.find((item) => item.id === report.animalId);
        return (
          <AIReportCard
            key={report.id}
            report={{ ...report, summary: `${animal?.name ?? "Paciente"}: ${report.summary}` }}
            onConvert={() => convertReportToClinicNote(report.id, report.animalId)}
          />
        );
      })}
    </ScrollView>
  );
}
