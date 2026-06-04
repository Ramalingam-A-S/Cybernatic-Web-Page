import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Bot, Zap } from 'lucide-react';

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'ai', text: 'Hello, Subject. I am your Neural AI Core. How can I assist with your augmentation protocol today?' },
  ]);
  const [input, setInput] = useState('');

  const responses = [
    'Processing your neural query... Augmentation data loaded.',
    'Cybernetic integration at 99.8%. Your upgrade path is optimal.',
    'Recommendation: Neural Processor Mk.IV for maximum cognitive enhancement.',
    'Scanning biometrics... Compatibility confirmed. You are an ideal candidate.',
    'All systems nominal. Your enhancement procedure can begin immediately.',
    'Accessing augmentation database... 150 upgrades available for your profile.',
  ];

  const send = () => {
    if (!input.trim()) return;
    const userMsg = { from: 'user', text: input };
    const aiMsg = { from: 'ai', text: responses[Math.floor(Math.random() * responses.length)] };
    setMessages(prev => [...prev, userMsg, aiMsg]);
    setInput('');
  };

  return (
    <>
      {/* Floating button */}
      <motion.div
        id="ai-assistant-toggle"
        onClick={() => setOpen(o => !o)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        style={{
          position: 'fixed', bottom: 32, right: 32,
          width: 56, height: 56,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #00E5FF22, #8A2BE222)',
          border: '1px solid rgba(0,229,255,0.4)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', zIndex: 10000,
          boxShadow: '0 0 20px rgba(0,229,255,0.4)',
        }}
      >
        {open ? <X size={20} color="#00E5FF" /> : <Bot size={20} color="#00E5FF" />}

        {/* Pulse ring */}
        <div style={{
          position: 'absolute',
          width: '100%', height: '100%',
          borderRadius: '50%',
          border: '1px solid rgba(0,229,255,0.3)',
          animation: 'pulse-ring 2s ease-out infinite',
        }} />
      </motion.div>

      {/* Widget */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="ai-assistant-panel"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'fixed', bottom: 100, right: 32,
              width: 320,
              background: 'rgba(5, 8, 22, 0.95)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(0,229,255,0.2)',
              borderRadius: 16,
              overflow: 'hidden',
              zIndex: 9999,
              boxShadow: '0 0 40px rgba(0,229,255,0.2), 0 20px 60px rgba(0,0,0,0.5)',
            }}
          >
            {/* Header */}
            <div style={{
              padding: '16px 20px',
              background: 'linear-gradient(135deg, rgba(0,229,255,0.08), rgba(138,43,226,0.08))',
              borderBottom: '1px solid rgba(0,229,255,0.1)',
              display: 'flex', alignItems: 'center', gap: 12,
            }}>
              <div style={{ position: 'relative' }}>
                <div style={{
                  width: 36, height: 36, borderRadius: '50%',
                  background: 'linear-gradient(135deg, #00E5FF22, #8A2BE222)',
                  border: '1px solid rgba(0,229,255,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Zap size={16} color="#00E5FF" />
                </div>
                <div style={{
                  position: 'absolute', bottom: 1, right: 1,
                  width: 8, height: 8, borderRadius: '50%',
                  background: '#00FF9D',
                  boxShadow: '0 0 8px #00FF9D',
                }} />
              </div>
              <div>
                <div style={{
                  fontFamily: 'Orbitron, monospace', fontSize: 12,
                  color: '#FFFFFF', fontWeight: 700,
                }}>AI CORE</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{
                    width: 5, height: 5, borderRadius: '50%',
                    background: '#00FF9D', boxShadow: '0 0 6px #00FF9D',
                  }} />
                  <span style={{
                    fontFamily: 'Share Tech Mono, monospace',
                    fontSize: 10, color: '#00FF9D',
                  }}>ONLINE · Connected</span>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div style={{
              padding: '16px 16px 0',
              height: 200,
              overflowY: 'auto',
              display: 'flex', flexDirection: 'column', gap: 10,
            }}>
              {messages.map((m, i) => (
                <div key={i} style={{
                  display: 'flex',
                  justifyContent: m.from === 'user' ? 'flex-end' : 'flex-start',
                }}>
                  <div style={{
                    maxWidth: '85%',
                    padding: '8px 12px',
                    borderRadius: m.from === 'user' ? '12px 12px 0 12px' : '12px 12px 12px 0',
                    background: m.from === 'user'
                      ? 'linear-gradient(135deg, rgba(0,229,255,0.2), rgba(138,43,226,0.2))'
                      : 'rgba(255,255,255,0.04)',
                    border: `1px solid ${m.from === 'user' ? 'rgba(0,229,255,0.3)' : 'rgba(255,255,255,0.06)'}`,
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 12,
                    color: m.from === 'user' ? '#FFFFFF' : '#A0AEC0',
                    lineHeight: 1.5,
                  }}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div style={{
              padding: 12,
              display: 'flex', gap: 8,
              borderTop: '1px solid rgba(255,255,255,0.06)',
              marginTop: 12,
            }}>
              <input
                id="ai-chat-input"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && send()}
                placeholder="Neural query..."
                style={{
                  flex: 1,
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(0,229,255,0.2)',
                  borderRadius: 8,
                  padding: '8px 12px',
                  fontFamily: 'Share Tech Mono, monospace',
                  fontSize: 11,
                  color: '#FFFFFF',
                  outline: 'none',
                }}
              />
              <button
                id="ai-send-btn"
                onClick={send}
                style={{
                  width: 34, height: 34,
                  borderRadius: 8,
                  background: 'linear-gradient(135deg, #00E5FF44, #8A2BE244)',
                  border: '1px solid rgba(0,229,255,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
              >
                <MessageSquare size={14} color="#00E5FF" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
