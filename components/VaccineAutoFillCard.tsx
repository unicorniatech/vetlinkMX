import { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { searchVaccineCatalog } from "@/data/vaccineCatalog";
import { speciesLabels } from "@/lib/labels";
import { colors, globalStyles, spacing } from "@/styles/theme";
import { Species, VaccineCatalogItem, VaccineRecord } from "@/types/domain";
import { AppButton } from "./AppButton";
import { AppCard } from "./AppCard";
import { StatusBadge } from "./StatusBadge";

type Props = {
  species: Species;
  onSave: (record: VaccineRecord) => void;
};

export function VaccineAutoFillCard({ species, onSave }: Props) {
  const [name, setName] = useState("");
  const [selected, setSelected] = useState<VaccineCatalogItem | undefined>();
  const [dateApplied, setDateApplied] = useState(new Date().toISOString().slice(0, 10));
  const [nextDueDate, setNextDueDate] = useState("");
  const [lotNumber, setLotNumber] = useState("");
  const [manufacturer, setManufacturer] = useState("");
  const [route, setRoute] = useState("Subcutánea");
  const [site, setSite] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  const suggestions = useMemo(() => searchVaccineCatalog(name, species), [name, species]);

  function selectItem(item: VaccineCatalogItem) {
    setSelected(item);
    setName(item.name);
    setNextDueDate(item.nextDoseSuggestion);
    setNotes(item.notes);
  }

  function save() {
    if (!name.trim()) {
      setError("Selecciona o escribe una vacuna.");
      return;
    }
    setError("");
    onSave({
      id: `vac-${Date.now()}`,
      vaccineName: name,
      species: selected?.species ?? species,
      category: selected?.category,
      recommendedAge: selected?.recommendedAge,
      boosterSchedule: selected?.boosterSchedule,
      nextDoseSuggestion: selected?.nextDoseSuggestion,
      dateApplied,
      nextDueDate,
      lotNumber,
      manufacturer,
      route,
      site,
      notes,
      verificationStatus: "clinic-verified"
    });
  }

  return (
    <AppCard style={styles.card}>
      <Text style={styles.title}>Inteligencia de vacunas</Text>
      <TextInput
        style={globalStyles.input}
        value={name}
        onChangeText={(value) => {
          setName(value);
          setSelected(undefined);
        }}
        placeholder="Buscar vacuna por texto parcial"
      />
      <View style={styles.suggestions}>
        {suggestions.map((item) => (
          <Pressable key={item.id} style={[styles.suggestion, selected?.id === item.id && styles.suggestionActive]} onPress={() => selectItem(item)}>
            <View style={styles.suggestionText}>
              <Text style={styles.suggestionTitle}>{item.name}</Text>
              <Text style={styles.copy}>{speciesLabels[item.species]} · {item.recommendedAge}</Text>
            </View>
            <StatusBadge label={item.category} tone="green" />
          </Pressable>
        ))}
      </View>
      {selected ? (
        <View style={styles.info}>
          <Text style={styles.infoTitle}>{selected.name}</Text>
          <Text style={styles.copy}>Especie: {speciesLabels[selected.species]}</Text>
          <Text style={styles.copy}>Edad recomendada: {selected.recommendedAge}</Text>
          <Text style={styles.copy}>Refuerzo: {selected.boosterSchedule}</Text>
          <Text style={styles.copy}>Siguiente dosis sugerida: {selected.nextDoseSuggestion}</Text>
          <Text style={styles.copy}>Notas: {selected.notes}</Text>
          <Text style={styles.source}>{selected.sourceLabel}</Text>
        </View>
      ) : null}
      <TextInput style={globalStyles.input} value={dateApplied} onChangeText={setDateApplied} placeholder="Fecha de aplicación AAAA-MM-DD" />
      <TextInput style={globalStyles.input} value={nextDueDate} onChangeText={setNextDueDate} placeholder="Próxima dosis / fecha sugerida" />
      <TextInput style={globalStyles.input} value={lotNumber} onChangeText={setLotNumber} placeholder="Lote" />
      <TextInput style={globalStyles.input} value={manufacturer} onChangeText={setManufacturer} placeholder="Fabricante" />
      <View style={styles.pickerWrap}>
        <Picker selectedValue={route} onValueChange={setRoute}>
          <Picker.Item label="Subcutánea" value="Subcutánea" />
          <Picker.Item label="Intramuscular" value="Intramuscular" />
          <Picker.Item label="Intranasal" value="Intranasal" />
          <Picker.Item label="Oral" value="Oral" />
        </Picker>
      </View>
      <TextInput style={globalStyles.input} value={site} onChangeText={setSite} placeholder="Sitio de aplicación" />
      <TextInput style={[globalStyles.input, styles.textArea]} value={notes} onChangeText={setNotes} placeholder="Notas del veterinario" multiline />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <AppButton title="Guardar vacuna verificada" icon="shield-checkmark-outline" onPress={save} />
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 16 },
  title: { color: colors.slate, fontSize: 20, fontWeight: "900" },
  suggestions: { gap: spacing.sm },
  suggestion: { flexDirection: "row", justifyContent: "space-between", gap: spacing.sm, padding: spacing.md, borderRadius: 12, backgroundColor: colors.gray, borderColor: colors.line, borderWidth: 1 },
  suggestionActive: { backgroundColor: colors.greenSoft, borderColor: colors.green },
  suggestionText: { flex: 1, gap: 3 },
  suggestionTitle: { color: colors.slate, fontWeight: "900" },
  info: { backgroundColor: colors.greenSoft, borderRadius: 12, padding: spacing.md, gap: 5 },
  infoTitle: { color: colors.slate, fontWeight: "900", fontSize: 16 },
  copy: { color: colors.slateMuted, lineHeight: 21 },
  source: { color: colors.greenDark, fontSize: 12, fontWeight: "800" },
  pickerWrap: { backgroundColor: colors.white, borderColor: colors.line, borderWidth: 1, borderRadius: 12, overflow: "hidden" },
  textArea: { minHeight: 86, textAlignVertical: "top" },
  error: { color: colors.red, fontWeight: "800" }
});
