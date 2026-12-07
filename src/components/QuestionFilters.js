import { Pressable, StyleSheet, Text, View } from "react-native";
import Button from "./Button";
import Field from "./Field";
import { colors } from "../styles/theme";

const levels = [
  ["", "Todos"],
  ["base", "Base"],
  ["intermediario", "Intermediário"],
  ["avancado", "Avançado"],
];

// Mantém os valores dos filtros na tela; a busca só é enviada ao tocar em "Buscar questões".
export default function QuestionFilters({
  search,
  onSearchChange,
  level,
  onLevelChange,
  year,
  onYearChange,
  onSubmit,
}) {
  return (
    <>
      <Text style={styles.sectionTitle}>Encontrar questões</Text>
      <Field
        label="Enunciado"
        value={search}
        onChangeText={onSearchChange}
        placeholder="Ex.: pirâmide, área, volume…"
      />
      <View style={styles.filterLabel}>
        <Text style={styles.label}>Nível</Text>
      </View>
      <View style={styles.chips}>
        {levels.map(([value, title]) => (
          <Pressable
            key={value}
            onPress={() => onLevelChange(value)}
            style={[
              styles.chip,
              level === value && styles.chipActive,
            ]}
          >
            <Text style={[styles.chipText, level === value && styles.chipTextActive]}>
              {title}
            </Text>
          </Pressable>
        ))}
      </View>
      <Field
        label="Ano (opcional)"
        value={year}
        onChangeText={onYearChange}
        placeholder="Ex.: 2024"
        keyboardType="number-pad"
      />
      <Button title="Buscar questões" onPress={onSubmit} />
    </>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 13,
  },
  label: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 8,
  },
  filterLabel: { marginTop: 1 },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 7, marginBottom: 15 },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.line,
  },
  chipActive: { backgroundColor: "#e8edff", borderColor: colors.blue },
  chipText: { color: colors.muted, fontSize: 12, fontWeight: "600" },
  chipTextActive: { color: colors.blue },
});
