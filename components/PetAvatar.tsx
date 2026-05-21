import { StyleSheet, Text, View } from "react-native";
import { colors } from "@/styles/theme";
import { Species } from "@/types/domain";

const speciesIcon: Record<Species, string> = {
  dog: "P",
  cat: "G",
  horse: "C",
  cow: "B",
  hamster: "H",
  rabbit: "R",
  bird: "A",
  reptile: "L",
  other: "O"
};

type Props = {
  name: string;
  species: Species;
};

export function PetAvatar({ name, species }: Props) {
  return (
    <View style={styles.avatar}>
      <Text style={styles.icon}>{speciesIcon[species]}</Text>
      <Text style={styles.initial}>{name.slice(0, 1).toUpperCase()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: colors.greenSoft,
    borderColor: colors.green,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center"
  },
  icon: {
    color: colors.greenDark,
    fontWeight: "900",
    fontSize: 12
  },
  initial: {
    color: colors.slate,
    fontWeight: "900",
    fontSize: 18
  }
});
