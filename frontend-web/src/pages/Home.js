import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const quickActions = [
  { to: '/scan', icon: '📷', title: 'Dori skan qilish', desc: 'Kamera bilan aniqlash', color: '#E6F1FB', iconBg: '#185FA5' },
  { to: '/chat', icon: '🤖', title: 'AI ga so\'rash', desc: 'Dori haqida savol', color: '#EEEDFE', iconBg: '#534AB7' },
  { to: '/reminders', icon: '⏰', title: 'Eslatmalar', desc: 'Dori ichish vaqti', color: '#FAEEDA', iconBg: '#BA7517' },
  { to: '/reminders', icon: '👨‍👩‍👧', title: 'Oila profillari', desc: 'Yaqinlaringiz uchun', color: '#EAF3DE', iconBg: '#3B6D11' },
];

const tips = [
  { icon: '💧', text: 'Ko\'p suv iching — dorini yaxshi hazm qilishga yordam beradi' },
  { icon: '🕐', text: 'Dori ichish vaqtini o\'tkazib yubormang — eslatma qo\'ying' },
  { icon: '🩺', text: 'Har qanday holda ham shifokor maslahati muhim' },
];

export default function Home() {
  const { user } = useAuth();

  return (
    <div>
      <div className="card" style={{ background: 'linear-gradient(135deg, #185FA5, #0C447C)', color: 'white', marginBottom: 16 }}>
        <p style={{ fontSize: 13, opacity: 0.85, marginBottom: 4 }}>Xush kelibsiz,</p>
        <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>{user?.name || 'Foydalanuvchi'} 👋</h2>
        <p style={{ fontSize: 13, opacity: 0.85 }}>DoriBot sizga dori haqida yordam beradi</p>
      </div>

      <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 12, color: '#374151' }}>Tez amallar</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 20 }}>
        {quickActions.map((action, i) => (
          <Link key={i} to={action.to} style={{ textDecoration: 'none' }}>
            <div className="card" style={{ background: action.color, boxShadow: 'none', border: 'none', cursor: 'pointer', transition: 'transform 0.15s' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: action.iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, marginBottom: 8 }}>
                {action.icon}
              </div>
              <p style={{ fontWeight: 600, fontSize: 13, marginBottom: 2, color: '#1a1a2e' }}>{action.title}</p>
              <p style={{ fontSize: 11, color: '#6b7280' }}>{action.desc}</p>
            </div>
          </Link>
        ))}
      </div>

      <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 12, color: '#374151' }}>Foydali maslahatlar</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {tips.map((tip, i) => (
          <div key={i} className="card" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px' }}>
            <span style={{ fontSize: 24 }}>{tip.icon}</span>
            <p style={{ fontSize: 13, color: '#4b5563', lineHeight: 1.5 }}>{tip.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
