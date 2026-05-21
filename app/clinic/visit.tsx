import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { AppButton } from "@/components/AppButton";
import { AppCard } from "@/components/AppCard";
import { SectionHeader } from "@/components/SectionHeader";
import { useAppState } from "@/lib/AppState";
import { colors, globalStyles } from "@/styles/theme";
import { VisitRecord } from "@/types/domain";

export default function ClinicVisitScreen() {
  const { animalId, visitId } = useLocalSearchParams<{ animalId?: string; visitId?: string }>();
  const { animals, vet, addVisit } = useAppState();
  const [selectedAnimalId, setSelectedAnimalId] = useState(animalId ?? animals[0]?.id ?? "");
  const existingVisit = animals.find((item) => item.id === selectedAnimalId)?.timeline.find((item) => item.id === visitId);
  const [reason, setReason] = useState(existingVisit?.reason ?? "Consulta clínica");
  const [diagnosis, setDiagnosis] = useState(existingVisit?.diagnosis[0]?.title ?? "");
  const [treatment, setTreatment] = useState(existingVisit?.treatments[0]?.title ?? "");
  const [medication, setMedication] = useState(existingVisit?.medications[0]?.name ?? "");
  const [weight, setWeight] = useState(existingVisit?.weightRecords[0]?.weightKg ? String(existingVisit.weightRecords[0].weightKg) : "");
  const [notes, setNotes] = useState(existingVisit?.notes ?? "");
  const [followUpDate, setFollowUpDate] = useState(existingVisit?.followUpDate ?? "2026-06-20");
  const [message, setMessage] = useState("");

  function save() {
    const visit: VisitRecord = {
      id: visitId ?? `visit-${Date.now()}`,
      date: existingVisit?.date ?? new Date().toISOString().slice(0, 10),
      reason,
      veterinarianId: vet.id,
      diagnosis: diagnosis ? [{
        id: `diag-${Date.now()}`,
        title: diagnosis,
        date: new Date().toISOString().slice(0, 10),
        notes: diagnosis,
        verificationStatus: "clinic-verified"
      }] : [],
      treatments: treatment ? [{
        id: `treat-${Date.now()}`,
        title: treatment,
        description: treatment,
        startDate: new Date().toISOString().slice(0, 10),
        ownerInstructions: "Seguir indicaciones del MVZ y regresar si hay empeoramiento.",
        verificationStatus: "clinic-verified"
      }] : [],
      medications: medication ? [{
        id: `med-${Date.now()}`,
        name: medication,
        dosage: "Por definir",
        frequency: "Por definir",
        startDate: new Date().toISOString().slice(0, 10),
        verificationStatus: "clinic-verified"
      }] : [],
      vaccines: [],
      deworming: [],
      weightRecords: weight ? [{
        id: `weight-${Date.now()}`,
        date: new Date().toISOString().slice(0, 10),
        weightKg: Number(weight),
        verificationStatus: "clinic-verified"
      }] : [],
      files: [{
        id: `file-${Date.now()}`,
        type: "image",
        title: "Imagen, laboratorio o radiología por registrar",
        date: new Date().toISOString().slice(0, 10),
        notes: "Archivo simulado para conectar almacenamiento después.",
        verificationStatus: "clinic-verified"
      }],
      notes,
      followUpDate,
      verificationStatus: "clinic-verified"
    };
    addVisit(selectedAnimalId, visit);
    setMessage("Visita guardada.");
    router.push(`/clinic/patients/${selectedAnimalId}`);
  }

  return (
    <ScrollView style={globalStyles.screen} contentContainerStyle={globalStyles.content}>
      <SectionHeader title={visitId ? "Editar visita clínica" : "Crear visita clínica"} subtitle="Diagnóstico, tratamiento, medicación, peso, archivo simulado, notas internas y seguimiento." />
      <AppCard>
        <View style={styles.pickerWrap}>
          <Picker selectedValue={selectedAnimalId} onValueChange={setSelectedAnimalId}>
            {animals.map((animal) => <Picker.Item key={animal.id} label={animal.name} value={animal.id} />)}
          </Picker>
        </View>
        <TextInput style={globalStyles.input} value={reason} onChangeText={setReason} placeholder="Motivo" />
        <TextInput style={globalStyles.input} value={diagnosis} onChangeText={setDiagnosis} placeholder="Diagnóstico" />
        <TextInput style={globalStyles.input} value={treatment} onChangeText={setTreatment} placeholder="Tratamiento" />
        <TextInput style={globalStyles.input} value={medication} onChangeText={setMedication} placeholder="Medicamento" />
        <TextInput style={globalStyles.input} value={weight} onChangeText={setWeight} placeholder="Peso kg" keyboardType="numeric" />
        <TextInput style={globalStyles.input} value={followUpDate} onChangeText={setFollowUpDate} placeholder="Seguimiento AAAA-MM-DD" />
        <TextInput style={[globalStyles.input, styles.textArea]} value={notes} onChangeText={setNotes} placeholder="Notas clínicas internas" multiline />
        {message ? <Text style={styles.success}>{message}</Text> : null}
        <AppButton title="Guardar visita verificada" icon="save-outline" onPress={save} />
      </AppCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  pickerWrap: { borderWidth: 1, borderColor: colors.line, borderRadius: 8, overflow: "hidden", backgroundColor: colors.white },
  textArea: { minHeight: 100, textAlignVertical: "top" }
  ,success: { color: colors.greenDark, fontWeight: "900" }
});
