import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { formatCurrency, formatDateISO } from '../utils/formatters';

export default function TransactionItem({ transaction }) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>{transaction.title}</Text>
        <Text style={styles.date}>{formatDateISO(transaction.date)}</Text>
      </View>
      <Text style={[styles.amount, { color: transaction.type === 'income' ? '#2ecc71' : '#ef4848' }]}>
        {transaction.type === 'income' ? '' : '-'}{formatCurrency(transaction.amount)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection:'row', justifyContent:'space-between', padding:12, borderBottomWidth:1, borderColor:'#f0f0f0' },
  title: { fontWeight:'600' },
  date: { color:'#999', fontSize:12 },
  amount: { fontWeight:'700', fontSize:16 }
});
