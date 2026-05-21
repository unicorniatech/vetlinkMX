import { ScrollView } from "react-native";
import { ImportPreviewCard } from "@/components/ImportPreviewCard";
import { SectionHeader } from "@/components/SectionHeader";
import { useAppState } from "@/lib/AppState";
import { globalStyles } from "@/styles/theme";

export default function ImportPetPassScreen() {
  const { animals, sharedPasses, acceptSharedPass } = useAppState();
  return (
    <ScrollView style={globalStyles.screen} contentContainerStyle={globalStyles.content}>
      <SectionHeader title="Importar PetPass" subtitle="Previsualiza información declarada por el tutor antes de aceptar el expediente compartido." />
      {sharedPasses.map((pass) => {
        const animal = animals.find((item) => item.id === pass.animalId) ?? animals[0];
        return <ImportPreviewCard key={pass.id} animal={animal} pass={pass} onAccept={() => acceptSharedPass(pass.id)} />;
      })}
    </ScrollView>
  );
}
