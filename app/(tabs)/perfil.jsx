import { StyleSheet, Text, View } from "react-native";
import {useStore} from "../store/useStore";

export default function Perfil() {
  const { favoritos } = useStore();
  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>❤</Text>
      <Text style={styles.title}>Mis favoritos</Text>

      <View style={styles.container}>
        <Text style={styles.numero}>{favoritos.length}</Text>
        <Text style={styles.etiquetas}>Usuarios Guardados</Text>
        <Text style = {styles.subTitle}>
        Aquí encontrarás todos los usuarios que has marcado como favoritos.
      </Text>
      </View>
      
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
