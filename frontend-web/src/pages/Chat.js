import React, { useState, useRef, useEffect } from 'react';
import { aiAPI } from '../services/api';

const suggestions = [
  'Paracetamol kuniga necha marta?',
  'Antibiotikni qachon ichish kerak?',
  'Ibuprofen va Paracetamol farqi?',
  'D3 vitamin foydasi nima?',
];

export default function Chat() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Salom! Men DoriBot AI yordamchisiman 💊\nDori haqida savolingiz bo\'lsa, bemalol so\'rang!' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text) => {
    const msg = text || input.trim();
    if (!msg || loading) return;
    setInput('');

    const userMsg = { role: 'user', content: msg };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    try {
      const history = messages.slice(-8).map(m => ({ role: m.role, content: m.content }));
      const { data } = await aiAPI.chat(msg, history);
      setMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Kechirasiz, xato yuz berdi. Qaytadan urinib ko\'ring.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 160px)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <span style={{ background: '#EEEDFE', color: '#534AB7', fontSize: 11, padding: '3px 10px', borderRadius: 20, fontWeight: 500 }}>
           
        </span>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 10, paddingBottom: 10 }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
            {msg.role === 'assistant' && (
              <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#185FA5', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, marginRight: 6, flexShrink: 0, alignSelf: 'flex-end' }}>
                💊
              </div>
            )}
            <div style={{
              maxWidth: '78%',
              background: msg.role === 'user' ? '#185FA5' : 'white',
              color: msg.role === 'user' ? 'white' : '#1a1a2e',
              borderRadius: msg.role === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
              padding: '10px 14px',
              fontSize: 13,
              lineHeight: 1.6,
              boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
              whiteSpace: 'pre-wrap'
            }}>
              {msg.content}
            </div>
          </div>
        ))}

        {loading && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#185FA5', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>💊</div>
            <div style={{ background: 'white', borderRadius: '16px 16px 16px 4px', padding: '10px 16px', fontSize: 18 }}>
              <span style={{ animation: 'pulse 1s infinite' }}>...</span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {messages.length === 1 && (
        <div style={{ marginBottom: 10 }}>
          <p style={{ fontSize: 12, color: '#9ca3af', marginBottom: 8 }}>Mashhur savollar:</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {suggestions.map((s, i) => (
              <button key={i} onClick={() => sendMessage(s)} className="btn btn-outline" style={{ fontSize: 12, padding: '6px 12px', borderRadius: 20 }}>
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      <div style={{ display: 'flex', gap: 8, background: 'white', borderRadius: 12, padding: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyPress={e => e.key === 'Enter' && sendMessage()}
          placeholder="Dori haqida savol yozing..."
          style={{ border: 'none', outline: 'none', flex: 1, fontSize: 14, padding: '4px 4px' }}
          disabled={loading}
        />
        <button onClick={() => sendMessage()} disabled={loading || !input.trim()} className="btn btn-primary" style={{ borderRadius: 8, padding: '8px 14px', minWidth: 44 }}>
          ➤
        </button>
      </div>
    </div>
  );
}
