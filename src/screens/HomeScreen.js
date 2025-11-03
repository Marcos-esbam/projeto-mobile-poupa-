import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import BalanceCard from '../components/BalanceCard';
import { getTransactions } from '../services/storage';
import TransactionItem from '../components/TransactionItem';
import { formatCurrency } from '../utils/formatters';

export default function HomeScreen({ navigation }) {
  const [transactions, setTransactions] = useState([]);
  const [balance, setBalance] = useState(0);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      load();
    });
    return unsubscribe;
  }, [navigation]);

  async function load() {
    const list = await getTransactions();
    setTransactions(list);
    const bal = list.reduce((acc, t) => acc + (t.type === 'income' ? t.amount : -t.amount), 0);
    setBalance(bal);
  }

  return (
    <View style={styles.container}>
      <BalanceCard balance={balance} />
      <View style={styles.header}>
        <Text style={styles.title}>Transações Recentes</Text>
        <TouchableOpacity onPress={() => navigation.navigate('CreateTransaction')}>
          <Text style={{ color: '#1e68ad' }}>+ Nova</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={transactions}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => <TransactionItem transaction={item} />}
        ListEmptyComponent={<Text style={{ marginTop: 20 }}>Nenhuma transação cadastrada.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:20 },
  header: { flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginTop:12, marginBottom:6 },
  title: { fontSize:18, fontWeight:'700' }
});
