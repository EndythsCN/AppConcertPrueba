import { Link, Stack, useLocalSearchParams } from "expo-router";
import {
  Linking,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView
} from "react-native";
import Animated, {FadeInDown, FadeInUp, BounceIn} from "react-native-reanimated";
export default function Detalles() {
  const { nombre, apellido, email, foto, latitud, longitud } =
    useLocalSearchParams();
  const abrirMapaExterno = () => {
    const url = Platform.select({
      android: `geo:0,0?q=${latitud},${longitud}(${nombre} ${apellido})`,
    });
    Linking.openURL(url);
  };
  return (
    <ScrollView
      contentContainerStyle={{ flexGrow: 1, backgroundColor: "#1a1a1a" }}
    >
      <View style={styles.container}>
        <Stack.Screen options={{ headerShown: false }} />
        <Text style={styles.header}>Detalles del Usuario</Text>

        <Animated.View 
        style={styles.card}
        entering={FadeInDown.delay(100).duration(600).springify()}>
          {foto && ( <Animated.Image 
          source={{ uri: foto }} 
          style={styles.fotoGrande} 
          entering={BounceIn.delay(200).duration(600)}
          />)}
          <Animated.Text 
          style={styles.nombre}
          entering={FadeInUp.delay(400)}
          >
            {nombre} {apellido}
          </Animated.Text>
          <Animated.Text 
          style={styles.email}
          entering={FadeInUp.delay(500)}
          >
            
            {email}

          </Animated.Text>

          <Text style={styles.subTitle}>Ubicación:</Text>

          <View style={styles.mapContainer}>
            <Text style={styles.emojiMapa}>🗺</Text>
            <Text style={styles.textoMapa}>
              Lat : {parseFloat(latitud).toFixed(4)} , Lon :{" "}
              {parseFloat(longitud).toFixed(4)}
            </Text>
            <TouchableOpacity
              style={styles.botonMapa}
              onPress={abrirMapaExterno}
            >
              <Text style={styles.linkMapa}>Ver en mapa externo</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
        <Link href=".." style={styles.botonVolver}>
          Volver
        </Link>
      </View>
    </ScrollView>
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
  subTitle: {
    alignSelf: "flex-start",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 10,
    marginBottom: 10,
  },
  mapContainer: {
    width: "100%",
    backgroundColor: "#f0f5ff", // Un azulito muy claro
    borderRadius: 15,
    padding: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#cce0ff",
    borderStyle: "dashed",
  },
  emojiMapa: { fontSize: 40, marginBottom: 10 },
  textoMapa: { color: "#666", marginBottom: 15, fontSize: 12 },
  botonMapa: {
    backgroundColor: "#34A853", // Verde Google Maps
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    elevation: 3,
  },
  textoBotonMapa: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});
