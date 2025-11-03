import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { formatCurrency } from '../utils/formatters';

export default function BalanceCard({ balance = 0 }) {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>Saldo disponível</Text>
      <Text style={styles.value}>{formatCurrency(balance)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding:16, borderRadius:12, backgroundColor:'#eafaf0', alignItems:'center' },
  label: { color:'#2d6a3f' },
  value: { fontSize:22, fontWeight:'700', marginTop:6 }
});
