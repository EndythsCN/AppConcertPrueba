import { StyleSheet, Text, View } from "react-native";

export default function Perfil() {
  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>👤</Text>
      <Text style={styles.title}>Perfilado</Text>
      <Text style={styles.text}>Mi pruebaaaa</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#e0f7fa", // Un azul muy claro
  },
  emoji: { fontSize: 50, marginBottom: 20 },
  title: { fontSize: 28, marginBottom: 10, fontWeight: "bold" },
  text: { color: "#555", fontSize: 16 },
});
