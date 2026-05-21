import { Link } from "expo-router";
import { useMemo, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { AppCard } from "@/components/AppCard";
import { AppShell } from "@/components/AppShell";
import { FormSelect } from "@/components/FormSelect";
import { PetAvatar } from "@/components/PetAvatar";
import { SearchBar } from "@/components/SearchBar";
import { SpeciesBadge } from "@/components/SpeciesBadge";
import { VerificationBadge } from "@/components/VerificationBadge";
import { useAppState } from "@/lib/AppState";
import { speciesLabels, verificationStatusLabels } from "@/lib/labels";
import { getPatientSearchText } from "@/lib/patientUtils";
import { colors, spacing } from "@/styles/theme";
import { Species, VerificationStatus } from "@/types/domain";

type SpeciesFilter = Species | "all";
type StatusFilter = VerificationStatus | "all";

export default function PatientsScreen() {
  const { animals } = useAppState();
  const [query, setQuery] = useState("");
  const [species, setSpecies] = useState<SpeciesFilter>("all");
  const [status, setStatus] = useState<StatusFilter>("all");

  const filtered = useMemo(() => {
    return animals.filter((animal) => {
      const matchesQuery = getPatientSearchText(animal).includes(query.toLowerCase());
      const matchesSpecies = species === "all" || animal.species === species;
      const matchesStatus = status === "all" || animal.verificationStatus === status;
      return matchesQuery && matchesSpecies && matchesStatus;
    });
  }, [animals, query, species, status]);

  return (
    <AppShell title="Pacientes" subtitle="Búsqueda por nombre, tutor, especie y estado de verificación.">
      <View style={styles.filters}>
        <View style={styles.search}><SearchBar value={query} onChangeText={setQuery} placeholder="Buscar paciente, tutor o MVZ" /></View>
        <View style={styles.filter}><FormSelect label="Especie" value={species} onChange={setSpecies} options={[{ label: "Todas", value: "all" }, ...(["dog", "cat", "horse", "cow", "hamster", "rabbit", "bird", "reptile", "other"] as Species[]).map((item) => ({ label: speciesLabels[item], value: item }))]} /></View>
        <View style={styles.filter}><FormSelect label="Estado" value={status} onChange={setStatus} options={[{ label: "Todos", value: "all" }, { label: verificationStatusLabels["owner-declared"], value: "owner-declared" }, { label: verificationStatusLabels["clinic-verified"], value: "clinic-verified" }]} /></View>
      </View>
      {filtered.map((animal) => (
        <Link key={animal.id} href={`/clinic/patients/${animal.id}`} asChild>
          <AppCard style={styles.row}>
            <PetAvatar name={animal.name} species={animal.species} />
            <View style={styles.flex}>
              <Text style={styles.title}>{animal.name}</Text>
              <Text style={styles.copy}>{animal.breed} · {animal.ownerContact}</Text>
              <View style={styles.badges}>
                <SpeciesBadge species={animal.species} />
                <VerificationBadge status={animal.verificationStatus} />
              </View>
            </View>
          </AppCard>
        </Link>
      ))}
      {filtered.length === 0 ? <Text style={styles.copy}>Sin pacientes para estos filtros.</Text> : null}
    </AppShell>
  );
}

const styles = StyleSheet.create({
  filters: { flexDirection: "row", flexWrap: "wrap", gap: spacing.md, alignItems: "flex-end" },
  search: { flexGrow: 1, flexBasis: 280 },
  filter: { flexGrow: 1, flexBasis: 190 },
  row: { flexDirection: "row", alignItems: "center", borderRadius: 16 },
  flex: { flex: 1, marginLeft: spacing.md, gap: 6 },
  title: { color: colors.slate, fontSize: 18, fontWeight: "900" },
  copy: { color: colors.slateMuted, lineHeight: 21 },
  badges: { flexDirection: "row", gap: spacing.sm, flexWrap: "wrap" }
});
