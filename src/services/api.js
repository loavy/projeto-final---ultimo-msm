// A URL é configurada pelo ambiente e normalizada para evitar barras duplicadas nas rotas.
const API_URL = (process.env.EXPO_PUBLIC_API_URL || "").replace(/\/$/, "");

export { API_URL };

// Centraliza cabeçalhos, autenticação e conversão de erros para todas as chamadas HTTP.
export async function api(path, options = {}, token) {
  if (!API_URL) {
    throw new Error(
      "Configure EXPO_PUBLIC_API_URL no arquivo .env do app mobile.",
    );
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      Accept: "application/json",
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  // Algumas rotas de escrita podem responder sem JSON; nesse caso, o corpo vazio é aceito.
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.mensagem || "Não foi possível falar com a API.");
  }

  return data;
}
