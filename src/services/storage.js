import AsyncStorage from '@react-native-async-storage/async-storage';

const TX_KEY = '@poupa:transactions';

export async function getTransactions() {
  const raw = await AsyncStorage.getItem(TX_KEY);
  return raw ? JSON.parse(raw) : [];
}

export async function saveTransaction(tx) {
  const list = await getTransactions();
  const newList = [tx, ...list];
  await AsyncStorage.setItem(TX_KEY, JSON.stringify(newList));
  return newList;
}

export async function deleteTransaction(id) {
  const list = await getTransactions();
  const newList = list.filter(t => t.id !== id);
  await AsyncStorage.setItem(TX_KEY, JSON.stringify(newList));
  return newList;
}
