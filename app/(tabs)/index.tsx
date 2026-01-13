import { Link, useRouter } from "expo-router";
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function PantallaPrincipal() {
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [colorFondo, setColorFondo] = useState("#FFFFFF");
  const router = useRouter();

  const cambiarColor = () => {
    const nuevoColor = colorFondo === "#FFFFFF" ? "#ADD8E6" : "#FFFFFF";
    setColorFondo(nuevoColor);
  };

  return (
    <View style={[styles.container, { backgroundColor: colorFondo }]}>
      <ScrollView>
        <Text
          style={[styles.titulo, { color: nombre === "" ? "red" : "#333333" }]}
        >
          {nombre === ""
            ? "Por favor ingresa tu nombre"
            : `¡Hola, ${nombre} ${apellido}!`}
        </Text>

        <TouchableOpacity style={styles.boton} onPress={cambiarColor}>
          <Text style={styles.textoBoton}> Cambiar Color de Fondo </Text>
        </TouchableOpacity>

        <TextInput
          style={styles.input}
          placeholder="Escribe tu nombre"
          value={nombre}
          onChangeText={setNombre}
        />
        <TextInput
          style={styles.input}
          placeholder="Escribe tu apellido"
          value={apellido}
          onChangeText={setApellido}
        />

        <TouchableOpacity
          style={[styles.boton, { backgroundColor: "purple", marginTop: 10 }]}
          onPress={() => {
            router.push({
              pathname: "../detalles",
              params: { usuario: `${nombre} ${apellido}` },
            });
          }}
        >
          <Text style={styles.textoBoton}> Ir a Otra Pantalla (Router) </Text>
        </TouchableOpacity>

        <Link href="../detalles">
          <Text style={{ color: "blue", marginTop: 20, textAlign: "center" }}>
            Ir a Otra Pantalla (usando Link)
          </Text>
        </Link>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333333",
    marginBottom: 20,
    marginTop: 40,
    alignContent: "center",
    textAlign: "center",
  },
  input: {
    height: 40,
    width: "100%",
    borderWidth: 1,
    borderColor: "#CCCCCC",
    borderRadius: 8,
    marginBottom: 20,
    fontSize: 16,
  },
  boton: {
    backgroundColor: "#007AFF",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    marginBottom: 20,
  },
  textoBoton: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
});
