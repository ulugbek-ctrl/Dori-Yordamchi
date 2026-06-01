import React, { useState } from 'react';

const TIMES = ['07:00', '08:00', '09:00', '12:00', '13:00', '14:00', '18:00', '20:00', '21:00', '22:00'];

export default function Reminders() {
  const [reminders, setReminders] = useState([
    { id: '1', medicineName: 'Amoksitsillin', dose: '500mg', times: ['08:00', '20:00'], active: true },
    { id: '2', medicineName: 'D3 Vitamin', dose: '1000 IU', times: ['13:00'], active: true },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ medicineName: '', dose: '', times: [] });

  const toggleTime = (t) => {
    setForm(prev => ({
      ...prev,
      times: prev.times.includes(t) ? prev.times.filter(x => x !== t) : [...prev.times, t]
    }));
  };

  const addReminder = () => {
    if (!form.medicineName || form.times.length === 0) return alert('Dori nomi va vaqtni tanlang');
    const newR = { id: Date.now().toString(), ...form, active: true };
    setReminders(prev => [...prev, newR]);
    setForm({ medicineName: '', dose: '', times: [] });
    setShowForm(false);
  };

  const deleteReminder = (id) => {
    setReminders(prev => prev.filter(r => r.id !== id));
  };

  const toggleActive = (id) => {
    setReminders(prev => prev.map(r => r.id === id ? { ...r, active: !r.active } : r));
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h2 style={{ fontSize: 18, fontWeight: 700 }}>Eslatmalar</h2>
        <button onClick={() => setShowForm(!showForm)} className="btn btn-primary" style={{ padding: '8px 14px', fontSize: 13 }}>
          {showForm ? '✕ Yopish' : '+ Qo\'shish'}
        </button>
      </div>

      {showForm && (
        <div className="card" style={{ marginBottom: 16, border: '1.5px solid #185FA5' }}>
          <p style={{ fontWeight: 600, marginBottom: 12 }}>Yangi eslatma</p>
          <input value={form.medicineName} onChange={e => setForm(p => ({ ...p, medicineName: e.target.value }))} placeholder="Dori nomi *" style={{ marginBottom: 10 }} />
          <input value={form.dose} onChange={e => setForm(p => ({ ...p, dose: e.target.value }))} placeholder="Doza (masalan: 500mg)" style={{ marginBottom: 12 }} />

          <p style={{ fontSize: 12, fontWeight: 600, marginBottom: 8, color: '#374151' }}>Ichish vaqti:</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
            {TIMES.map(t => (
              <button key={t} onClick={() => toggleTime(t)}
                style={{ padding: '5px 12px', borderRadius: 20, border: '1.5px solid', fontSize: 12, cursor: 'pointer', fontWeight: 500,
                  background: form.times.includes(t) ? '#185FA5' : 'white',
                  borderColor: form.times.includes(t) ? '#185FA5' : '#d1d5db',
                  color: form.times.includes(t) ? 'white' : '#374151'
                }}>
                {t}
              </button>
            ))}
          </div>

          <button onClick={addReminder} className="btn btn-primary" style={{ width: '100%' }}>
            Saqlash
          </button>
        </div>
      )}

      {reminders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px 20px', color: '#9ca3af' }}>
          <p style={{ fontSize: 40, marginBottom: 10 }}>⏰</p>
          <p>Hali eslatma yo'q</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {reminders.map(r => (
            <div key={r.id} className="card" style={{ opacity: r.active ? 1 : 0.5 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                <div>
                  <p style={{ fontWeight: 600, fontSize: 15 }}>{r.medicineName}</p>
                  {r.dose && <p style={{ fontSize: 12, color: '#6b7280' }}>{r.dose}</p>}
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button onClick={() => toggleActive(r.id)} style={{ background: r.active ? '#EAF3DE' : '#f3f4f6', color: r.active ? '#3B6D11' : '#9ca3af', border: 'none', borderRadius: 6, padding: '4px 8px', fontSize: 11, cursor: 'pointer', fontWeight: 500 }}>
                    {r.active ? '✓ Faol' : 'Nofaol'}
                  </button>
                  <button onClick={() => deleteReminder(r.id)} style={{ background: '#FCEBEB', color: '#A32D2D', border: 'none', borderRadius: 6, padding: '4px 8px', fontSize: 11, cursor: 'pointer' }}>
                    🗑
                  </button>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {r.times.map(t => (
                  <span key={t} style={{ background: '#E6F1FB', color: '#185FA5', padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 500 }}>
                    🕐 {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
