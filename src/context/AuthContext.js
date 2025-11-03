import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const KEY = '@poupa:user';

  useEffect(() => {
    async function load() {
      const raw = await AsyncStorage.getItem(KEY);
      if (raw) setUser(JSON.parse(raw));
    }
    load();
  }, []);

  async function signInLocal({ email }) {
    const u = { email, name: email.split('@')[0] };
    setUser(u);
    await AsyncStorage.setItem(KEY, JSON.stringify(u));
  }

  async function signOut() {
    setUser(null);
    await AsyncStorage.removeItem(KEY);
  }

  return (
    <AuthContext.Provider value={{ user, signInLocal, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
