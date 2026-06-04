import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const stats = [
  { id: 'stat-humans', end: 500000, suffix: '+', label: 'Enhanced Humans', unit: '', format: (n) => n >= 1000 ? `${(n/1000).toFixed(0)}K` : n },
  { id: 'stat-success', end: 98, suffix: '%', label: 'Success Rate', format: (n) => n },
  { id: 'stat-connectivity', end: 24, suffix: '/7', label: 'Neural Connectivity', format: (n) => n },
  { id: 'stat-upgrades', end: 150, suffix: '+', label: 'Available Upgrades', format: (n) => n },
];

function Counter({ end, suffix, format, inView }) {
  const [count, setCount] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const startTime = performance.now();

    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [inView, end]);

  return (
    <span className="counter-num">
      {format(count)}{suffix}
    </span>
  );
}

export default function StatsSection() {
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="statistics"
      ref={ref}
      style={{
        padding: '100px 8%',
        background: 'linear-gradient(180deg, #080d1e 0%, #050816 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative grid lines */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(0,229,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.03) 1px, transparent 1px)',
        backgroundSize: '80px 80px',
        pointerEvents: 'none',
      }} />

      {/* Center glow */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%,-50%)',
        width: 700, height: 300,
        background: 'radial-gradient(ellipse, rgba(138,43,226,0.1) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: 72 }}
        >
          <div style={{
            fontFamily: 'Share Tech Mono, monospace',
            color: '#00E5FF', fontSize: 12, letterSpacing: 4, marginBottom: 16,
            textShadow: '0 0 10px #00E5FF88',
          }}>
            // SECTION_05 :: GLOBAL_METRICS //
          </div>
          <h2 style={{
            fontFamily: 'Orbitron, monospace',
            fontSize: 'clamp(28px, 4vw, 48px)',
            fontWeight: 800, margin: 0,
            color: '#FFFFFF',
            textShadow: '0 0 30px rgba(0,229,255,0.3)',
          }}>
            EVOLUTION BY THE NUMBERS
          </h2>
        </motion.div>

        {/* Stats grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 2,
        }}>
          {stats.map((s, i) => (
            <motion.div
              key={s.id}
              id={s.id}
              className="glass-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              style={{
                padding: '40px 32px',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden',
                borderRadius: i === 0 ? '16px 0 0 16px' : i === stats.length - 1 ? '0 16px 16px 0' : 0,
              }}
            >
              {/* Top border accent */}
              <div style={{
                position: 'absolute', top: 0, left: '20%', right: '20%',
                height: 1,
                background: 'linear-gradient(90deg, transparent, #00E5FF88, transparent)',
              }} />

              <div style={{
                fontFamily: 'Orbitron, monospace',
                fontSize: 'clamp(36px, 4vw, 56px)',
                fontWeight: 900,
                lineHeight: 1,
                marginBottom: 12,
                background: 'linear-gradient(135deg, #00E5FF, #8A2BE2)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                filter: 'drop-shadow(0 0 20px rgba(0,229,255,0.4))',
              }}>
                <Counter end={s.end} suffix={s.suffix} format={s.format} inView={inView} />
              </div>

              <div style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 14, color: '#A0AEC0',
                letterSpacing: 1,
              }}>
                {s.label}
              </div>

              {/* Vertical divider */}
              {i < stats.length - 1 && (
                <div style={{
                  position: 'absolute', right: 0, top: '20%', bottom: '20%',
                  width: 1,
                  background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.1), transparent)',
                }} />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
