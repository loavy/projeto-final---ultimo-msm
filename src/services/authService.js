import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";
import { api } from "./api";

const SESSION_KEY = "session";

// SecureStore protege a sessão em iOS/Android. No navegador, use localStorage,
// já que SecureStore não oferece armazenamento persistente nessa plataforma.
function getStoredItem() {
  return Platform.OS === "web"
    ? Promise.resolve(globalThis.localStorage?.getItem(SESSION_KEY) ?? null)
    : SecureStore.getItemAsync(SESSION_KEY);
}

function setStoredItem(value) {
  return Platform.OS === "web"
    ? Promise.resolve(globalThis.localStorage.setItem(SESSION_KEY, value))
    : SecureStore.setItemAsync(SESSION_KEY, value);
}

function deleteStoredItem() {
  return Platform.OS === "web"
    ? Promise.resolve(globalThis.localStorage?.removeItem(SESSION_KEY))
    : SecureStore.deleteItemAsync(SESSION_KEY);
}

// Recupera e decodifica a sessão; JSON inválido é propagado para o fluxo de restauração limpá-lo.
export async function getSavedSession() {
  const saved = await getStoredItem();
  return saved ? JSON.parse(saved) : null;
}

// Armazena apenas os dados da sessão devolvidos pelo login.
export function saveSession(session) {
  return setStoredItem(JSON.stringify(session));
}

// Remove a credencial local usada para restaurar o acesso na próxima inicialização.
export function clearSavedSession() {
  return deleteStoredItem();
}

// Envia as credenciais no formato esperado pela rota de autenticação.
export function authenticate(email, password) {
  return api("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email: email.trim(), senha: password }),
  });
}
