import { useState } from "react";
import { StyleSheet, TextInput, View, Text } from "react-native";

export default function App() {
  const [nome, setNome] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.saudacaozinha}>
        Olá, {nome === "" ? "visitante" : nome}
      </Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu nome"
        value={nome}
        onChangeText={setNome}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 16,
  },
  input: {
    borderWidth: 1,
    marginVertical: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 14,
  },
  saudacaozinha: {
    textAlign: "center",
    fontSize: 18,
  },
});