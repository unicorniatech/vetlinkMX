import { Link } from "expo-router";
import { StyleSheet, View } from "react-native";
import { AppButton } from "./AppButton";

export function RoleSwitcher() {
  return (
    <View style={styles.wrap}>
      <Link href="/owner" asChild>
        <AppButton title="Tutor" icon="person-outline" variant="secondary" />
      </Link>
      <Link href="/clinic" asChild>
        <AppButton title="Clínica" icon="business-outline" variant="secondary" />
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: "row",
    gap: 8,
    flexWrap: "wrap"
  }
});
