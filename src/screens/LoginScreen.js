import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Button from "../components/Button";
import Field from "../components/Field";
import { API_URL } from "../services/api";
import { colors } from "../styles/theme";

// Cuida dos campos e mensagens de login; a autenticação propriamente dita vem por callback.
export default function LoginScreen({ loading, onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // Mantém a tela desacoplada da API e converte falhas da autenticação em feedback visível.
  async function submitLogin() {
    setLoginError("");
    try {
      await onLogin(email.trim(), password);
      setPassword("");
    } catch (error) {
      const message = error.message || "Verifique sua conexão e tente novamente.";
      setLoginError(message);
      Alert.alert("Não foi possível entrar", message);
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.loginWrap}
      >
        <View style={styles.brandMark}>
          <Text style={styles.brandIcon}>π</Text>
        </View>
        <Text style={styles.eyebrow}>SESI • SENAI</Text>
        <Text style={styles.title}>Estude matemática{"\n"}no seu ritmo.</Text>
        <Text style={styles.subtitle}>
          Entre para consultar questões, respostas e explicações.
        </Text>
        <Field
          label="E-mail"
          value={email}
          onChangeText={setEmail}
          placeholder="voce@exemplo.com"
          keyboardType="email-address"
        />
        <Field
          label="Senha"
          value={password}
          onChangeText={setPassword}
          placeholder="Sua senha"
          secureTextEntry
        />
        {!!loginError && <Text style={styles.loginError}>{loginError}</Text>}
        <Button
          title={loading ? "Entrando…" : "Entrar"}
          onPress={submitLogin}
          disabled={loading || !email || !password}
        />
        <Text style={styles.apiHint}>
          {API_URL
            ? "Conectado à API configurada"
            : "Configure EXPO_PUBLIC_API_URL para conectar à API."}
        </Text>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.pale,
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  loginWrap: { flex: 1, justifyContent: "center", padding: 26 },
  brandMark: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: "#e8edff",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 25,
  },
  brandIcon: { color: colors.blue, fontSize: 30, fontWeight: "700" },
  eyebrow: {
    color: colors.blue,
    fontWeight: "800",
    fontSize: 12,
    letterSpacing: 1.2,
  },
  title: {
    fontSize: 34,
    lineHeight: 40,
    color: colors.ink,
    fontWeight: "800",
    marginTop: 9,
  },
  subtitle: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 12,
    marginBottom: 28,
  },
  apiHint: {
    textAlign: "center",
    color: colors.muted,
    fontSize: 12,
    marginTop: 16,
  },
  loginError: {
    color: colors.red,
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 12,
  },
});
