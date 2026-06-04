import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Activity, Cpu, Battery, Wifi } from 'lucide-react';

const stats = [
  { id: 'system-integrity', label: 'System Integrity', value: 99.8, unit: '%', icon: Activity, color: '#00E5FF' },
  { id: 'neural-sync', label: 'Neural Sync', value: 98.5, unit: '%', icon: Wifi, color: '#8A2BE2' },
  { id: 'processing-power', label: 'Processing Power', value: 87, unit: '%', displayValue: '12.8 PFLOPS', icon: Cpu, color: '#00FF9D' },
  { id: 'battery-core', label: 'Battery Core', value: 100, unit: '%', icon: Battery, color: '#00E5FF' },
];

function ProgressBar({ value, color, inView }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    if (inView) {
      setTimeout(() => setWidth(value), 200);
    }
  }, [inView, value]);

  return (
    <div className="progress-track">
      <div
        className="progress-fill"
        style={{
          width: `${width}%`,
          background: `linear-gradient(90deg, ${color}, ${color}88)`,
          boxShadow: `0 0 10px ${color}66`,
        }}
      />
    </div>
  );
}

function DataLine({ label, val }) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '6px 0',
      borderBottom: '1px solid rgba(255,255,255,0.04)',
    }}>
      <span style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: 12, color: '#A0AEC0' }}>{label}</span>
      <span style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: 12, color: '#00E5FF' }}>{val}</span>
    </div>
  );
}

export default function NeuralDashboard() {
  const [inView, setInView] = useState(false);
  const ref = useRef(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.2 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  // Animate tick for the live data effect
  useEffect(() => {
    const id = setInterval(() => setTick(t => t + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const liveVal = (base, variance) => (base + (Math.random() - 0.5) * variance).toFixed(1);

  return (
    <section
      id="neural-dashboard"
      ref={ref}
      style={{
        padding: '100px 8%',
        background: 'linear-gradient(180deg, #070b1a 0%, #050816 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative lines */}
      <div style={{
        position: 'absolute', left: 0, top: 0, bottom: 0,
        width: 1, background: 'linear-gradient(to bottom, transparent, #00E5FF22, transparent)',
        left: '8%',
      }} />

      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: 64 }}
        >
          <div style={{
            fontFamily: 'Share Tech Mono, monospace',
            color: '#8A2BE2', fontSize: 12, letterSpacing: 4, marginBottom: 16,
            textShadow: '0 0 10px #8A2BE288',
          }}>
            // SECTION_03 :: NEURAL_INTERFACE_v2.4 //
          </div>
          <h2 style={{
            fontFamily: 'Orbitron, monospace',
            fontSize: 'clamp(28px, 4vw, 48px)',
            fontWeight: 800, margin: 0,
            background: 'linear-gradient(135deg, #FFFFFF, #8A2BE2)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            NEURAL INTERFACE DASHBOARD
          </h2>
        </motion.div>

        {/* Dashboard layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: 24,
        }}>
          {/* System Stats Panel */}
          <motion.div
            className="glass-card"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            style={{ padding: 32 }}
          >
            {/* Panel header */}
            <div style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              marginBottom: 28, paddingBottom: 16,
              borderBottom: '1px solid rgba(0,229,255,0.12)',
            }}>
              <span style={{
                fontFamily: 'Orbitron, monospace', fontSize: 13,
                color: '#00E5FF', letterSpacing: 2,
              }}>SYSTEM STATUS</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{
                  width: 6, height: 6, borderRadius: '50%',
                  background: '#00FF9D',
                  boxShadow: '0 0 8px #00FF9D',
                  animation: 'pulse 2s infinite',
                }} />
                <span style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: 10, color: '#00FF9D' }}>LIVE</span>
              </div>
            </div>

            {/* Progress bars */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              {stats.map((s) => {
                const Icon = s.icon;
                return (
                  <div key={s.id} id={s.id}>
                    <div style={{
                      display: 'flex', justifyContent: 'space-between',
                      alignItems: 'center', marginBottom: 10,
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Icon size={14} color={s.color} />
                        <span style={{
                          fontFamily: 'Inter, sans-serif', fontSize: 13,
                          color: '#A0AEC0',
                        }}>{s.label}</span>
                      </div>
                      <span style={{
                        fontFamily: 'Orbitron, monospace', fontSize: 14,
                        fontWeight: 700, color: s.color,
                        textShadow: `0 0 8px ${s.color}88`,
                      }}>
                        {s.displayValue || `${s.value}${s.unit}`}
                      </span>
                    </div>
                    <ProgressBar value={s.value} color={s.color} inView={inView} />
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Live data feed */}
          <motion.div
            className="glass-card"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{ padding: 32 }}
          >
            <div style={{
              fontFamily: 'Orbitron, monospace', fontSize: 13,
              color: '#8A2BE2', letterSpacing: 2,
              marginBottom: 28, paddingBottom: 16,
              borderBottom: '1px solid rgba(138,43,226,0.12)',
            }}>TELEMETRY FEED</div>

            <div style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: 11, color: '#00E5FF44', marginBottom: 16 }}>
              {`> STREAM_ID: NX-${(tick * 7 + 3891).toString().slice(-4)}`}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <DataLine label="CORE_TEMP" val={`${liveVal(36.9, 0.3)}°C`} />
              <DataLine label="HEARTRATE" val={`${Math.floor(68 + Math.sin(tick * 0.5) * 4)} BPM`} />
              <DataLine label="LATENCY" val={`${liveVal(2.1, 0.4)} ms`} />
              <DataLine label="UPTIME" val={`${Math.floor(tick / 3600)}h ${Math.floor((tick % 3600) / 60)}m ${tick % 60}s`} />
              <DataLine label="DATA_RATE" val={`${liveVal(9.4, 1.2)} Gb/s`} />
              <DataLine label="CORTEX_LOAD" val={`${liveVal(34, 8)}%`} />
              <DataLine label="MEMORY_USE" val={`${liveVal(78, 4)}%`} />
              <DataLine label="SYNC_NODES" val={`${128 + (tick % 7)} active`} />
            </div>

            {/* Mini graph */}
            <div style={{ marginTop: 24 }}>
              <div style={{
                fontFamily: 'Share Tech Mono, monospace', fontSize: 10,
                color: '#A0AEC0', marginBottom: 8,
              }}>NEURAL ACTIVITY WAVE</div>
              <svg width="100%" height="48" viewBox="0 0 280 48">
                <defs>
                  <linearGradient id="waveGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#8A2BE2" stopOpacity="0.8" />
                  </linearGradient>
                </defs>
                <polyline
                  points={Array.from({ length: 28 }, (_, i) => {
                    const x = i * 10;
                    const y = 24 + Math.sin((i + tick) * 0.7) * 14 + Math.cos((i + tick) * 0.3) * 6;
                    return `${x},${y}`;
                  }).join(' ')}
                  fill="none"
                  stroke="url(#waveGrad)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
