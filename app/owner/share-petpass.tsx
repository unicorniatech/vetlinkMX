import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { AppButton } from "@/components/AppButton";
import { AppCard } from "@/components/AppCard";
import { PetPassShareCard } from "@/components/PetPassShareCard";
import { SectionHeader } from "@/components/SectionHeader";
import { useAppState } from "@/lib/AppState";
import { colors, globalStyles } from "@/styles/theme";

export default function SharePetPassScreen() {
  const { animals, sharedPasses, createSharedPass } = useAppState();
  const [animalId, setAnimalId] = useState(animals[0]?.id ?? "");
  const passes = sharedPasses.filter((pass) => pass.animalId === animalId);

  return (
    <ScrollView style={globalStyles.screen} contentContainerStyle={globalStyles.content}>
      <SectionHeader title="Compartir PetPass" subtitle="QR, NFC simulado y enlace para WhatsApp. La clínica debe aceptar antes de importar." />
      <AppCard>
        <View style={styles.pickerWrap}>
          <Picker selectedValue={animalId} onValueChange={setAnimalId}>
            {animals.map((animal) => <Picker.Item key={animal.id} label={animal.name} value={animal.id} />)}
          </Picker>
        </View>
        <Text style={styles.copy}>NFC simulado: acerca una etiqueta compatible cuando el módulo físico esté conectado.</Text>
        <AppButton title="Crear PetPass" icon="qr-code-outline" onPress={() => createSharedPass(animalId)} />
      </AppCard>
      {passes.map((pass) => <PetPassShareCard key={pass.id} pass={pass} />)}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  pickerWrap: { borderWidth: 1, borderColor: colors.line, borderRadius: 8, overflow: "hidden", backgroundColor: colors.white },
  copy: { color: colors.slateMuted, lineHeight: 22 }
});
