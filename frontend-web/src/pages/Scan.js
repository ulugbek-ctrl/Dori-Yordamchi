import React, { useState } from 'react';
import { scanAPI, aiAPI } from '../services/api';

export default function Scan() {
  const [step, setStep] = useState('input');
  const [textInput, setTextInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [aiInfo, setAiInfo] = useState(null);

  const handleTextScan = async () => {
    if (!textInput.trim()) return;
    setLoading(true);
    try {
      const { data } = await scanAPI.scanText(textInput);
      setResult(data);
      const aiRes = await aiAPI.analyzeMedicine(data.detectedName);
      setAiInfo(aiRes.data.info);
      setStep('result');
    } catch {
      alert('Xato yuz berdi. Qaytadan urinib ko\'ring.');
    } finally {
      setLoading(false);
    }
  };

  const handleImageScan = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      const { data } = await scanAPI.scanImage(formData);
      setResult(data);
      const aiRes = await aiAPI.analyzeMedicine(data.detectedName);
      setAiInfo(aiRes.data.info);
      setStep('result');
    } catch {
      alert('Rasmni o\'qishda xato. Dori nomini qo\'lda kiriting.');
    } finally {
      setLoading(false);
    }
  };

  if (step === 'result' && result) {
    return (
      <div>
        <button onClick={() => { setStep('input'); setResult(null); setAiInfo(null); setTextInput(''); }} style={{ background: 'none', border: 'none', color: '#185FA5', fontSize: 14, cursor: 'pointer', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 4 }}>
          ← Orqaga
        </button>

        <div className="card" style={{ marginBottom: 12 }}>
          <p style={{ fontSize: 11, color: '#9ca3af', marginBottom: 4 }}>Aniqlangan dori:</p>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: '#185FA5', marginBottom: 8 }}>{result.detectedName}</h2>

          {aiInfo && (
            <div>
              {aiInfo.nima && (
                <div style={{ marginBottom: 10 }}>
                  <p style={{ fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 4 }}>📌 Nima uchun:</p>
                  <p style={{ fontSize: 13, color: '#4b5563', lineHeight: 1.5 }}>{aiInfo.nima}</p>
                </div>
              )}
              {aiInfo.doza && (
                <div style={{ marginBottom: 10 }}>
                  <p style={{ fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 4 }}>💊 Doza:</p>
                  <p style={{ fontSize: 13, color: '#4b5563', lineHeight: 1.5 }}>{aiInfo.doza}</p>
                </div>
              )}
              {aiInfo.yon_tasir && (
                <div style={{ marginBottom: 10 }}>
                  <p style={{ fontSize: 12, fontWeight: 600, color: '#374151', marginBottom: 4 }}>⚠️ Yon ta'sirlari:</p>
                  <p style={{ fontSize: 13, color: '#4b5563', lineHeight: 1.5 }}>{aiInfo.yon_tasir}</p>
                </div>
              )}
              {aiInfo.ehtiyot && (
                <div style={{ background: '#FAEEDA', borderRadius: 8, padding: 10 }}>
                  <p style={{ fontSize: 12, fontWeight: 600, color: '#854F0B', marginBottom: 4 }}>🔔 Ehtiyot:</p>
                  <p style={{ fontSize: 13, color: '#854F0B', lineHeight: 1.5 }}>{aiInfo.ehtiyot}</p>
                </div>
              )}
            </div>
          )}
        </div>

        <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => window.location.href = '/reminders'}>
          + Eslatma qo'shish
        </button>
      </div>
    );
  }

  return (
    <div>
      <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>Dori skaneri</h2>
      <p style={{ fontSize: 13, color: '#6b7280', marginBottom: 20 }}>Dori nomini yozing yoki rasmini yuklang</p>

      <label style={{ display: 'block', cursor: loading ? 'not-allowed' : 'pointer' }}>
        <div className="card" style={{ textAlign: 'center', padding: '28px 20px', border: '2px dashed #d1d5db', background: '#f9fafb', marginBottom: 16 }}>
          <div style={{ fontSize: 40, marginBottom: 10 }}>📷</div>
          <p style={{ fontWeight: 600, marginBottom: 4 }}>Rasm yuklash</p>
          <p style={{ fontSize: 12, color: '#9ca3af' }}>Dori qutisini rasmga oling</p>
        </div>
        <input type="file" accept="image/*" capture="environment" onChange={handleImageScan} style={{ display: 'none' }} disabled={loading} />
      </label>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
        <div style={{ flex: 1, height: 1, background: '#e5e7eb' }} />
        <span style={{ fontSize: 12, color: '#9ca3af' }}>yoki</span>
        <div style={{ flex: 1, height: 1, background: '#e5e7eb' }} />
      </div>

      <div style={{ marginBottom: 12 }}>
        <input
          value={textInput}
          onChange={e => setTextInput(e.target.value)}
          placeholder="Dori nomini yozing (masalan: Paracetamol)"
          onKeyPress={e => e.key === 'Enter' && handleTextScan()}
        />
      </div>

      <button onClick={handleTextScan} disabled={loading || !textInput.trim()} className="btn btn-primary" style={{ width: '100%' }}>
        {loading ? '⏳ Tahlil qilinmoqda...' : '🔍 Qidirish'}
      </button>
    </div>
  );
}
