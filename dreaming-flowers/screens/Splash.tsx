import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Animated,
  StatusBar,
} from "react-native";

export default function Splash({ navigation }) {
  // Usamos useRef para mantener los valores de la animación sin causar re-renders
  const fadeAnim = useRef(new Animated.Value(0)).current; // Inicia con opacidad 0
  const positionAnim = useRef(new Animated.Value(20)).current; // Inicia 20px más abajo

  useEffect(() => {
    // Secuencia de animación
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1, // La opacidad final será 1
        duration: 1500, // Duración de 1.5 segundos
        useNativeDriver: true,
      }),
      Animated.timing(positionAnim, {
        toValue: 0, // La posición final será la original (0)
        duration: 1500,
        useNativeDriver: true,
      }),
    ]).start();

    // Navegación después de 3 segundos
    // ... dentro de useEffect
    const timer = setTimeout(() => {
      console.log("Splash: Intentando navegar a Login..."); // <-- AÑADE ESTO
      navigation.replace('Login');
    }, 3000);

    // Limpieza del temporizador si el componente se desmonta
    return () => clearTimeout(timer);
  }, [fadeAnim, positionAnim, navigation]);

  return (
    <View style={styles.container}>
      {/* Controla la barra de estado para que los iconos (hora, batería) sean oscuros */}
      <StatusBar barStyle="dark-content" backgroundColor="#FEFBF6" />

      <Animated.View
        style={[
          styles.contentContainer,
          {
            opacity: fadeAnim, // Aplicamos la animación de opacidad
            transform: [{ translateY: positionAnim }], // Aplicamos la animación de posición
          },
        ]}
      >
        <Image
          source={{
            uri: "https://marketplace.canva.com/2pcwc/MAEr652pcwc/1/tl/canva-korean-playful-doodled-pink-flowers-MAEr652pcwc.png",
          }}
          style={styles.logo}
        />
        <Text style={styles.title}>Mi App Genial</Text>
        <Text style={styles.subtitle}>Cargando tu experiencia...</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FEFBF6", // Un blanco cálido y amigable
  },
  contentContainer: {
    alignItems: "center", // Centra el contenido dentro del contenedor animado
  },
  logo: {
    width: 150,
    height: 150,
    borderRadius: 75, // Mantenemos el círculo perfecto
    marginBottom: 25,
  },
  title: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#E178C5", // Un color rosado inspirado en el logo
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#BDBDBD", // Un gris suave para el subtítulo
  },
});
