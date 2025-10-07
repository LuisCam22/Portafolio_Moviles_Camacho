import React, { useEffect, useState } from "react";
import {
  Text,
  View,
  ActivityIndicator,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView, // Usado para evitar que el contenido se solape con la barra de estado/notch
} from "react-native";

export default function Home({ navigation }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => response.json())
      .then((data) => {
        setPosts(data.slice(0, 10)); // Mantenemos solo 10 posts
        setLoading(false);
      })
      .catch((error) => {
        console.log("Detalles de error", error);
        setLoading(false);
      });
  }, []);

  // Componente para renderizar cada "tarjeta" de post en la lista

  const renderPostItem = ({ item }) => (
    <TouchableOpacity
      style={styles.postCard}
      onPress={() => navigation.navigate('Post', { post: item })}
    >
      <View style={styles.postCardContent}>
        <Text style={styles.postCardTitle} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.postCardBody} numberOfLines={2}>{item.body}</Text>
      </View>
      <Text style={styles.postCardAction}>→</Text>
    </TouchableOpacity>
  );

  // Pantalla de carga mejorada
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007bff" />
        <Text style={styles.loadingText}>Cargando publicaciones...</Text>
      </View>
    );
  }

  // Pantalla principal con la lista de posts
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={posts}
        renderItem={renderPostItem}
        keyExtractor={(item) => item.id.toString()}
        ListHeaderComponent={() => <Text style={styles.headerTitle}>Explorar Publicaciones</Text>}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={{ paddingHorizontal: 20, paddingVertical: 10 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f8', // Un fondo gris claro muy neutro
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f4f6f8',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    marginTop: 10,
  },
  separator: {
    height: 15, // Espacio vertical entre las tarjetas
  },
  postCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row', // Para alinear el contenido y la flecha
    alignItems: 'center',
    // Sombra sutil para dar elevación (similar a la pantalla de Post)
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 5,
  },
  postCardContent: {
    flex: 1, // Ocupa todo el espacio disponible menos el de la flecha
  },
  postCardTitle: {
    fontSize: 16,
    fontWeight: '600', // Semi-bold para el título
    color: '#333',
    marginBottom: 5,
  },
  postCardBody: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
 postCardAction: {
    fontSize: 24,
    color: '#007bff', // Un color de acento para la acción
    marginLeft: 15,
  },
});
