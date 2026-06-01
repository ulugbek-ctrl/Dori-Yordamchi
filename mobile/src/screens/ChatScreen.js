import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, KeyboardAvoidingView, Platform, ActivityIndicator } from 'react-native';
import { aiAPI } from '../services/api';

export default function ChatScreen() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Salom! Dori haqida savolingiz bo\'lsa, bemalol so\'rang 💊' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  const send = async () => {
    const msg = input.trim();
    if (!msg || loading) return;
    setInput('');
    setMessages(p => [...p, { role: 'user', content: msg }]);
    setLoading(true);
    try {
      const history = messages.slice(-8).map(m => ({ role: m.role, content: m.content }));
      const { data } = await aiAPI.chat(msg, history);
      setMessages(p => [...p, { role: 'assistant', content: data.reply }]);
    } catch {
      setMessages(p => [...p, { role: 'assistant', content: 'Xato yuz berdi. Qaytadan urinib ko\'ring.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>⚡ Groq AI — Bepul</Text>
      </View>

      <ScrollView ref={scrollRef} style={styles.messages} onContentSizeChange={() => scrollRef.current?.scrollToEnd()}>
        {messages.map((m, i) => (
          <View key={i} style={[styles.bubble, m.role === 'user' ? styles.userBubble : styles.aiBubble]}>
            <Text style={[styles.bubbleText, m.role === 'user' && { color: 'white' }]}>{m.content}</Text>
          </View>
        ))}
        {loading && <ActivityIndicator color="#185FA5" style={{ margin: 12 }} />}
      </ScrollView>

      <View style={styles.inputRow}>
        <TextInput value={input} onChangeText={setInput} placeholder="Savol yozing..." style={styles.input} onSubmitEditing={send} returnKeyType="send" />
        <TouchableOpacity onPress={send} style={styles.sendBtn} disabled={!input.trim() || loading}>
          <Text style={{ color: 'white', fontWeight: '700' }}>➤</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f8' },
  badge: { alignSelf: 'center', backgroundColor: '#EEEDFE', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 4, margin: 10 },
  badgeText: { fontSize: 12, color: '#534AB7', fontWeight: '500' },
  messages: { flex: 1, padding: 12 },
  bubble: { maxWidth: '80%', padding: 12, borderRadius: 16, marginBottom: 8 },
  aiBubble: { backgroundColor: 'white', alignSelf: 'flex-start', borderBottomLeftRadius: 4 },
  userBubble: { backgroundColor: '#185FA5', alignSelf: 'flex-end', borderBottomRightRadius: 4 },
  bubbleText: { fontSize: 14, color: '#1a1a2e', lineHeight: 21 },
  inputRow: { flexDirection: 'row', padding: 12, gap: 8, backgroundColor: 'white', borderTopWidth: 1, borderTopColor: '#e5e7eb' },
  input: { flex: 1, backgroundColor: '#f3f4f6', borderRadius: 24, paddingHorizontal: 16, paddingVertical: 10, fontSize: 14 },
  sendBtn: { backgroundColor: '#185FA5', borderRadius: 24, width: 44, alignItems: 'center', justifyContent: 'center' },
});
