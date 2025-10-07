import React, { useRef, useState } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    TextInput,
    StyleSheet,
    Image,
    KeyboardAvoidingView,
    Platform,
    Animated,
    Alert,
    // Para mostrar alertas nativas
} from "react-native";

export default function Login({ navigation }) {
    const [correo, setCorreo] = useState('');
    const [contrasenia, setContrasenia] = useState('');
    // Usamos useRef para la animación
    const shakeAnimation = useRef(new Animated.Value(0)).current;

    const startShake = () => {
        Animated.sequence([
            Animated.timing(shakeAnimation, { toValue: 10, duration: 100, useNativeDriver: true }),
            Animated.timing(shakeAnimation, { toValue: -10, duration: 100, useNativeDriver: true }),
            Animated.timing(shakeAnimation, { toValue: 10, duration: 100, useNativeDriver: true }),
            Animated.timing(shakeAnimation, { toValue: 0, duration: 100, useNativeDriver: true })
        ]).start();
    };

    const verificarLogin = () => {
        if (correo.toLowerCase() === 'admin@gmail.com' && contrasenia === '123') {
            navigation.replace('Home');
        } else {
            // Mostramos una alerta al usuario y activamos la animación
            Alert.alert("Error", "Correo o contraseña incorrectos.");
            startShake();
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={styles.container}
        >
            <View style={styles.header}>
                <Image
                    source={{ uri: 'https://marketplace.canva.com/2pcwc/MAEr652pcwc/1/tl/canva-korean-playful-doodled-pink-flowers-MAEr652pcwc.png' }}
                    style={styles.logo}
                />
                <Text style={styles.title}>¡Bienvenido de Nuevo!</Text>
                <Text style={styles.subtitle}>Ingresa para continuar</Text>
            </View>

            <Animated.View style={{ transform: [{ translateX: shakeAnimation }] }}>
                <TextInput
                    style={styles.input}
                    placeholder="Correo Electrónico"
                    placeholderTextColor="#999"
                    value={correo}
                    onChangeText={setCorreo}
                    keyboardType="email-address"
                    autoCapitalize="none"
                />
                <TextInput
                    style={styles.input}
                    placeholder="Contraseña"
                    placeholderTextColor="#999"
                    value={contrasenia}
                    onChangeText={setContrasenia}
                    secureTextEntry={true} // Oculta la contraseña
                />
            </Animated.View>

            <TouchableOpacity style={styles.button} onPress={verificarLogin}>
                <Text style={styles.buttonText}>Ingresar</Text>
            </TouchableOpacity>

            <TouchableOpacity>
                <Text style={styles.forgotPasswordText}>¿Olvidaste tu contraseña?</Text>
            </TouchableOpacity>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 30,
        backgroundColor: '#FEFBF6', // Mismo fondo que el Splash
    },
    header: {
        alignItems: 'center',
        marginBottom: 40,
    },
    logo: {
        width: 100,
        height: 100,
        borderRadius: 50,
        marginBottom: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#333',
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        color: '#777',
        textAlign: 'center',
        marginTop: 5,
    },
    input: {
        backgroundColor: '#F7F7F7',
        borderWidth: 1,
        borderColor: '#E8E8E8',
        borderRadius: 12,
        paddingVertical: 15,
        paddingHorizontal: 20,
        marginBottom: 15,
        fontSize: 16,
        color: '#333',
    },
    button: {
        backgroundColor: '#E178C5', // Mismo color rosado del Splash
        borderRadius: 12,
        padding: 18,
        alignItems: 'center',
        marginTop: 10,
        // Sombra para darle profundidad
        shadowColor: '#E178C5',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    buttonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    forgotPasswordText: {
        color: '#007AFF',
        textAlign: 'center',
        marginTop: 25,
        fontSize: 14,
    },
});