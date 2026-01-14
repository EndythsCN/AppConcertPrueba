import { StyleSheet, Text, View, Alert, TouchableOpacity } from "react-native";
import {useStore} from "../store/useStore";
import * as ImagePicker from 'expo-image-picker';

export default function Perfil() {
  const { favoritos, imagenPerfil, setImagenPerfil } = useStore();

  const elegirFoto = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync

    if (permissionResult.granted === false) {
      Alert.alert("Permiso denegado", "Se necesita permiso para acceder a las fotos.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    })

    if (!result.canceled) {
      setImagenPerfil(result.assets[0].uri);
    }
  }
  return (
   <View style={styles.container}>
    <Text style={styles.title}>Perfil de Usuario</Text>
    <TouchableOpacity onPress={elegirFoto} style={styles.fotoContainer}>
      {ImagenPerfil ? (
        <Image source={()}
      )}
   </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#e0f7fa"
  },
  emoji: { fontSize: 50, marginTop: 100},
  title: { fontSize: 29, fontWeight: "bold" },
  text: { color: "#555", fontSize: 16 },
  contadorContainer: { alignItems: 'center' },
  numero: { fontSize: 60, fontWeight: '900', color: '#007AFF' },
  etiquetas: { fontSize: 18, color: '#333' },
  subTitle: {
    fontSize: 16,
    color: "#555",
    textAlign: "center",
    marginTop: 10,
    paddingHorizontal: 20,
  },
});
