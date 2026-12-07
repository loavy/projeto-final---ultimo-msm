import * as SecureStore from "expo-secure-store";
import { api } from "./api";

const SESSION_KEY = "session";

// Recupera e decodifica a sessão; JSON inválido é propagado para o fluxo de restauração limpá-lo.
export function getSavedSession() {
  return SecureStore.getItemAsync(SESSION_KEY).then((saved) =>
    saved ? JSON.parse(saved) : null,
  );
}

// Armazena apenas os dados da sessão devolvidos pelo login.
export function saveSession(session) {
  return SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(session));
}

// Remove a credencial local usada para restaurar o acesso na próxima inicialização.
export function clearSavedSession() {
  return SecureStore.deleteItemAsync(SESSION_KEY);
}

// Envia as credenciais no formato esperado pela rota de autenticação.
export function authenticate(email, password) {
  return api("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email: email.trim(), senha: password }),
  });
}
