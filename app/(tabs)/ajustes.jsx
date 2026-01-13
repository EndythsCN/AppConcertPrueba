import { useState, useEffect } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function Ajustes() {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    obtenerUsuarios();
  }, []);

  const obtenerUsuarios = async () => {
    try {
      const respuesta = await fetch("https://randomuser.me/api/?results=30");
      const json = await respuesta.json();
      setUsuarios(json.results);
    } catch (error) {
      console.error(error);
    } finally {
      setCargando(false);
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.picture.medium }} style={styles.avatar} />
      <View style={styles.textoContainer}>
        <Text style={styles.nombre}>
          {item.name.first} {item.name.last}
        </Text>
        <Text style={styles.email}>{item.email}</Text>
        <Text style={styles.pais}>{item.location.country}</Text>
      </View>
    </View>
  );
  return (
    <View style={styles.container}>
      <Text style={styles.title}> Lista de Usuarios (API)</Text>
      {cargando ?(
      
      <ActivityIndicator size="large" color="#0000ff" />
      ) : (
      <FlatList
        data={usuarios}
        renderItem={renderItem}
        keyExtractor={(item) => item.login.uuid}
        contentContainerStyle={styles.lista}
      />
      )
    }
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
    paddingTop: 50, 
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  lista: {
    paddingHorizontal: 20,
    paddingBottom: 20, 
  },
  card: {
    flexDirection: 'row', 
    backgroundColor: 'white',
    marginBottom: 15,
    padding: 15,
    borderRadius: 12,
   
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3, 
    alignItems: 'center',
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
    fontWeight: 'bold',
    color: '#333',
  },
  email: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  pais: {
    fontSize: 12,
    color: '#007AFF',
    marginTop: 5,
    fontWeight: '600',
  }
});
