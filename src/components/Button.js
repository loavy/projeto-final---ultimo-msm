import { Pressable, StyleSheet, Text } from "react-native";
import { colors } from "../styles/theme";

// Botão compartilhado com variações visuais e suporte a estados desabilitados.
export default function Button({
  title,
  onPress,
  secondary = false,
  danger = false,
  disabled = false,
}) {
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={[
        styles.button,
        secondary && styles.buttonSecondary,
        danger && styles.buttonDanger,
        disabled && styles.buttonDisabled,
      ]}
    >
      <Text style={[styles.buttonText, secondary && styles.buttonSecondaryText]}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 46,
    borderRadius: 12,
    paddingHorizontal: 17,
    backgroundColor: colors.blue,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
  },
  buttonText: { color: colors.white, fontSize: 14, fontWeight: "700" },
  buttonSecondary: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.line,
  },
  buttonSecondaryText: { color: colors.ink },
  buttonDanger: { backgroundColor: "#fff0ee" },
  buttonDisabled: { opacity: 0.5 },
});
