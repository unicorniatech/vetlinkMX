import { StyleSheet, Switch, Text, View } from "react-native";
import { colors, spacing } from "@/styles/theme";
import { reproductiveStatusLabels, sexLabels, speciesLabels } from "@/lib/labels";
import { AnimalPatient, ReproductiveStatus, Sex, Species } from "@/types/domain";
import { FormDateInput } from "./FormDateInput";
import { FormInput } from "./FormInput";
import { FormSelect } from "./FormSelect";

type Props = {
  value: AnimalPatient;
  onChange: (value: AnimalPatient) => void;
  errors?: Partial<Record<keyof AnimalPatient | "weight", string>>;
};

const speciesOptions: Array<{ label: string; value: Species }> = [
  "dog",
  "cat",
  "horse",
  "cow",
  "hamster",
  "rabbit",
  "bird",
  "reptile",
  "other"
].map((value) => ({ label: speciesLabels[value as Species], value: value as Species }));

const sexOptions: Array<{ label: string; value: Sex }> = [
  { label: "Hembra", value: "female" },
  { label: "Macho", value: "male" },
  { label: sexLabels.unknown, value: "unknown" }
];

const reproductiveOptions: Array<{ label: string; value: ReproductiveStatus }> = [
  { label: reproductiveStatusLabels.intact, value: "intact" },
  { label: reproductiveStatusLabels.sterilized, value: "sterilized" },
  { label: reproductiveStatusLabels.pregnant, value: "pregnant" },
  { label: reproductiveStatusLabels.lactating, value: "lactating" },
  { label: reproductiveStatusLabels.unknown, value: "unknown" }
];

export function PetProfileForm({ value, onChange, errors = {} }: Props) {
  const patch = (updates: Partial<AnimalPatient>) => onChange({ ...value, ...updates });
  return (
    <View style={styles.wrap}>
      <View style={styles.grid}>
        <FormInput label="Nombre" value={value.name} onChangeText={(name) => patch({ name })} error={errors.name} />
        <FormSelect label="Especie" value={value.species} options={speciesOptions} onChange={(species) => patch({ species })} />
        <FormInput label="Raza" value={value.breed} onChangeText={(breed) => patch({ breed })} />
        <FormSelect label="Sexo" value={value.sex} options={sexOptions} onChange={(sex) => patch({ sex })} />
        <FormDateInput label="Fecha de nacimiento" value={value.birthdate ?? ""} onChangeText={(birthdate) => patch({ birthdate })} error={errors.birthdate} />
        <FormInput label="Peso kg" value={String(value.weightKg)} onChangeText={(weight) => patch({ weightKg: Number(weight) })} keyboardType="numeric" error={errors.weight} />
        <FormInput label="Color" value={value.color} onChangeText={(color) => patch({ color })} />
        <FormInput label="Microchip" value={value.microchipId ?? ""} onChangeText={(microchipId) => patch({ microchipId })} />
        <FormInput label="Tatuaje" value={value.tattooId ?? ""} onChangeText={(tattooId) => patch({ tattooId })} />
        <FormSelect label="Estado reproductivo" value={value.reproductiveStatus} options={reproductiveOptions} onChange={(reproductiveStatus) => patch({ reproductiveStatus, sterilized: reproductiveStatus === "sterilized" })} />
      </View>
      <View style={styles.switchRow}>
        <Text style={styles.switchLabel}>Esterilizado</Text>
        <Switch value={value.sterilized} onValueChange={(sterilized) => patch({ sterilized, reproductiveStatus: sterilized ? "sterilized" : value.reproductiveStatus })} />
      </View>
      <FormInput label="Alergias" value={value.allergies.join(", ")} onChangeText={(text) => patch({ allergies: text.split(",").map((item) => item.trim()).filter(Boolean) })} />
      <FormInput label="Enfermedades crónicas" value={value.chronicDiseases.join(", ")} onChangeText={(text) => patch({ chronicDiseases: text.split(",").map((item) => item.trim()).filter(Boolean), chronicConditions: text.split(",").map((item) => item.trim()).filter(Boolean) })} />
      <FormInput label="Dieta" value={value.diet} onChangeText={(diet) => patch({ diet })} />
      <FormInput label="Conducta" value={value.behaviorNotes} onChangeText={(behaviorNotes) => patch({ behaviorNotes })} multiline style={styles.textArea} />
      <FormInput label="Notas de emergencia" value={value.emergencyNotes} onChangeText={(emergencyNotes) => patch({ emergencyNotes })} multiline style={styles.textArea} />
      <FormInput label="Seguro" value={value.insuranceInfo ?? ""} onChangeText={(insuranceInfo) => patch({ insuranceInfo })} />
      <FormInput label="Clínica primaria" value={value.primaryClinic ?? ""} onChangeText={(primaryClinic) => patch({ primaryClinic })} />
      <FormInput label="Veterinario primario" value={value.primaryVeterinarian ?? ""} onChangeText={(primaryVeterinarian) => patch({ primaryVeterinarian })} />
      <FormInput label="Contacto del tutor" value={value.ownerContact} onChangeText={(ownerContact) => patch({ ownerContact })} />
      <FormInput label="Cuidadores adicionales" value={value.additionalCaregivers.join(", ")} onChangeText={(text) => patch({ additionalCaregivers: text.split(",").map((item) => item.trim()).filter(Boolean) })} />
      <FormInput label="Notas generales" value={value.notes} onChangeText={(notes) => patch({ notes })} multiline style={styles.textArea} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    gap: spacing.md
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.md
  },
  switchRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 12,
    padding: spacing.md
  },
  switchLabel: {
    color: colors.slate,
    fontWeight: "900"
  },
  textArea: {
    minHeight: 86,
    textAlignVertical: "top"
  }
});
