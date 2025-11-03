import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { AuthContext } from '../context/AuthContext';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password] = useState(''); // não usamos senha real no MVP
  const { signInLocal } = useContext(AuthContext);

  function handleLogin() {
    if (!email) return Alert.alert('Preencha o email');
    signInLocal({ email });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Poupa+</Text>
      <Text style={styles.subtitle}>Controle suas finanças com simplicidade</Text>

      <TextInput style={styles.input} placeholder="Email" keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} />
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>

      <Text style={styles.small}>Para o MVP, basta informar um email qualquer.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:24, justifyContent:'center' },
  title: { fontSize:34, fontWeight:'700', marginBottom:6 },
  subtitle: { marginBottom:20, color:'#666' },
  input: { borderWidth:1, borderColor:'#ddd', borderRadius:8, padding:12, marginBottom:12 },
  button: { backgroundColor:'#2ecc71', padding:14, borderRadius:8, alignItems:'center' },
  buttonText: { color:'#fff', fontWeight:'700' },
  small: { marginTop:12, color:'#999', fontSize:12 }
});
