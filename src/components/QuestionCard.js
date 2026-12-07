import { Pressable, StyleSheet, Text, View } from "react-native";
import Button from "./Button";
import { colors } from "../styles/theme";

// Apresenta uma questão e delega à tela as ações que alteram estado ou dados do servidor.
export default function QuestionCard({
  question,
  expanded,
  isProfessor,
  onToggle,
  onEdit,
  onDelete,
}) {
  // A resposta correta pode não existir; nesse caso, a interface mostra uma mensagem alternativa.
  const answer = question.alternativas?.find((alternative) => alternative.correta);

  return (
    <View style={styles.card}>
      <View style={styles.metaRow}>
        <Text style={styles.meta}>
          {question.vestibular || "Questão"}
          {question.ano ? ` · ${question.ano}` : ""}
        </Text>
        {question.nivel && (
          <Text style={styles.levelTag}>{question.nivel}</Text>
        )}
      </View>
      <Text style={styles.questionId}>QUESTÃO {question.id}</Text>
      <Text style={styles.questionText}>
        {question.enunciado || "Enunciado não informado."}
      </Text>
      {question.alternativas?.map((alternative) => (
        <Text
          key={`${question.id}-${alternative.letra}`}
          style={styles.alternative}
        >
          <Text style={styles.alternativeLetter}>{alternative.letra}) </Text>
          {alternative.texto}
        </Text>
      ))}
      <Pressable onPress={onToggle} style={styles.answerButton}>
        <Text style={styles.answerButtonText}>
          {expanded
            ? "Ocultar resolução  −"
            : "Ver resposta e explicação  ＋"}
        </Text>
      </Pressable>
      {expanded && (
        <View style={styles.answerBox}>
          <Text style={styles.label}>RESPOSTA</Text>
          <Text style={styles.answerText}>
            {answer
              ? `${answer.letra}) ${answer.texto}`
              : "Resposta não cadastrada."}
          </Text>
          <Text style={[styles.label, styles.explanationLabel]}>
            EXPLICAÇÃO
          </Text>
          <Text style={styles.answerText}>
            {question.explicacao || "Explicação não cadastrada."}
          </Text>
        </View>
      )}
      {isProfessor && (
        <View style={styles.row}>
          <Button title="Editar" secondary onPress={onEdit} />
          <Button title="Excluir" danger onPress={onDelete} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 16,
    padding: 16,
    marginBottom: 13,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  meta: { color: colors.muted, fontSize: 12 },
  levelTag: {
    color: colors.blue,
    backgroundColor: "#eff2ff",
    fontSize: 10,
    fontWeight: "700",
    overflow: "hidden",
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  questionId: {
    color: colors.blue,
    fontSize: 10,
    letterSpacing: 1,
    fontWeight: "800",
    marginTop: 13,
  },
  questionText: {
    color: colors.ink,
    fontSize: 15,
    lineHeight: 23,
    fontWeight: "600",
    marginTop: 6,
  },
  alternative: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
  },
  alternativeLetter: { color: colors.ink, fontWeight: "800" },
  answerButton: {
    borderTopWidth: 1,
    borderTopColor: colors.line,
    marginTop: 15,
    paddingTop: 13,
  },
  answerButtonText: { color: colors.blue, fontSize: 13, fontWeight: "700" },
  answerBox: {
    marginTop: 12,
    padding: 13,
    borderRadius: 12,
    backgroundColor: "#f3f6ff",
  },
  label: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 8,
  },
  answerText: { color: colors.ink, fontSize: 13, lineHeight: 20, marginTop: 4 },
  explanationLabel: { marginTop: 14 },
  row: { flexDirection: "row", alignItems: "center", gap: 9, marginTop: 10 },
});
