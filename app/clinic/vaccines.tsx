import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { SectionHeader } from "@/components/SectionHeader";
import { VaccineAutoFillCard } from "@/components/VaccineAutoFillCard";
import { useAppState } from "@/lib/AppState";
import { speciesLabels } from "@/lib/labels";
import { colors, globalStyles } from "@/styles/theme";
import { VaccineRecord } from "@/types/domain";

export default function ClinicVaccinesScreen() {
  const { animalId } = useLocalSearchParams<{ animalId?: string }>();
  const { animals, addVaccine } = useAppState();
  const [selectedAnimalId, setSelectedAnimalId] = useState(animalId ?? animals[0]?.id ?? "");
  const animal = animals.find((item) => item.id === selectedAnimalId) ?? animals[0];

  function save(record: VaccineRecord) {
    addVaccine(selectedAnimalId, record);
    router.push(`/clinic/patients/${selectedAnimalId}`);
  }

  return (
    <ScrollView style={globalStyles.screen} contentContainerStyle={globalStyles.content}>
      <SectionHeader title="Vacunas" subtitle="Autollenado por catálogo local, editable para validación veterinaria." />
      <View style={styles.pickerWrap}>
        <Picker selectedValue={selectedAnimalId} onValueChange={setSelectedAnimalId}>
          {animals.map((item) => <Picker.Item key={item.id} label={`${item.name} (${speciesLabels[item.species]})`} value={item.id} />)}
        </Picker>
      </View>
      <VaccineAutoFillCard species={animal.species} onSave={save} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  pickerWrap: { borderWidth: 1, borderColor: colors.line, borderRadius: 8, overflow: "hidden", backgroundColor: colors.white }
});
