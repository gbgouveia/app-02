
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, ImageBackground, Image, TouchableOpacity } from 'react-native';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false); // <-- hook fixo fora de qualquer condição

  const handleLogin = () => {
    if (email === 'aluno' && senha === '1234') {
      navigation.replace('NewsList');
    } else {
      Alert.alert('Erro', 'Usuário ou senha incorretos');
    }
  };

  return (
    <ImageBackground
      source={require('./img/fundo.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <View style={styles.container1}>
          <Image
            source={require('./img/logo.png')}
            style={styles.logo}
          />

          <Text style={styles.titulo}>Digite os seus dados de acesso</Text>

          <TextInput
            style={styles.input}
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
          />

          <TextInput
            style={styles.input}
            placeholder="Senha"
            secureTextEntry={!mostrarSenha}
            value={senha}
            onChangeText={setSenha}
          />

          {/* Caixa de Mostrar Senha */}
          <View style={styles.checkboxContainer}>
            <TouchableOpacity
              style={[styles.checkbox, mostrarSenha && styles.checkboxMarcado]}
              onPress={() => setMostrarSenha(!mostrarSenha)}
            />
            <Text style={styles.checkboxLabel}>Mostrar senha</Text>
          </View>

          <View style={styles.botaoContainer}>
            <Button title="Entrar" onPress={handleLogin} color="#b38900ff" />
          </View>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container1: {
    width: '85%',
    backgroundColor: 'rgba(121, 65, 0, 0.9)',
    borderRadius: 15,
    padding: 40,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  titulo: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#fff',
    width: '85%',
  },
  input: {
    width: '110%',
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 5,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  botaoContainer: {
    width: '110%',
    backgroundColor: '#b38900ff',
    borderRadius: 5,
    overflow: 'hidden',
  },
  logo: {
    width: 150,
    height: 150,
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginBottom: 30,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    alignSelf: 'flex-start',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: '#fff',
    marginRight: 8,
    borderRadius: 3,
  },
  checkboxMarcado: {
    backgroundColor: '#ffffffff',
  },
  checkboxLabel: {
    color: '#fff',
    fontSize: 14,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)', // <- Película escura (0.5 = 50% transparente)
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
  },

});
