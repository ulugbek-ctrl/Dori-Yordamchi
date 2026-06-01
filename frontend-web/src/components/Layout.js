import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { path: '/', icon: '🏠', label: 'Bosh' },
  { path: '/scan', icon: '📷', label: 'Skan' },
  { path: '/chat', icon: '🤖', label: 'AI' },
  { path: '/reminders', icon: '⏰', label: 'Eslatma' },
];

export default function Layout({ children }) {
  const location = useLocation();
  const { user, logout } = useAuth();

  return (
    <div style={{ maxWidth: 480, margin: '0 auto', minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#f0f4f8' }}>
      <header style={{ background: '#185FA5', color: 'white', padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 22 }}>💊</span>
          <span style={{ fontWeight: 700, fontSize: 18 }}>DoriBot</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 13, opacity: 0.9 }}>{user?.name}</span>
          <button onClick={logout} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', borderRadius: 6, padding: '4px 10px', fontSize: 12, cursor: 'pointer' }}>
            Chiqish
          </button>
        </div>
      </header>

      <main style={{ flex: 1, padding: '16px', paddingBottom: 80, overflowY: 'auto' }}>
        {children}
      </main>

      <nav style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 480, background: 'white', borderTop: '1px solid #e5e7eb', display: 'flex', justifyContent: 'space-around', padding: '8px 0', zIndex: 100 }}>
        {navItems.map(item => (
          <Link key={item.path} to={item.path} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, textDecoration: 'none', padding: '4px 12px' }}>
            <span style={{ fontSize: 22 }}>{item.icon}</span>
            <span style={{ fontSize: 10, color: location.pathname === item.path ? '#185FA5' : '#9ca3af', fontWeight: location.pathname === item.path ? 600 : 400 }}>
              {item.label}
            </span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
