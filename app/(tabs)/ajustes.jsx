import {  useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import UsuarioCard from "../../components/UsuarioCard";
import { useUsuario } from "../../hooks/useUsuario";


export default function Ajustes() {
const {usuarios, cargando} = useUsuario();
  const [busqueda, setBusqueda] = useState("");
 

  const usuariosFiltrados = usuarios.filter((usuario) => {
    const nombreCompleto =
      `${usuario.name.first} ${usuario.name.last}`.toLowerCase();
    const textoBuscado = busqueda.toLowerCase();
    return nombreCompleto.includes(textoBuscado);
  });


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
          keyExtractor={(item) => item.login.uuid}
          contentContainerStyle={styles.lista}
          renderItem={({item}) => <UsuarioCard item={item} />}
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
});
