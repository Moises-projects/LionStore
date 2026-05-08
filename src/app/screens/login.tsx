import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  
  const logoImage = require('../../assets/lion_logo.png');

  const handleLogin = () => {
    if (!email.trim() || !senha.trim()) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Erro de Validação', 'Por favor, insira um e-mail válido.');
      return;
    }
    Alert.alert('Sucesso', 'Login realizado com sucesso!');
  };

  return (
    <LinearGradient
      colors={['#5993A1', '#707C82']}
      style={styles.container}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.content}
      >
        <View style={styles.logoContainer}>
          <Image source={logoImage} style={styles.logoImage} />
        </View>

        <Text style={styles.title}>login</Text>

        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#8C979B"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <TextInput
          style={styles.input}
          placeholder="Senha"
          placeholderTextColor="#8C979B"
          value={senha}
          onChangeText={setSenha}
          secureTextEntry
        />

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Entrar</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push('/screens/cadastro' as any)}>
          <Text style={styles.linkText}>Cadastro</Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 30 },
  logoContainer: { alignItems: 'center', marginBottom: 50 },
  logoImage: { width: 200, height: 150, resizeMode: 'contain' },
  title: { fontSize: 28, color: '#FFFFFF', fontWeight: 'bold', marginBottom: 30 },
  input: { width: '100%', height: 50, backgroundColor: '#A7B4BA', borderRadius: 8, borderWidth: 1.5, borderColor: '#55567B', paddingHorizontal: 15, marginBottom: 15, fontSize: 16, color: '#333' },
  button: { width: '60%', height: 45, backgroundColor: '#75C8D6', borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginTop: 10, marginBottom: 30, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.3, shadowRadius: 3, elevation: 5 },
  buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '600' },
  linkText: { color: '#34338A', fontSize: 14, textDecorationLine: 'underline', fontWeight: '500' },
});