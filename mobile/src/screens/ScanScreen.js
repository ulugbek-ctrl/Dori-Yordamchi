import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, ActivityIndicator } from 'react-native';
import { scanAPI, aiAPI } from '../services/api';

export default function ScanScreen() {
  const [textInput, setTextInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const search = async () => {
    if (!textInput.trim()) return;
    setLoading(true);
    try {
      const { data } = await scanAPI.scanText(textInput);
      const aiRes = await aiAPI.analyzeMedicine(data.detectedName);
      setResult({ name: data.detectedName, info: aiRes.data.info });
    } catch {
      alert('Xato yuz berdi');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.title}>Dori nomini kiriting</Text>

      <View style={styles.inputRow}>
        <TextInput value={textInput} onChangeText={setTextInput} placeholder="Masalan: Paracetamol" style={styles.input} onSubmitEditing={search} />
        <TouchableOpacity onPress={search} style={styles.btn} disabled={!textInput.trim() || loading}>
          <Text style={{ color: 'white', fontWeight: '700' }}>🔍</Text>
        </TouchableOpacity>
      </View>

      {loading && <ActivityIndicator color="#185FA5" style={{ marginTop: 30 }} size="large" />}

      {result && !loading && (
        <View style={styles.resultCard}>
          <Text style={styles.medicineName}>{result.name}</Text>
          {result.info?.nima && (
            <View style={styles.section}>
              <Text style={styles.sectionLabel}>📌 Nima uchun:</Text>
              <Text style={styles.sectionText}>{result.info.nima}</Text>
            </View>
          )}
          {result.info?.doza && (
            <View style={styles.section}>
              <Text style={styles.sectionLabel}>💊 Doza:</Text>
              <Text style={styles.sectionText}>{result.info.doza}</Text>
            </View>
          )}
          {result.info?.yon_tasir && (
            <View style={styles.section}>
              <Text style={styles.sectionLabel}>⚠️ Yon ta'sir:</Text>
              <Text style={styles.sectionText}>{result.info.yon_tasir}</Text>
            </View>
          )}
          {result.info?.ehtiyot && (
            <View style={[styles.section, { backgroundColor: '#FAEEDA', borderRadius: 8, padding: 10 }]}>
              <Text style={[styles.sectionLabel, { color: '#854F0B' }]}>🔔 Ehtiyot:</Text>
              <Text style={[styles.sectionText, { color: '#854F0B' }]}>{result.info.ehtiyot}</Text>
            </View>
          )}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f8' },
  title: { fontSize: 16, fontWeight: '700', color: '#374151', marginBottom: 14 },
  inputRow: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  input: { flex: 1, backgroundColor: 'white', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, fontSize: 14, borderWidth: 1.5, borderColor: '#e5e7eb' },
  btn: { backgroundColor: '#185FA5', borderRadius: 10, width: 50, alignItems: 'center', justifyContent: 'center' },
  resultCard: { backgroundColor: 'white', borderRadius: 14, padding: 16 },
  medicineName: { fontSize: 20, fontWeight: '800', color: '#185FA5', marginBottom: 14 },
  section: { marginBottom: 12 },
  sectionLabel: { fontSize: 12, fontWeight: '700', color: '#374151', marginBottom: 4 },
  sectionText: { fontSize: 13, color: '#4b5563', lineHeight: 20 },
});
