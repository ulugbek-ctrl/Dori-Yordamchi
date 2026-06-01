import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';

const actions = [
  { screen: 'Scan', icon: '📷', title: 'Dori skan', desc: 'Aniqlash', bg: '#E6F1FB' },
  { screen: 'Chat', icon: '🤖', title: 'AI Maslahat', desc: 'Savol ber', bg: '#EEEDFE' },
  { screen: 'Reminders', icon: '⏰', title: 'Eslatmalar', desc: 'Vaqt', bg: '#FAEEDA' },
  { screen: 'Reminders', icon: '👨‍👩‍👧', title: 'Oila', desc: 'Profil', bg: '#EAF3DE' },
];

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Salom! 👋</Text>
        <Text style={styles.heroSub}>DoriBot sizga yordam beradi</Text>
      </View>

      <Text style={styles.sectionTitle}>Tez amallar</Text>
      <View style={styles.grid}>
        {actions.map((a, i) => (
          <TouchableOpacity key={i} style={[styles.actionCard, { backgroundColor: a.bg }]}
            onPress={() => navigation.navigate(a.screen)}>
            <Text style={styles.actionIcon}>{a.icon}</Text>
            <Text style={styles.actionTitle}>{a.title}</Text>
            <Text style={styles.actionDesc}>{a.desc}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Maslahatlar</Text>
      {['💧 Ko\'p suv iching', '🕐 Vaqtida iching', '🩺 Shifokor maslahati muhim'].map((t, i) => (
        <View key={i} style={styles.tipCard}>
          <Text style={styles.tipText}>{t}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f8' },
  hero: { backgroundColor: '#185FA5', borderRadius: 16, padding: 20, marginBottom: 20 },
  heroTitle: { fontSize: 22, fontWeight: '800', color: 'white', marginBottom: 4 },
  heroSub: { fontSize: 14, color: 'rgba(255,255,255,0.85)' },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: '#374151', marginBottom: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 },
  actionCard: { width: '47%', borderRadius: 12, padding: 14 },
  actionIcon: { fontSize: 28, marginBottom: 8 },
  actionTitle: { fontSize: 13, fontWeight: '700', color: '#1a1a2e', marginBottom: 2 },
  actionDesc: { fontSize: 11, color: '#6b7280' },
  tipCard: { backgroundColor: 'white', borderRadius: 10, padding: 14, marginBottom: 8 },
  tipText: { fontSize: 13, color: '#4b5563', lineHeight: 20 },
});
