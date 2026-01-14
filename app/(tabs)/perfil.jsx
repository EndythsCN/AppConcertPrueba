import * as ImagePicker from "expo-image-picker";
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useStore } from "../../store/useStore";

export default function Perfil() {
  const { favoritos, imagenPerfil, setImagenPerfil } = useStore();

  const elegirFoto = async () => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync;

    if (permissionResult.granted === false) {
      Alert.alert(
        "Permiso denegado",
        "Se necesita permiso para acceder a las fotos."
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setImagenPerfil(result.assets[0].uri);
    }
  };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil de Usuario</Text>
      <TouchableOpacity onPress={elegirFoto} style={styles.fotoContainer}>
        {imagenPerfil ? (
          <Image source={{ uri: imagenPerfil }} style={styles.foto} />
        ) : (
          <Text style={styles.emoji}>📷</Text>
        )}

        <View style={styles.badgeEdit}>
          <Text style={{ fontSize: 12 }}>📷</Text>
        </View>
      </TouchableOpacity>

      <Text style={styles.Instruccion}> Toca la foto para cambiarla</Text>

      <View style={styles.contadorContainer}>
        <Text style={styles.numero}>{favoritos.length}</Text>
        <Text style={styles.etiquetas}>Favoritos</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#e0f7fa",
  },
  fotoContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#f0f0f0",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
    borderWidth: 2,
    borderColor: "#007AFF",
    position: "relative",
  },
  foto: {
    width: "100%",
    height: "100%",
    borderRadius: 60,
  },
  badgeEdit: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "white",
    padding: 6,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#ccc",
    elevation: 2,
  },
  instruccion: { color: "#888", marginBottom: 30, fontSize: 14 },
  emoji: { fontSize: 50, marginTop: 100 },
  title: { fontSize: 29, fontWeight: "bold" },
  text: { color: "#555", fontSize: 16 },
  contadorContainer: { alignItems: "center" },
  numero: { fontSize: 60, fontWeight: "900", color: "#007AFF" },
  etiquetas: { fontSize: 18, color: "#333" },
  subTitle: {
    fontSize: 16,
    color: "#555",
    textAlign: "center",
    marginTop: 10,
    paddingHorizontal: 20,
  },
});
