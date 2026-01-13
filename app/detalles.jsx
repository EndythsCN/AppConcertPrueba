import { Link, useLocalSearchParams } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";
export default function Detalles() {
  const { nombre, apellido, email, foto } = useLocalSearchParams();
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Detalles del Usuario</Text>
      <View style={styles.card}>
        {foto && <Image source={{ uri: foto }} style={styles.fotoGrande} />}
        <Text style={styles.nombre}>
          {nombre} {apellido}
        </Text>
        <Text style={styles.email}>{email}</Text>
      </View>
      <Link href=".." style={styles.botonVolver}>
        Volver
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#1a1a1a",
    padding: 20,
  },
  header: {
    fontSize: 20,
    color: "#aaa",
    marginBottom: 20,
    textTransform: "uppercase",
    letterSpacing: 2,
  },
  card: {
    backgroundColor: "#fff",
    width: "85%",
    borderRadius: 20,
    padding: 30,
    alignItems: "center",
    elevation: 10,
  },
  fotoGrande: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
    borderWidth: 4,
    borderColor: "#007AFF",
  },
  nombre: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
    marginBottom: 5,
  },
  email: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
  },
  botonVolver: {
    marginTop: 40,
    color: "#007AFF",
    fontSize: 18,
    fontWeight: "bold",
  },
});
