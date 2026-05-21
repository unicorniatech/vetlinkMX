import { StyleSheet, Text, View } from "react-native";
import { colors, spacing } from "@/styles/theme";
import { AppButton } from "./AppButton";
import { AppCard } from "./AppCard";
import { EmptyState } from "./EmptyState";

type Props = {
  title: string;
  count?: number;
  onAdd?: () => void;
  children?: React.ReactNode;
};

export function MedicalSectionCard({ title, count = 0, onAdd, children }: Props) {
  return (
    <AppCard style={styles.card}>
      <View style={styles.head}>
        <View>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.count}>{count} registro(s)</Text>
        </View>
        {onAdd ? <AppButton title="Agregar" icon="add-outline" variant="secondary" onPress={onAdd} /> : null}
      </View>
      {count === 0 ? <EmptyState title="Sin registros" message="Agrega el primer registro local para esta sección." /> : children}
    </AppCard>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16
  },
  head: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.md,
    flexWrap: "wrap",
    alignItems: "center"
  },
  title: {
    color: colors.slate,
    fontWeight: "900",
    fontSize: 19
  },
  count: {
    color: colors.slateMuted,
    marginTop: 2
  }
});
