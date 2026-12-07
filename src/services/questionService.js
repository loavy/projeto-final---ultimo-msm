import { api } from "./api";

// Só envia filtros preenchidos, permitindo reutilizar a rota sem parâmetros.
export function getQuestions(filters = {}) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value) params.set(key, value);
  });
  const query = params.size ? `?${params}` : "";
  return api(`/api/questoes${query}`);
}

// Escolhe POST ou PUT conforme exista uma questão em edição e normaliza o ID numérico.
export function saveQuestion(question, form, token) {
  const body = JSON.stringify({
    ...form,
    subtopico_id: Number(form.subtopico_id),
  });
  const path = question ? `/api/questoes/${question.id}` : "/api/questoes";

  return api(
    path,
    { method: question ? "PUT" : "POST", body },
    token,
  );
}

// A exclusão exige o token, pois é uma operação restrita a professores.
export function deleteQuestion(questionId, token) {
  return api(`/api/questoes/${questionId}`, { method: "DELETE" }, token);
}
