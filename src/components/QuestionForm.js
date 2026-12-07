import { StyleSheet, Text, View } from "react-native";
import Button from "./Button";
import Field from "./Field";
import { colors } from "../styles/theme";

// Formulário controlado: o estado e as operações de salvar/cancelar pertencem à tela pai.
export default function QuestionForm({
  editing,
  form,
  onChange,
  onSave,
  onCancel,
}) {
  return (
    <View style={styles.formCard}>
      <Text style={styles.sectionTitle}>
        {editing ? `Editar questão ${editing.id}` : "Nova questão"}
      </Text>
      <Field
        label="Enunciado"
        value={form.enunciado}
        onChangeText={(value) => onChange("enunciado", value)}
        placeholder="Escreva o enunciado"
      />
      <Field
        label="Explicação"
        value={form.explicacao}
        onChangeText={(value) => onChange("explicacao", value)}
        placeholder="Como resolver?"
      />
      <Field
        label="Subtópico ID"
        value={form.subtopico_id}
        onChangeText={(value) => onChange("subtopico_id", value)}
        keyboardType="number-pad"
      />
      <View style={styles.row}>
        <Button title="Salvar" onPress={onSave} />
        <Button title="Cancelar" secondary onPress={onCancel} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  formCard: {
    padding: 15,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 15,
    marginTop: 12,
  },
  sectionTitle: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 13,
  },
  row: { flexDirection: "row", alignItems: "center", gap: 9, marginTop: 10 },
});
