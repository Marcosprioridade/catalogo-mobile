import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = async () => {
    if (username.trim() === '' || password.trim() === '') {
      setError('Preencha todos os campos!');
      return;
    }

    if (username === 'admin' && password === '123') {
      await AsyncStorage.setItem('user', JSON.stringify({ username }));
      router.push('/produtos');
    } else {
      setError('Usuário ou senha inválidos!');
    }
  };

  return (
    <View style={styles.container}>
      {/* Mensagem de boas-vindas */}
      <Text style={styles.welcome}>Bem-vindo de volta!</Text>
      <Text style={styles.subtitle}>Insira seus dados para entrar na sua conta.</Text>

      {/* Campos de login */}
      <TextInput
        style={[styles.input, error && !username ? styles.inputError : null]}
        placeholder="Usuário"
        value={username}
        onChangeText={setUsername}
      />
      <TextInput
        style={[styles.input, error && !password ? styles.inputError : null]}
        placeholder="Senha"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {/* Mensagem de erro */}
      {error ? <Text style={styles.error}>{error}</Text> : null}

      {/* Botão de login */}
      <Button title="Entrar" onPress={handleLogin} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    padding: 20, 
    backgroundColor: '#eeeafc' // fundo suave azul claro
  },
  welcome: { 
    fontSize: 26, 
    fontWeight: 'bold', 
    color: '#1e6091', 
    textAlign: 'center', 
    marginBottom: 10 
  },
  subtitle: { 
    fontSize: 16, 
    color: '#555', 
    textAlign: 'center', 
    marginBottom: 20 
  },
  input: { 
    borderWidth: 1, 
    borderColor: '#ccc', 
    padding: 10, 
    marginBottom: 10, 
    borderRadius: 8, 
    backgroundColor: '#fff' 
  },
  inputError: { borderColor: 'red' },
  error: { color: 'red', marginBottom: 10, textAlign: 'center' },
});