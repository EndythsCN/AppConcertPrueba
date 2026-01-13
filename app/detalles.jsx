import { Link, useLocalSearchParams } from 'expo-router';
import { Text, View, StyleSheet } from 'react-native';
export default function Detalles() {
  const { usuario } = useLocalSearchParams();
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Detalles Screen</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Datos</Text>
        <Text style={styles.value}>{usuario ? usuario : "Anonimo"}</Text>
      </View>
      <Text style={styles.text}>
        Probandoooo a pasar dagtos
      </Text>
      <Link href="/" style={styles.link}>Go to Home</Link> 
    </View>
  );
}

const styles = StyleSheet.create({
container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5', // Un gris clarito
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
    marginBottom: 20,
    elevation: 3, // Sombra Android
    shadowColor: '#000', // Sombra iOS
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 }
  },
  label: {
    fontSize: 14,
    color: '#888',
    marginBottom: 5,
    textTransform: 'uppercase',
  },
  valor: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'purple',
  },
  text: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
    color: '#666',
  },
  link: {
    marginTop: 20,
    color: '#007AFF',
    fontSize: 18,
    fontWeight: 'bold',
  }

});