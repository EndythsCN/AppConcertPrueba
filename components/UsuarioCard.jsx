import { useRouter } from "expo-router";
import { TouchableOpacity, View, Text, Image, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useStore } from "../store/useStore";

export default function UsuarioCard({ item }) {
  const router = useRouter();
  const { favoritos, toggleFavorito } = useStore();
  const esFavorito = favoritos.includes(item.login.uuid);

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => {
        router.push({
          pathname: "/detalles",
          params: {
            nombre: item.name.first,
            apellido: item.name.last,
            email: item.email,
            foto: item.picture.large,
            latitud: item.location.coordinates.latitude,
            longitud: item.location.coordinates.longitude,
          },
        });
      }}
    >
        <Image source={{uri: item.picture.medium}} style={styles.foto} />

        <View style={styles.textoContainer}>
            <Text style={styles.nombre}>{item.name.first} {item.name.last}</Text>
            <Text style={styles.email}>{item.email}</Text>
            <Text style={styles.pais}>{item.location.country}</Text>
        </View>
        <TouchableOpacity
            onPress={() => toggleFavorito(item.login.uuid)}
            style={{padding: 10}}
            >
                <Ionicons
                    name={esFavorito ? "heart" : "heart-outline"}
                    size={24}
                    color={esFavorito ? "red" : "gray"}
                />
            </TouchableOpacity>

    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
 card: {
    flexDirection: "row",
    backgroundColor: "white",
    marginBottom: 15,
    padding: 15,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    alignItems: "center",
  },
  foto: { width: 60, height: 60, borderRadius: 30, marginRight: 15 },
  textoContainer: { flex: 1 },
  nombre: { fontSize: 18, fontWeight: "bold", color: "#333" },
  email: { fontSize: 14, color: "#666", marginTop: 2 },
  pais: { fontSize: 12, color: "#007AFF", marginTop: 5, fontWeight: "600" },
});