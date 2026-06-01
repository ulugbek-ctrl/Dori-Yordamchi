import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authAPI } from '../services/api';

export default function LoginScreen({ onLogin }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', phone: '', password: '' });
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);
    try {
      const res = mode === 'login'
        ? await authAPI.login({ phone: form.phone, password: form.password })
        : await authAPI.register(form);
      await AsyncStorage.setItem('doribot_user', JSON.stringify(res.data.user));
      await AsyncStorage.setItem('doribot_token', res.data.token);
      onLogin(res.data.user);
    } catch (err) {
      Alert.alert('Xato', err.response?.data?.error || 'Xato yuz berdi');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.inner}>
        <Text style={styles.logo}>💊</Text>
        <Text style={styles.title}>DoriBot</Text>
        <Text style={styles.subtitle}>O'zbek dori yordamchisi</Text>

        <View style={styles.card}>
          <View style={styles.tabs}>
            {['login', 'register'].map(m => (
              <TouchableOpacity key={m} onPress={() => setMode(m)} style={[styles.tab, mode === m && styles.tabActive]}>
                <Text style={[styles.tabText, mode === m && { color: '#185FA5' }]}>
                  {m === 'login' ? 'Kirish' : 'Ro\'yxatdan'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {mode === 'register' && (
            <TextInput value={form.name} onChangeText={v => setForm(p => ({ ...p, name: v }))} placeholder="Ismingiz" style={styles.input} />
          )}
          <TextInput value={form.phone} onChangeText={v => setForm(p => ({ ...p, phone: v }))} placeholder="Telefon (+998...)" style={styles.input} keyboardType="phone-pad" />
          <TextInput value={form.password} onChangeText={v => setForm(p => ({ ...p, password: v }))} placeholder="Parol" style={styles.input} secureTextEntry />

          <TouchableOpacity onPress={submit} disabled={loading} style={[styles.btn, loading && { opacity: 0.7 }]}>
            <Text style={styles.btnText}>{loading ? 'Yuklanmoqda...' : mode === 'login' ? 'Kirish' : 'Ro\'yxatdan o\'tish'}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#185FA5' },
  inner: { flex: 1, justifyContent: 'center', padding: 24 },
  logo: { fontSize: 64, textAlign: 'center', marginBottom: 8 },
  title: { fontSize: 32, fontWeight: '800', color: 'white', textAlign: 'center', marginBottom: 6 },
  subtitle: { fontSize: 15, color: 'rgba(255,255,255,0.85)', textAlign: 'center', marginBottom: 32 },
  card: { backgroundColor: 'white', borderRadius: 20, padding: 20 },
  tabs: { flexDirection: 'row', backgroundColor: '#f3f4f6', borderRadius: 8, padding: 3, marginBottom: 18 },
  tab: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 6 },
  tabActive: { backgroundColor: 'white' },
  tabText: { fontSize: 13, fontWeight: '600', color: '#9ca3af' },
  input: { borderWidth: 1.5, borderColor: '#e5e7eb', borderRadius: 10, padding: 12, fontSize: 14, marginBottom: 12 },
  btn: { backgroundColor: '#185FA5', borderRadius: 10, padding: 14, alignItems: 'center' },
  btnText: { color: 'white', fontWeight: '700', fontSize: 15 },
});
