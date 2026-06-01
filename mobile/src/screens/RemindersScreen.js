import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput, StyleSheet, Alert } from 'react-native';

const TIMES = ['07:00', '08:00', '12:00', '13:00', '18:00', '20:00', '22:00'];

export default function RemindersScreen() {
  const [reminders, setReminders] = useState([
    { id: '1', medicineName: 'Amoksitsillin', dose: '500mg', times: ['08:00', '20:00'], active: true },
    { id: '2', medicineName: 'D3 Vitamin', dose: '1000 IU', times: ['13:00'], active: true },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ medicineName: '', dose: '', times: [] });

  const toggleTime = (t) => setForm(p => ({
    ...p, times: p.times.includes(t) ? p.times.filter(x => x !== t) : [...p.times, t]
  }));

  const add = () => {
    if (!form.medicineName || !form.times.length) return Alert.alert('Xato', 'Dori nomi va vaqt tanlang');
    setReminders(p => [...p, { id: Date.now().toString(), ...form, active: true }]);
    setForm({ medicineName: '', dose: '', times: [] });
    setShowForm(false);
  };

  const remove = (id) => Alert.alert('O\'chirish', 'Eslatmani o\'chirmoqchimisiz?', [
    { text: 'Bekor', style: 'cancel' },
    { text: 'O\'chirish', style: 'destructive', onPress: () => setReminders(p => p.filter(r => r.id !== id)) }
  ]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <TouchableOpacity onPress={() => setShowForm(!showForm)} style={styles.addBtn}>
        <Text style={styles.addBtnText}>{showForm ? '✕ Yopish' : '+ Yangi eslatma'}</Text>
      </TouchableOpacity>

      {showForm && (
        <View style={styles.form}>
          <TextInput value={form.medicineName} onChangeText={v => setForm(p => ({ ...p, medicineName: v }))} placeholder="Dori nomi *" style={styles.input} />
          <TextInput value={form.dose} onChangeText={v => setForm(p => ({ ...p, dose: v }))} placeholder="Doza (masalan: 500mg)" style={styles.input} />
          <Text style={styles.label}>Ichish vaqti:</Text>
          <View style={styles.timesWrap}>
            {TIMES.map(t => (
              <TouchableOpacity key={t} onPress={() => toggleTime(t)}
                style={[styles.timeBtn, form.times.includes(t) && styles.timeBtnActive]}>
                <Text style={[styles.timeBtnText, form.times.includes(t) && { color: 'white' }]}>{t}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <TouchableOpacity onPress={add} style={styles.saveBtn}>
            <Text style={styles.saveBtnText}>Saqlash</Text>
          </TouchableOpacity>
        </View>
      )}

      {reminders.map(r => (
        <View key={r.id} style={[styles.card, !r.active && { opacity: 0.5 }]}>
          <View style={styles.cardHeader}>
            <View>
              <Text style={styles.medicineName}>{r.medicineName}</Text>
              {r.dose && <Text style={styles.dose}>{r.dose}</Text>}
            </View>
            <TouchableOpacity onPress={() => remove(r.id)} style={styles.deleteBtn}>
              <Text>🗑</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.timesRow}>
            {r.times.map(t => (
              <View key={t} style={styles.timeTag}>
                <Text style={styles.timeTagText}>🕐 {t}</Text>
              </View>
            ))}
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f8' },
  addBtn: { backgroundColor: '#185FA5', borderRadius: 10, padding: 13, alignItems: 'center', marginBottom: 14 },
  addBtnText: { color: 'white', fontWeight: '700', fontSize: 14 },
  form: { backgroundColor: 'white', borderRadius: 14, padding: 16, marginBottom: 14, borderWidth: 1.5, borderColor: '#185FA5' },
  input: { borderWidth: 1.5, borderColor: '#e5e7eb', borderRadius: 8, padding: 11, fontSize: 14, marginBottom: 10 },
  label: { fontSize: 12, fontWeight: '700', color: '#374151', marginBottom: 8 },
  timesWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 14 },
  timeBtn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1.5, borderColor: '#d1d5db' },
  timeBtnActive: { backgroundColor: '#185FA5', borderColor: '#185FA5' },
  timeBtnText: { fontSize: 12, fontWeight: '500', color: '#374151' },
  saveBtn: { backgroundColor: '#185FA5', borderRadius: 8, padding: 12, alignItems: 'center' },
  saveBtnText: { color: 'white', fontWeight: '700' },
  card: { backgroundColor: 'white', borderRadius: 12, padding: 14, marginBottom: 10 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 },
  medicineName: { fontSize: 15, fontWeight: '700', color: '#1a1a2e' },
  dose: { fontSize: 12, color: '#6b7280', marginTop: 2 },
  deleteBtn: { backgroundColor: '#FCEBEB', borderRadius: 6, padding: 6 },
  timesRow: { flexDirection: 'row', gap: 6, flexWrap: 'wrap' },
  timeTag: { backgroundColor: '#E6F1FB', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4 },
  timeTagText: { fontSize: 12, color: '#185FA5', fontWeight: '500' },
});
