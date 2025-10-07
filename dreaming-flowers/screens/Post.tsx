import React from "react";
import { Text, View, StyleSheet, Dimensions } from "react-native";

// Obtener el ancho de la ventana para un diseño responsivo si es necesario
const { width } = Dimensions.get('window');

export default function Post({ route }) {
  const { post } = route.params;

  return (
    <View style={styles.container}>
      <View style={styles.postCard}>
        {/* Identificador del Post */}
        <Text style={styles.identifier}># {post.id}</Text>

        {/* Título del Post */}
        <Text style={styles.title}>{post.title}</Text>

        {/* Línea divisoria */}
        <View style={styles.divider} />

        {/* Descripción/Cuerpo del Post */}
        <Text style={styles.description}>{post.body}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e0f2f7', // Un azul muy claro y suave para el fondo
    alignItems: 'center', // Centrar la tarjeta en la pantalla
    justifyContent: 'center', // Centrar verticalmente
    padding: 20,
  },
  postCard: {
    backgroundColor: '#ffffff', // Fondo blanco puro para la tarjeta
    padding: 25,
    borderRadius: 15, // Esquinas más redondeadas para un look suave
    shadowColor: '#000', // Sombra para dar profundidad
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1, // Sombra sutil
    shadowRadius: 10,
    elevation: 8, // Sombra para Android
    width: width * 0.9, // La tarjeta ocupa el 90% del ancho de la pantalla
    maxWidth: 500, // Limitar el ancho máximo en pantallas grandes
  },
  identifier: {
    fontSize: 28, // Tamaño grande para el identificador
    fontWeight: '700', // Más negrita
    color: '#007bff', // Un azul vibrante para el ID
    marginBottom: 10,
    alignSelf: 'flex-end', // Alinear el ID a la derecha
  },
  title: {
    fontSize: 24, // Título un poco más grande
    fontWeight: 'bold', // Muy negrita
    color: '#333333', // Color oscuro para el título
    marginBottom: 15,
    textAlign: 'left', // Asegurar que el título esté alineado a la izquierda
  },
  divider: {
    height: 2,
    backgroundColor: '#e0e0e0', // Una línea gris clara como divisor
    marginVertical: 15, // Espacio antes y después del divisor
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#555555', // Un gris más suave para el cuerpo del texto
    textAlign: 'left',
  },
});