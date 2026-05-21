import { Link, router } from "expo-router";
import { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { AIReportCard } from "@/components/AIReportCard";
import { AppButton } from "@/components/AppButton";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { FormDateInput } from "@/components/FormDateInput";
import { FormInput } from "@/components/FormInput";
import { FormSelect } from "@/components/FormSelect";
import { MedicalSectionCard } from "@/components/MedicalSectionCard";
import { ProfileHeader } from "@/components/ProfileHeader";
import { RecordEditorModal } from "@/components/RecordEditorModal";
import { TimelineItem } from "@/components/TimelineItem";
import { VerificationBadge } from "@/components/VerificationBadge";
import { useAppState } from "@/lib/AppState";
import { fileTypeLabels, formatLabel, reproductiveStatusLabels, sexLabels, speciesLabels } from "@/lib/labels";
import { colors, spacing } from "@/styles/theme";
import {
  AnimalPatient,
  DewormingRecord,
  DiagnosisRecord,
  FileRecord,
  MedicationRecord,
  TreatmentRecord,
  VerificationStatus,
  WeightRecord
} from "@/types/domain";

type Mode = "owner" | "clinic";
type SectionKey =
  | "overview"
  | "timeline"
  | "vaccines"
  | "deworming"
  | "medications"
  | "diagnoses"
  | "treatments"
  | "visits"
  | "weight"
  | "files"
  | "ai"
  | "reminders";
type EditorType = "medication" | "deworming" | "diagnosis" | "treatment" | "weight" | "file";

const sections: Array<{ key: SectionKey; label: string }> = [
  { key: "overview", label: "Resumen" },
  { key: "timeline", label: "Línea médica" },
  { key: "vaccines", label: "Vacunas" },
  { key: "deworming", label: "Desparasitación" },
  { key: "medications", label: "Medicamentos" },
  { key: "diagnoses", label: "Diagnósticos" },
  { key: "treatments", label: "Tratamientos" },
  { key: "visits", label: "Visitas" },
  { key: "weight", label: "Peso" },
  { key: "files", label: "Archivos" },
  { key: "ai", label: "IA" },
  { key: "reminders", label: "Recordatorios" }
];

type Draft = Record<string, string>;

export function PatientClinicalFile({ animal, mode }: { animal: AnimalPatient; mode: Mode }) {
  const app = useAppState();
  const [section, setSection] = useState<SectionKey>("overview");
  const [deletePetOpen, setDeletePetOpen] = useState(false);
  const [editor, setEditor] = useState<{ type: EditorType; id?: string } | null>(null);
  const [draft, setDraft] = useState<Draft>({});
  const [success, setSuccess] = useState("");

  const verificationStatus: VerificationStatus = mode === "clinic" ? "clinic-verified" : "owner-declared";
  const reports = app.aiReports.filter((report) => report.animalId === animal.id);

  const activeRecord = useMemo(() => {
    if (!editor?.id) return undefined;
    const maps = {
      medication: animal.currentMedicines,
      deworming: animal.dewormingHistory,
      diagnosis: animal.diagnoses,
      treatment: animal.treatments,
      weight: animal.weightHistory,
      file: animal.files
    };
    return maps[editor.type].find((item) => item.id === editor.id);
  }, [animal, editor]);

  function openEditor(type: EditorType, record?: { id: string }) {
    setEditor({ type, id: record?.id });
    setDraft(recordToDraft(record));
  }

  function closeEditor() {
    setEditor(null);
    setDraft({});
  }

  function saveRecord() {
    if (!editor) return;
    const id = editor.id ?? `${editor.type}-${Date.now()}`;
    if (editor.type === "medication") {
      const record: MedicationRecord = {
        id,
        name: draft.name ?? "",
        dosage: draft.dosage ?? "",
        frequency: draft.frequency ?? "",
        startDate: draft.startDate || today(),
        endDate: draft.endDate,
        notes: draft.notes,
        verificationStatus
      };
      editor.id ? app.updateMedication(animal.id, record) : app.addMedication(animal.id, record);
    }
    if (editor.type === "deworming") {
      const record: DewormingRecord = {
        id,
        productName: draft.productName ?? "",
        dateApplied: draft.dateApplied || today(),
        nextDueDate: draft.nextDueDate,
        notes: draft.notes,
        verificationStatus
      };
      editor.id ? app.updateDeworming(animal.id, record) : app.addDeworming(animal.id, record);
    }
    if (editor.type === "diagnosis") {
      const record: DiagnosisRecord = {
        id,
        title: draft.title ?? "",
        date: draft.date || today(),
        notes: draft.notes ?? "",
        verificationStatus
      };
      editor.id ? app.updateDiagnosis(animal.id, record) : app.addDiagnosis(animal.id, record);
    }
    if (editor.type === "treatment") {
      const record: TreatmentRecord = {
        id,
        title: draft.title ?? "",
        description: draft.description ?? "",
        startDate: draft.startDate || today(),
        endDate: draft.endDate,
        ownerInstructions: draft.ownerInstructions ?? "",
        verificationStatus
      };
      editor.id ? app.updateTreatment(animal.id, record) : app.addTreatment(animal.id, record);
    }
    if (editor.type === "weight") {
      const record: WeightRecord = {
        id,
        date: draft.date || today(),
        weightKg: Number(draft.weightKg) || animal.weightKg,
        verificationStatus
      };
      editor.id ? app.updateWeight(animal.id, record) : app.addWeight(animal.id, record);
    }
    if (editor.type === "file") {
      const record: FileRecord = {
        id,
        type: (draft.type as FileRecord["type"]) || "document",
        title: draft.title ?? "",
        date: draft.date || today(),
        uri: draft.uri,
        notes: draft.notes,
        verificationStatus
      };
      editor.id ? app.updateFileRecord(animal.id, record) : app.addFileRecord(animal.id, record);
    }
    setSuccess("Registro guardado.");
    closeEditor();
  }

  function deleteRecord(type: EditorType, id: string) {
    if (type === "medication") app.deleteMedication(animal.id, id);
    if (type === "deworming") app.deleteDeworming(animal.id, id);
    if (type === "diagnosis") app.deleteDiagnosis(animal.id, id);
    if (type === "treatment") app.deleteTreatment(animal.id, id);
    if (type === "weight") app.deleteWeight(animal.id, id);
    if (type === "file") app.deleteFileRecord(animal.id, id);
    setSuccess("Registro eliminado.");
  }

  return (
    <View style={styles.wrap}>
      <ProfileHeader
        animal={animal}
        actions={
          <>
            {mode === "owner" ? (
              <Link href={`/owner/edit-pet?id=${animal.id}` as never} asChild>
                <AppButton title="Editar" icon="create-outline" variant="secondary" />
              </Link>
            ) : (
              <>
                <AppButton title="Verificar paciente" icon="shield-checkmark-outline" variant="secondary" onPress={() => app.verifyAnimal(animal.id)} />
                <AppButton title="Mensaje tutor" icon="chatbubble-outline" variant="secondary" onPress={() => setSuccess("Acción lista: se abrirá una conversación con el tutor cuando exista una conexión aceptada.")} />
                <AppButton title="Pedir nueva foto" icon="camera-outline" variant="secondary" onPress={() => setSuccess("Solicitud preparada: pide al tutor enviar una foto de seguimiento por mensajes.")} />
              </>
            )}
            {mode === "owner" ? (
              <>
                <AppButton title="Mensaje clínica" icon="chatbubble-outline" variant="secondary" onPress={() => setSuccess("Acción lista: selecciona una clínica conectada para iniciar conversación.")} />
                <AppButton title="Enviar foto" icon="camera-outline" variant="secondary" onPress={() => setSection("files")} />
                <AppButton title="Eliminar" icon="trash-outline" variant="danger" onPress={() => setDeletePetOpen(true)} />
              </>
            ) : null}
          </>
        }
      />
      {success ? <Text style={styles.success}>{success}</Text> : null}
      <View style={styles.tabs}>
        {sections.map((item) => (
          <Pressable key={item.key} onPress={() => setSection(item.key)} style={[styles.tab, section === item.key && styles.tabActive]}>
            <Text style={[styles.tabText, section === item.key && styles.tabTextActive]}>{item.label}</Text>
          </Pressable>
        ))}
      </View>
      {section === "overview" ? <Overview animal={animal} /> : null}
      {section === "timeline" ? (
        <MedicalSectionCard title="Línea médica" count={animal.timeline.length}>
          {animal.timeline.map((item) => <TimelineItem key={item.id} item={item} />)}
        </MedicalSectionCard>
      ) : null}
      {section === "vaccines" ? (
        <MedicalSectionCard title="Vacunas" count={animal.vaccines.length} onAdd={() => router.push({ pathname: "/clinic/vaccines", params: { animalId: animal.id } })}>
          {animal.vaccines.map((item) => (
            <RecordRow key={item.id} title={item.vaccineName} meta={`${item.dateApplied} → ${item.nextDueDate}`} status={item.verificationStatus} onVerify={mode === "clinic" ? () => app.verifyRecord(animal.id, "vaccines", item.id) : undefined} onDelete={() => app.deleteVaccine(animal.id, item.id)} />
          ))}
        </MedicalSectionCard>
      ) : null}
      {section === "deworming" ? (
        <RecordList title="Desparasitación" records={animal.dewormingHistory} getTitle={(item) => item.productName} getMeta={(item) => `${item.dateApplied} · próxima ${item.nextDueDate ?? "sin fecha"}`} onAdd={() => openEditor("deworming")} onEdit={(item) => openEditor("deworming", item)} onDelete={(id) => deleteRecord("deworming", id)} onVerify={mode === "clinic" ? (id) => app.verifyRecord(animal.id, "dewormingHistory", id) : undefined} />
      ) : null}
      {section === "medications" ? (
        <RecordList title="Medicamentos" records={animal.currentMedicines} getTitle={(item) => item.name} getMeta={(item) => `${item.dosage} · ${item.frequency}`} onAdd={() => openEditor("medication")} onEdit={(item) => openEditor("medication", item)} onDelete={(id) => deleteRecord("medication", id)} onVerify={mode === "clinic" ? (id) => app.verifyRecord(animal.id, "currentMedicines", id) : undefined} />
      ) : null}
      {section === "diagnoses" ? (
        <RecordList title="Diagnósticos" records={animal.diagnoses} getTitle={(item) => item.title} getMeta={(item) => `${item.date} · ${item.notes}`} onAdd={() => openEditor("diagnosis")} onEdit={(item) => openEditor("diagnosis", item)} onDelete={(id) => deleteRecord("diagnosis", id)} onVerify={mode === "clinic" ? (id) => app.verifyRecord(animal.id, "diagnoses", id) : undefined} />
      ) : null}
      {section === "treatments" ? (
        <RecordList title="Tratamientos" records={animal.treatments} getTitle={(item) => item.title} getMeta={(item) => `${item.startDate} · ${item.ownerInstructions}`} onAdd={() => openEditor("treatment")} onEdit={(item) => openEditor("treatment", item)} onDelete={(id) => deleteRecord("treatment", id)} onVerify={mode === "clinic" ? (id) => app.verifyRecord(animal.id, "treatments", id) : undefined} />
      ) : null}
      {section === "visits" ? (
        <MedicalSectionCard title="Visitas clínicas" count={animal.timeline.length} onAdd={() => router.push({ pathname: "/clinic/visit", params: { animalId: animal.id } })}>
          {animal.timeline.map((item) => (
            <RecordRow key={item.id} title={item.reason} meta={`${item.date} · ${item.notes}`} status={item.verificationStatus} onEdit={() => router.push({ pathname: "/clinic/visit", params: { animalId: animal.id, visitId: item.id } })} onDelete={() => app.deleteVisit(animal.id, item.id)} onVerify={mode === "clinic" ? () => app.verifyRecord(animal.id, "timeline", item.id) : undefined} />
          ))}
        </MedicalSectionCard>
      ) : null}
      {section === "weight" ? (
        <RecordList title="Peso" records={animal.weightHistory} getTitle={(item) => `${item.weightKg} kg`} getMeta={(item) => item.date} onAdd={() => openEditor("weight")} onEdit={(item) => openEditor("weight", item)} onDelete={(id) => deleteRecord("weight", id)} onVerify={mode === "clinic" ? (id) => app.verifyRecord(animal.id, "weightHistory", id) : undefined} />
      ) : null}
      {section === "files" ? (
        <RecordList title="Archivos / imágenes / rayos X" records={animal.files} getTitle={(item) => item.title} getMeta={(item) => `${fileTypeLabels[item.type]} · ${item.date} · ${item.notes ?? ""}`} onAdd={() => openEditor("file")} onEdit={(item) => openEditor("file", item)} onDelete={(id) => deleteRecord("file", id)} onVerify={mode === "clinic" ? (id) => app.verifyRecord(animal.id, "files", id) : undefined} />
      ) : null}
      {section === "files" ? (
        <MedicalSectionCard title="Categorías de archivos Supabase" count={7}>
          {["Fotos de mascota", "Imágenes diagnósticas", "Radiografías", "Resultados de laboratorio", "Progreso de tratamiento", "Recetas", "Otros documentos"].map((item) => (
            <Text key={item} style={styles.copy}>• {item}</Text>
          ))}
        </MedicalSectionCard>
      ) : null}
      {section === "ai" ? (
        <MedicalSectionCard title="Pre-reportes IA" count={reports.length} onAdd={mode === "owner" ? () => router.push("/owner/ai-pre-report") : undefined}>
          {reports.map((report) => <AIReportCard key={report.id} report={report} onConvert={mode === "clinic" ? () => app.convertReportToClinicNote(report.id, animal.id) : undefined} />)}
        </MedicalSectionCard>
      ) : null}
      {section === "reminders" ? (
        <MedicalSectionCard title="Recordatorios" count={animal.vaccines.length + animal.currentMedicines.length + animal.dewormingHistory.length}>
          {[...animal.vaccines.map((item) => `${item.vaccineName}: ${item.nextDueDate}`), ...animal.currentMedicines.map((item) => `${item.name}: ${item.endDate ?? "activo"}`), ...animal.dewormingHistory.map((item) => `${item.productName}: ${item.nextDueDate ?? "sin fecha"}`)].map((item) => <Text key={item} style={styles.copy}>• {item}</Text>)}
        </MedicalSectionCard>
      ) : null}
      <RecordEditorModal visible={Boolean(editor)} title={editor ? editorTitle(editor.type, activeRecord ? "Editar" : "Agregar") : ""} onClose={closeEditor} onSave={saveRecord}>
        <EditorFields type={editor?.type} draft={draft} setDraft={setDraft} />
      </RecordEditorModal>
      <ConfirmDialog
        visible={deletePetOpen}
        title="Eliminar paciente"
        message={`Esto eliminará el perfil local de ${animal.name}, sus reportes y PetPass. Esta acción no se puede deshacer.`}
        onCancel={() => setDeletePetOpen(false)}
        onConfirm={() => {
          app.deleteAnimal(animal.id);
          setDeletePetOpen(false);
          router.replace(mode === "owner" ? "/owner" : "/clinic/patients");
        }}
      />
    </View>
  );
}

function Overview({ animal }: { animal: AnimalPatient }) {
  const rows = [
    ["Especie", speciesLabels[animal.species]],
    ["Sexo", sexLabels[animal.sex]],
    ["Nacimiento", animal.birthdate || "Sin fecha"],
    ["Color", animal.color],
    ["Microchip/Tatuaje", [animal.microchipId, animal.tattooId].filter(Boolean).join(" / ") || "Sin ID"],
    ["Estado reproductivo", reproductiveStatusLabels[animal.reproductiveStatus]],
    ["Alergias", animal.allergies.join(", ") || "Sin alergias"],
    ["Enfermedades crónicas", animal.chronicDiseases.join(", ") || "Sin enfermedades registradas"],
    ["Dieta", animal.diet || "Sin dieta registrada"],
    ["Conducta", animal.behaviorNotes || "Sin notas"],
    ["Emergencia", animal.emergencyNotes || "Sin notas"],
    ["Seguro", animal.insuranceInfo || "Sin póliza registrada"],
    ["Clínica primaria", animal.primaryClinic || "Sin clínica"],
    ["MVZ primario", animal.primaryVeterinarian || "Sin MVZ"],
    ["Tutor", animal.ownerContact],
    ["Cuidadores", animal.additionalCaregivers.join(", ") || "Sin cuidadores adicionales"],
    ["Fotos", animal.photos.length ? `${animal.photos.length} foto(s)` : "Sin fotos registradas"],
    ["Documentos", animal.documents.length ? `${animal.documents.length} documento(s)` : "Sin documentos registrados"]
  ];
  return (
    <MedicalSectionCard title="Resumen clínico" count={rows.length}>
      <View style={styles.overviewGrid}>
        {rows.map(([label, value]) => (
          <View key={label} style={styles.infoTile}>
            <Text style={styles.label}>{label}</Text>
            <Text style={styles.copy}>{value}</Text>
          </View>
        ))}
      </View>
    </MedicalSectionCard>
  );
}

function RecordList<T extends { id: string; verificationStatus: VerificationStatus }>({
  title,
  records,
  getTitle,
  getMeta,
  onAdd,
  onEdit,
  onDelete,
  onVerify
}: {
  title: string;
  records: T[];
  getTitle: (record: T) => string;
  getMeta: (record: T) => string;
  onAdd: () => void;
  onEdit: (record: T) => void;
  onDelete: (id: string) => void;
  onVerify?: (id: string) => void;
}) {
  return (
    <MedicalSectionCard title={title} count={records.length} onAdd={onAdd}>
      {records.map((record) => (
        <RecordRow
          key={record.id}
          title={getTitle(record)}
          meta={getMeta(record)}
          status={record.verificationStatus}
          onEdit={() => onEdit(record)}
          onDelete={() => onDelete(record.id)}
          onVerify={onVerify ? () => onVerify(record.id) : undefined}
        />
      ))}
    </MedicalSectionCard>
  );
}

function RecordRow({ title, meta, status, onEdit, onDelete, onVerify }: { title: string; meta: string; status: VerificationStatus; onEdit?: () => void; onDelete?: () => void; onVerify?: () => void }) {
  return (
    <View style={styles.recordRow}>
      <View style={styles.recordText}>
        <Text style={styles.recordTitle}>{title || "Sin título"}</Text>
        <Text style={styles.copy}>{meta}</Text>
        <VerificationBadge status={status} />
      </View>
      <View style={styles.recordActions}>
        {onVerify && status !== "clinic-verified" ? <AppButton title="Verificar" icon="shield-checkmark-outline" variant="secondary" onPress={onVerify} /> : null}
        {onEdit ? <AppButton title="Editar" icon="create-outline" variant="secondary" onPress={onEdit} /> : null}
        {onDelete ? <AppButton title="Eliminar" icon="trash-outline" variant="danger" onPress={onDelete} /> : null}
      </View>
    </View>
  );
}

function EditorFields({ type, draft, setDraft }: { type?: EditorType; draft: Draft; setDraft: (draft: Draft) => void }) {
  const patch = (updates: Draft) => setDraft({ ...draft, ...updates });
  if (!type) return null;
  if (type === "medication") {
    return <>
      <FormInput label="Medicamento" value={draft.name ?? ""} onChangeText={(name) => patch({ name })} />
      <FormInput label="Dosis" value={draft.dosage ?? ""} onChangeText={(dosage) => patch({ dosage })} />
      <FormInput label="Frecuencia" value={draft.frequency ?? ""} onChangeText={(frequency) => patch({ frequency })} />
      <FormDateInput label="Inicio" value={draft.startDate ?? today()} onChangeText={(startDate) => patch({ startDate })} />
      <FormDateInput label="Fin" value={draft.endDate ?? ""} onChangeText={(endDate) => patch({ endDate })} />
      <FormInput label="Notas" value={draft.notes ?? ""} onChangeText={(notes) => patch({ notes })} />
    </>;
  }
  if (type === "deworming") {
    return <>
      <FormInput label="Producto" value={draft.productName ?? ""} onChangeText={(productName) => patch({ productName })} />
      <FormDateInput label="Aplicación" value={draft.dateApplied ?? today()} onChangeText={(dateApplied) => patch({ dateApplied })} />
      <FormDateInput label="Próxima" value={draft.nextDueDate ?? ""} onChangeText={(nextDueDate) => patch({ nextDueDate })} />
      <FormInput label="Notas" value={draft.notes ?? ""} onChangeText={(notes) => patch({ notes })} />
    </>;
  }
  if (type === "diagnosis") {
    return <>
      <FormInput label="Diagnóstico" value={draft.title ?? ""} onChangeText={(title) => patch({ title })} />
      <FormDateInput label="Fecha" value={draft.date ?? today()} onChangeText={(date) => patch({ date })} />
      <FormInput label="Notas" value={draft.notes ?? ""} onChangeText={(notes) => patch({ notes })} multiline style={styles.textArea} />
    </>;
  }
  if (type === "treatment") {
    return <>
      <FormInput label="Tratamiento" value={draft.title ?? ""} onChangeText={(title) => patch({ title })} />
      <FormInput label="Descripción" value={draft.description ?? ""} onChangeText={(description) => patch({ description })} />
      <FormDateInput label="Inicio" value={draft.startDate ?? today()} onChangeText={(startDate) => patch({ startDate })} />
      <FormDateInput label="Fin" value={draft.endDate ?? ""} onChangeText={(endDate) => patch({ endDate })} />
      <FormInput label="Instrucciones para tutor" value={draft.ownerInstructions ?? ""} onChangeText={(ownerInstructions) => patch({ ownerInstructions })} multiline style={styles.textArea} />
    </>;
  }
  if (type === "weight") {
    return <>
      <FormDateInput label="Fecha" value={draft.date ?? today()} onChangeText={(date) => patch({ date })} />
      <FormInput label="Peso kg" value={draft.weightKg ?? ""} onChangeText={(weightKg) => patch({ weightKg })} keyboardType="numeric" />
    </>;
  }
  return <>
    <FormSelect
      label="Tipo"
      value={(draft.type as FileRecord["type"]) || "document"}
      onChange={(fileType) => patch({ type: fileType })}
      options={[
        { label: fileTypeLabels.image, value: "image" },
        { label: fileTypeLabels.lab, value: "lab" },
        { label: fileTypeLabels.radiology, value: "radiology" },
        { label: fileTypeLabels.document, value: "document" }
      ]}
    />
    <FormInput label="Título" value={draft.title ?? ""} onChangeText={(title) => patch({ title })} />
    <FormDateInput label="Fecha" value={draft.date ?? today()} onChangeText={(date) => patch({ date })} />
    <FormInput label="URI simulada" value={draft.uri ?? ""} onChangeText={(uri) => patch({ uri })} />
    <FormInput label="Notas" value={draft.notes ?? ""} onChangeText={(notes) => patch({ notes })} />
  </>;
}

function recordToDraft(record?: { id: string }): Draft {
  if (!record) return {};
  return Object.fromEntries(Object.entries(record as unknown as Record<string, unknown>).map(([key, value]) => [key, String(value ?? "")]));
}

function editorTitle(type: EditorType, action: string) {
  const labels: Record<EditorType, string> = {
    medication: "medicamento",
    deworming: "desparasitación",
    diagnosis: "diagnóstico",
    treatment: "tratamiento",
    weight: "peso",
    file: "archivo"
  };
  return `${action} ${labels[type]}`;
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.md },
  tabs: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  tab: { backgroundColor: colors.white, borderColor: colors.line, borderWidth: 1, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8 },
  tabActive: { backgroundColor: colors.green, borderColor: colors.green },
  tabText: { color: colors.slateMuted, fontWeight: "800", fontSize: 12 },
  tabTextActive: { color: colors.white },
  success: { color: colors.greenDark, fontWeight: "900" },
  overviewGrid: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  infoTile: { flexGrow: 1, flexBasis: 220, backgroundColor: colors.gray, borderRadius: 12, padding: spacing.md, gap: 4 },
  label: { color: colors.slateMuted, fontSize: 12, fontWeight: "900", textTransform: "uppercase" },
  copy: { color: colors.slateMuted, lineHeight: 21 },
  recordRow: { flexDirection: "row", justifyContent: "space-between", gap: spacing.md, flexWrap: "wrap", paddingVertical: spacing.md, borderTopWidth: 1, borderTopColor: colors.line },
  recordText: { flex: 1, minWidth: 230, gap: 5 },
  recordTitle: { color: colors.slate, fontWeight: "900", fontSize: 16 },
  recordActions: { flexDirection: "row", gap: spacing.sm, flexWrap: "wrap", alignItems: "center" },
  textArea: { minHeight: 86, textAlignVertical: "top" }
});
