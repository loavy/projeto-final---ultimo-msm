// Orquestra a sessão global e escolhe qual tela apresentar; cada tela mantém seu próprio estado.
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  SafeAreaView,
  StyleSheet,
  View,
} from "react-native";
import LoginScreen from "./src/screens/LoginScreen";
import QuestionsScreen from "./src/screens/QuestionsScreen";
import {
  authenticate,
  clearSavedSession,
  getSavedSession,
  saveSession,
} from "./src/services/authService";
import { colors } from "./src/styles/theme";

export default function App() {
  // Esses dados são compartilhados entre as telas autenticadas e o fluxo de login.
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [restoring, setRestoring] = useState(true);
  const [loginLoading, setLoginLoading] = useState(false);

  useEffect(() => {
    async function restoreSession() {
      try {
        const session = await getSavedSession();
        if (session) {
          setUser(session.usuario);
          setToken(session.token);
        }
      } catch {
        // Uma sessão local ilegível não pode ser restaurada; remova-a para permitir novo login.
        await clearSavedSession();
      } finally {
        setRestoring(false);
      }
    }

    restoreSession();
  }, []);

  // Persiste o acesso quando possível, mas não bloqueia o login se o armazenamento local falhar.
  async function handleLogin(email, password) {
    setLoginLoading(true);
    try {
      const result = await authenticate(email, password);
      const session = { usuario: result.usuario, token: result.token };
      setUser(result.usuario);
      setToken(result.token);
      try {
        await saveSession(session);
      } catch (storageError) {
        console.warn("Não foi possível salvar a sessão localmente.", storageError);
      }
    } finally {
      setLoginLoading(false);
    }
  }

  // Limpa primeiro a sessão persistida para não deixar um login antigo ativo ao reiniciar o app.
  async function handleLogout() {
    await clearSavedSession();
    setUser(null);
    setToken(null);
  }

  // Evita exibir a tela de login antes de terminar a leitura da sessão salva.
  if (restoring) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator color={colors.blue} />
      </SafeAreaView>
    );
  }

  if (!user) {
    return <LoginScreen loading={loginLoading} onLogin={handleLogin} />;
  }

  return <QuestionsScreen user={user} token={token} onLogout={handleLogout} />;
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
});
