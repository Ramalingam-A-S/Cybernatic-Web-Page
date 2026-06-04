import { motion } from 'framer-motion';
import ParticleCanvas from './ParticleCanvas';

export default function HeroSection() {
  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        background: 'radial-gradient(ellipse at 60% 50%, rgba(138,43,226,0.15) 0%, transparent 60%), #050816',
      }}
    >
      {/* Grid background */}
      <div
        className="grid-bg"
        style={{ position: 'absolute', inset: 0, zIndex: 0 }}
      />

      {/* Particle canvas */}
      <ParticleCanvas />

      {/* Rotating holographic rings */}
      <div style={{
        position: 'absolute', right: '5%', top: '50%',
        transform: 'translateY(-50%)',
        width: 500, height: 500,
        zIndex: 2,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {/* Outer rotating ring */}
        <div className="rotate-slow" style={{
          position: 'absolute',
          width: 460, height: 460,
          borderRadius: '50%',
          border: '1px solid rgba(0,229,255,0.2)',
          boxShadow: '0 0 30px rgba(0,229,255,0.1)',
        }} />
        {/* Middle ring */}
        <div className="rotate-slow-reverse" style={{
          position: 'absolute',
          width: 380, height: 380,
          borderRadius: '50%',
          border: '1px dashed rgba(138,43,226,0.3)',
          boxShadow: '0 0 20px rgba(138,43,226,0.1)',
        }} />
        {/* Inner glow ring */}
        <div className="rotate-slow" style={{
          position: 'absolute',
          width: 300, height: 300,
          borderRadius: '50%',
          border: '2px solid rgba(0,255,157,0.15)',
          boxShadow: '0 0 40px rgba(0,229,255,0.2)',
        }} />
        {/* Cyborg Head Image */}
        <motion.img
          src="/cyborg_head.png"
          alt="Cybernetic Human"
          className="float-anim"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          style={{
            width: 340, height: 340,
            objectFit: 'cover',
            borderRadius: '50%',
            zIndex: 3,
            filter: 'drop-shadow(0 0 40px rgba(0,229,255,0.6)) drop-shadow(0 0 80px rgba(138,43,226,0.4))',
          }}
        />

        {/* HUD elements */}
        {[45, 135, 225, 315].map((deg, i) => (
          <div key={i} style={{
            position: 'absolute',
            width: 8, height: 8, borderRadius: '50%',
            background: i % 2 === 0 ? '#00E5FF' : '#8A2BE2',
            boxShadow: `0 0 12px ${i % 2 === 0 ? '#00E5FF' : '#8A2BE2'}`,
            left: `calc(50% + ${Math.cos(deg * Math.PI / 180) * 190}px - 4px)`,
            top: `calc(50% + ${Math.sin(deg * Math.PI / 180) * 190}px - 4px)`,
          }} />
        ))}
      </div>

      {/* Left Content */}
      <div style={{
        position: 'relative', zIndex: 10,
        padding: '0 6% 0 8%',
        maxWidth: 600,
      }}>
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(0,229,255,0.08)',
            border: '1px solid rgba(0,229,255,0.25)',
            borderRadius: 999, padding: '6px 16px',
            marginBottom: 24,
          }}
        >
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#00FF9D', boxShadow: '0 0 8px #00FF9D' }} />
          <span style={{ fontFamily: 'Orbitron, monospace', fontSize: 11, color: '#00E5FF', letterSpacing: 2 }}>
            FACILITY ONLINE
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{
            fontFamily: 'Orbitron, monospace',
            fontSize: 'clamp(42px, 6vw, 80px)',
            fontWeight: 900,
            lineHeight: 1,
            margin: '0 0 8px 0',
            background: 'linear-gradient(135deg, #FFFFFF 0%, #00E5FF 50%, #8A2BE2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          CYBERNETIC
        </motion.h1>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          style={{
            fontFamily: 'Orbitron, monospace',
            fontSize: 'clamp(42px, 6vw, 80px)',
            fontWeight: 900,
            lineHeight: 1,
            margin: '0 0 24px 0',
            color: '#FFFFFF',
            textShadow: '0 0 40px rgba(0,229,255,0.4)',
          }}
        >
          EVOLUTION
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 'clamp(16px, 1.8vw, 20px)',
            color: '#A0AEC0',
            marginBottom: 40,
            lineHeight: 1.7,
            maxWidth: 480,
          }}
        >
          Upgrade Beyond Human Limits. The future of human potential awaits at our state-of-the-art cybernetic enhancement facility.
        </motion.p>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          style={{
            fontFamily: 'Share Tech Mono, monospace',
            color: '#00FF9D',
            fontSize: 13,
            letterSpacing: 3,
            marginBottom: 32,
            textShadow: '0 0 12px #00FF9D',
          }}
        >
          // HUMANITY UPGRADED //
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}
        >
          <button id="hero-cta-primary" className="btn-neon" style={{ fontSize: 13 }}>
            ⚡ INITIATE UPGRADE
          </button>
          <button id="hero-cta-secondary" className="btn-ghost" style={{ fontSize: 13 }}>
            EXPLORE ENHANCEMENTS
          </button>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          style={{
            display: 'flex', gap: 32, marginTop: 56,
            paddingTop: 32,
            borderTop: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          {[
            { val: '500K+', label: 'Enhanced Humans' },
            { val: '98%', label: 'Success Rate' },
            { val: '150+', label: 'Upgrades' },
          ].map((s) => (
            <div key={s.label}>
              <div style={{
                fontFamily: 'Orbitron, monospace',
                fontSize: 22, fontWeight: 700,
                background: 'linear-gradient(135deg, #00E5FF, #8A2BE2)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>{s.val}</div>
              <div style={{ fontSize: 12, color: '#A0AEC0', marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        style={{
          position: 'absolute', bottom: 32, left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          gap: 8, zIndex: 10,
        }}
      >
        <span style={{ fontFamily: 'Share Tech Mono', fontSize: 10, color: '#00E5FF44', letterSpacing: 3 }}>SCROLL</span>
        <div style={{
          width: 1, height: 48,
          background: 'linear-gradient(to bottom, #00E5FF44, transparent)',
        }} />
      </motion.div>
    </section>
  );
}
