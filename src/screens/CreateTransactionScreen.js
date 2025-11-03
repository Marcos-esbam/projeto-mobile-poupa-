import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { saveTransaction } from '../services/storage';
import { v4 as uuidv4 } from 'uuid';

export default function CreateTransactionScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');

  async function handleSave() {
    if (!title || !amount) return Alert.alert('Preencha título e valor');
    const tx = {
      id: uuidv4(),
      title,
      amount: Number(amount),
      type: type === 'income' ? 'income' : 'expense',
      date: new Date().toISOString()
    };
    await saveTransaction(tx);
    navigation.goBack();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Título</Text>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="Ex: Supermercado" />

      <Text style={styles.label}>Valor</Text>
      <TextInput style={styles.input} value={amount} onChangeText={setAmount} placeholder="0.00" keyboardType="numeric" />

      <View style={{ flexDirection:'row', marginTop:8 }}>
        <TouchableOpacity onPress={() => setType('expense')} style={[styles.typeBtn, type==='expense' && styles.typeActive]}>
          <Text>Despesa</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setType('income')} style={[styles.typeBtn, type==='income' && styles.typeActive]}>
          <Text>Receita</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={handleSave} style={styles.saveBtn}>
        <Text style={{ color:'#fff' }}>Salvar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, padding:20 },
  label:{ marginTop:12, fontWeight:'600' },
  input:{ borderWidth:1, borderColor:'#ddd', borderRadius:8, padding:10, marginTop:6 },
  typeBtn:{ padding:10, borderWidth:1, borderColor:'#ddd', borderRadius:8, marginRight:8 },
  typeActive:{ borderColor:'#1e68ad', backgroundColor:'#e8f2ff' },
  saveBtn:{ marginTop:20, backgroundColor:'#2ecc71', padding:14, alignItems:'center', borderRadius:8 }
});
