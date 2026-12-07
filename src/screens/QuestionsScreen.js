import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Platform,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Button from "../components/Button";
import QuestionCard from "../components/QuestionCard";
import QuestionFilters from "../components/QuestionFilters";
import QuestionForm from "../components/QuestionForm";
import {
  deleteQuestion,
  getQuestions,
  saveQuestion,
} from "../services/questionService";
import { colors } from "../styles/theme";

const EMPTY_FORM = {
  enunciado: "",
  explicacao: "",
  subtopico_id: "1",
  tipo: "base",
  conteudo: "",
};

// Coordena busca, filtros e ações de professor; componentes filhos cuidam apenas da apresentação.
export default function QuestionsScreen({ user, token, onLogout }) {
  // Estado da lista e dos controles que pertencem exclusivamente à tela de questões.
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState("");
  const [year, setYear] = useState("");
  const [expanded, setExpanded] = useState({});
  const [editing, setEditing] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  const loadQuestions = useCallback(
    async (filters = {}) => {
      setLoading(true);
      setError("");
      try {
        setQuestions(await getQuestions(filters));
      } catch (requestError) {
        // Exibe o erro e limpa resultados antigos para não confundir dados anteriores com a busca atual.
        setError(requestError.message);
        setQuestions([]);
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  useEffect(() => {
    // A primeira abertura da tela carrega a lista sem filtros.
    loadQuestions();
  }, [loadQuestions]);

  // Reaproveita os valores atuais após criar, editar ou excluir uma questão.
  function currentFilters() {
    return { q: search.trim(), nivel: level, ano: year.trim() };
  }

  // Preenche o formulário ao editar ou usa os valores iniciais ao criar uma questão.
  function openForm(question = null) {
    setEditing(question);
    setFormOpen(true);
    setForm({
      enunciado: question?.enunciado || "",
      explicacao: question?.explicacao || "",
      subtopico_id: String(question?.subtopico_id || question?.topicoid || "1"),
      tipo: question?.tipo || "base",
      conteudo: question?.conteudo || "",
    });
  }

  // Fecha o editor e encerra o modo de edição.
  function closeForm() {
    setFormOpen(false);
    setEditing(null);
  }

  // Salva e atualiza a lista mantendo a busca ativa.
  async function handleSaveQuestion() {
    try {
      await saveQuestion(editing, form, token);
      closeForm();
      await loadQuestions(currentFilters());
      Alert.alert("Pronto", "Questão salva.");
    } catch (requestError) {
      Alert.alert("Erro", requestError.message);
    }
  }

  // Executa a exclusão confirmada e recarrega os resultados filtrados.
  async function confirmDelete(question) {
    try {
      await deleteQuestion(question.id, token);
      await loadQuestions(currentFilters());
    } catch (requestError) {
      Alert.alert("Erro", requestError.message);
    }
  }

  // A Web usa confirmação do navegador; Android/iOS mantêm o diálogo nativo com ações.
  function handleDeleteQuestion(question) {
    const message = `Deseja excluir a questão ${question.id}?`;
    if (Platform.OS === "web") {
      if (window.confirm(`Excluir questão\n${message}`)) {
        confirmDelete(question);
      }
      return;
    }

    Alert.alert("Excluir questão", message, [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Excluir",
        style: "destructive",
        onPress: () => confirmDelete(question),
      },
    ]);
  }

  // Atualiza somente o campo editado sem descartar os demais valores do formulário.
  function updateForm(field, value) {
    setForm((currentForm) => ({ ...currentForm, [field]: value }));
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.topbar}>
        <View>
          <Text style={styles.eyebrow}>SESI • SENAI</Text>
          <Text style={styles.topTitle}>Matemática</Text>
        </View>
        <Pressable onPress={onLogout}>
          <Text style={styles.logout}>Sair</Text>
        </Pressable>
      </View>
      {/* A lista mantém cartões virtualizados e usa o cabeçalho para filtros e ações da tela. */}
      <FlatList
        data={questions}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <>
            <View style={styles.greeting}>
              <Text style={styles.greetingTitle}>
                Olá, {user.email.split("@")[0]} 👋
              </Text>
              <Text style={styles.muted}>
                Um passo de cada vez. Vamos estudar?
              </Text>
            </View>
            <QuestionFilters
              search={search}
              onSearchChange={setSearch}
              level={level}
              onLevelChange={setLevel}
              year={year}
              onYearChange={setYear}
              onSubmit={() => loadQuestions(currentFilters())}
            />
            {user.perfil === "professor" && (
              <View style={styles.professorBox}>
                <View style={styles.row}>
                  <View style={styles.professorDescription}>
                    <Text style={styles.professorTitle}>Área do professor</Text>
                    <Text style={styles.muted}>
                      Gerencie o banco de questões
                    </Text>
                  </View>
                  <Button title="＋ Nova" onPress={() => openForm()} />
                </View>
              </View>
            )}
            {formOpen && (
              <QuestionForm
                editing={editing}
                form={form}
                onChange={updateForm}
                onSave={handleSaveQuestion}
                onCancel={closeForm}
              />
            )}
            <View style={styles.resultsHeader}>
              <Text style={styles.sectionTitle}>Questões</Text>
              <Text style={styles.count}>{questions.length} encontradas</Text>
            </View>
            {loading && (
              <ActivityIndicator
                style={styles.loadingIndicator}
                color={colors.blue}
              />
            )}
            {!!error && (
              <View style={styles.errorBox}>
                <Text style={styles.errorText}>{error}</Text>
                <Button
                  title="Tentar novamente"
                  secondary
                  onPress={() => loadQuestions()}
                />
              </View>
            )}
            {!loading && !error && questions.length === 0 && (
              <Text style={styles.empty}>
                Nenhuma questão encontrada. Tente ajustar os filtros.
              </Text>
            )}
          </>
        }
        renderItem={({ item }) => (
          <QuestionCard
            question={item}
            expanded={!!expanded[item.id]}
            isProfessor={user.perfil === "professor"}
            onToggle={() =>
              setExpanded((current) => ({
                ...current,
                [item.id]: !current[item.id],
              }))
            }
            onEdit={() => openForm(item)}
            onDelete={() => handleDeleteQuestion(item)}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.pale,
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  topbar: {
    paddingHorizontal: 21,
    paddingVertical: 13,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  eyebrow: {
    color: colors.blue,
    fontWeight: "800",
    fontSize: 12,
    letterSpacing: 1.2,
  },
  topTitle: {
    color: colors.ink,
    fontSize: 21,
    fontWeight: "800",
    marginTop: 2,
  },
  logout: { color: colors.blue, fontWeight: "700", padding: 8 },
  listContent: { padding: 18, paddingBottom: 44 },
  greeting: {
    backgroundColor: "#eaf0ff",
    borderRadius: 18,
    padding: 18,
    marginBottom: 23,
  },
  greetingTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: colors.ink,
    marginBottom: 5,
  },
  muted: { color: colors.muted, fontSize: 13 },
  professorBox: {
    padding: 14,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 15,
    marginTop: 8,
  },
  professorDescription: { flex: 1 },
  professorTitle: { color: colors.ink, fontWeight: "800", fontSize: 15 },
  row: { flexDirection: "row", alignItems: "center", gap: 9, marginTop: 10 },
  sectionTitle: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 13,
  },
  resultsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 26,
  },
  count: { color: colors.muted, fontSize: 12 },
  loadingIndicator: { marginVertical: 22 },
  empty: {
    color: colors.muted,
    backgroundColor: colors.white,
    padding: 18,
    borderRadius: 13,
    lineHeight: 21,
  },
  errorBox: { backgroundColor: "#fff0ee", padding: 15, borderRadius: 13 },
  errorText: { color: colors.red, marginBottom: 8 },
});
