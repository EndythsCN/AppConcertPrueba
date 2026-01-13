import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useStore } from "../store/useStore";

export default function Ajustes() {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState("");
  const router = useRouter();
  const { favoritos, toogleFavorito } = useStore();

  useEffect(() => {
    obtenerUsuarios();
  }, []);

  const obtenerUsuarios = async () => {
    try {
      const respuesta = await fetch("https://randomuser.me/api/?results=50");
      const json = await respuesta.json();
      setUsuarios(json.results);
    } catch (error) {
      console.error(error);
    } finally {
      setCargando(false);
    }
  };
  const usuariosFiltrados = usuarios.filter((usuario) => {
    const nombreCompleto =
      `${usuario.name.first} ${usuario.name.last}`.toLowerCase();
    const textoBuscado = busqueda.toLowerCase();
    return nombreCompleto.includes(textoBuscado);
  });

  const renderItem = ({ item }) => {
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
            },
          });
        }}
      >
        <Image source={{ uri: item.picture.medium }} style={styles.avatar} />
        <View style={styles.textoContainer}>
          <Text style={styles.nombre}>
            {item.name.first} {item.name.last}
          </Text>
          <Text style={styles.email}>{item.email}</Text>
          <Text style={styles.pais}>{item.location.country}</Text>
        </View>
        <TouchableOpacity
          onPress={() => toogleFavorito(item.login.uuid)}
          style={{ padding: 10 }}
        >
          <Ionicons
            name={esFavorito ? "heart" : "heart-outline"}
            size={28}
            color={esFavorito ? "red" : "gray"}
          />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}> Lista de Usuarios (API)</Text>

      <View style={styles.buscadorContainer}>
        <TextInput
          style={styles.inputBuscador}
          placeholder="Buscar Usuarios"
          value={busqueda}
          onChangeText={setBusqueda}
        />
      </View>
      {cargando ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        <FlatList
          data={usuariosFiltrados}
          renderItem={renderItem}
          keyExtractor={(item) => item.login.uuid}
          contentContainerStyle={styles.lista}
          ListEmptyComponent={
            <Text style={styles.textoVacio}>No se encontraron Usuarios</Text>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f2f5",
    paddingTop: 50,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#333",
  },
  buscadorContainer: {
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  inputBuscador: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#ddd",
    elevation: 2,
  },
  textoVacio: {
    textAlign: "center",
    marginTop: 50,
    fontSize: 18,
    color: "#999",
  },
  lista: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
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
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 15,
  },
  textoContainer: {
    flex: 1,
  },
  nombre: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  email: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
  },
  pais: {
    fontSize: 12,
    color: "#007AFF",
    marginTop: 5,
    fontWeight: "600",
  },
});
