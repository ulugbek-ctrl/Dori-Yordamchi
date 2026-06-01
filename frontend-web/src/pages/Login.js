import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';

export default function Login() {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', phone: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    setError('');
    setLoading(true);
    try {
      const res = mode === 'login'
        ? await authAPI.login({ phone: form.phone, password: form.password })
        : await authAPI.register(form);
      login(res.data.user, res.data.token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Xato yuz berdi');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #185FA5 0%, #0C447C 100%)', padding: 20 }}>
      <div style={{ width: '100%', maxWidth: 380 }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontSize: 56, marginBottom: 8 }}>💊</div>
          <h1 style={{ color: 'white', fontSize: 28, fontWeight: 800, marginBottom: 4 }}>DoriBot</h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14 }}>O'zbek dori yordamchisi</p>
        </div>

        <div className="card">
          <div style={{ display: 'flex', marginBottom: 20, background: '#f3f4f6', borderRadius: 8, padding: 3 }}>
            {['login', 'register'].map(m => (
              <button key={m} onClick={() => setMode(m)} style={{ flex: 1, padding: '8px', border: 'none', borderRadius: 6, cursor: 'pointer', fontWeight: 500, fontSize: 13, transition: 'all 0.2s', background: mode === m ? 'white' : 'transparent', color: mode === m ? '#185FA5' : '#9ca3af', boxShadow: mode === m ? '0 1px 3px rgba(0,0,0,0.1)' : 'none' }}>
                {m === 'login' ? 'Kirish' : 'Ro\'yxatdan o\'tish'}
              </button>
            ))}
          </div>

          {mode === 'register' && (
            <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="Ismingiz" style={{ marginBottom: 10 }} />
          )}
          <input value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} placeholder="Telefon raqam (+998...)" style={{ marginBottom: 10 }} />
          <input type="password" value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))} placeholder="Parol" style={{ marginBottom: 14 }} onKeyPress={e => e.key === 'Enter' && handleSubmit()} />

          {error && <p style={{ color: '#A32D2D', fontSize: 13, marginBottom: 10, background: '#FCEBEB', padding: '8px 12px', borderRadius: 6 }}>{error}</p>}

          <button onClick={handleSubmit} disabled={loading} className="btn btn-primary" style={{ width: '100%', padding: 12, fontSize: 15 }}>
            {loading ? '⏳ Yuklanmoqda...' : mode === 'login' ? 'Kirish' : 'Ro\'yxatdan o\'tish'}
          </button>
        </div>
      </div>
    </div>
  );
}
