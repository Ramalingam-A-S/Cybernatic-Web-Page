import { motion } from 'framer-motion';

export default function CTASection() {
  return (
    <section
      id="cta"
      style={{
        padding: '120px 8%',
        position: 'relative',
        overflow: 'hidden',
        background: '#050816',
      }}
    >
      {/* Dramatic glow backdrop */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `
          radial-gradient(ellipse at 50% 50%, rgba(138,43,226,0.2) 0%, transparent 60%),
          radial-gradient(ellipse at 30% 50%, rgba(0,229,255,0.08) 0%, transparent 50%),
          radial-gradient(ellipse at 70% 50%, rgba(0,229,255,0.08) 0%, transparent 50%)
        `,
        pointerEvents: 'none',
      }} />

      {/* Grid */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(138,43,226,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(138,43,226,0.04) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
        pointerEvents: 'none',
      }} />

      {/* Glowing border frame */}
      <div style={{
        position: 'absolute', inset: 20,
        border: '1px solid rgba(0,229,255,0.08)',
        borderRadius: 24,
        pointerEvents: 'none',
      }} />

      <div style={{
        position: 'relative', zIndex: 1,
        textAlign: 'center',
        maxWidth: 800, margin: '0 auto',
      }}>
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            fontFamily: 'Share Tech Mono, monospace',
            color: '#8A2BE2', fontSize: 12, letterSpacing: 4,
            marginBottom: 24,
            textShadow: '0 0 12px #8A2BE288',
          }}
        >
          // SECTION_06 :: JOIN_EVOLUTION //
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          style={{
            fontFamily: 'Orbitron, monospace',
            fontSize: 'clamp(36px, 6vw, 72px)',
            fontWeight: 900,
            margin: '0 0 16px 0',
            lineHeight: 1.1,
            color: '#FFFFFF',
            textShadow: '0 0 60px rgba(0,229,255,0.4), 0 0 120px rgba(138,43,226,0.2)',
          }}
        >
          THE FUTURE
        </motion.h2>
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{
            fontFamily: 'Orbitron, monospace',
            fontSize: 'clamp(36px, 6vw, 72px)',
            fontWeight: 900,
            margin: '0 0 32px 0',
            lineHeight: 1.1,
            background: 'linear-gradient(135deg, #00E5FF, #8A2BE2)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          IS NOW
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.35 }}
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 'clamp(16px, 2vw, 20px)',
            color: '#A0AEC0',
            lineHeight: 1.7,
            marginBottom: 48,
          }}
        >
          Become More Than Human. Join 500,000+ evolved individuals who have transcended biological limitations. Your upgrade awaits.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.5 }}
          style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <button
            id="cta-join-evolution"
            style={{
              background: 'linear-gradient(135deg, #00E5FF, #8A2BE2)',
              border: 'none',
              color: '#050816',
              padding: '16px 48px',
              borderRadius: 8,
              fontFamily: 'Orbitron, monospace',
              fontWeight: 800,
              fontSize: 14,
              letterSpacing: 2,
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 0 40px rgba(0,229,255,0.4), 0 0 80px rgba(138,43,226,0.2)',
            }}
            onMouseEnter={e => {
              e.target.style.transform = 'translateY(-4px) scale(1.02)';
              e.target.style.boxShadow = '0 0 60px rgba(0,229,255,0.6), 0 0 120px rgba(138,43,226,0.4)';
            }}
            onMouseLeave={e => {
              e.target.style.transform = 'translateY(0) scale(1)';
              e.target.style.boxShadow = '0 0 40px rgba(0,229,255,0.4), 0 0 80px rgba(138,43,226,0.2)';
            }}
          >
            ⚡ JOIN EVOLUTION
          </button>

          <button
            id="cta-learn-more"
            className="btn-ghost"
            style={{ fontSize: 13 }}
          >
            LEARN MORE
          </button>
        </motion.div>

        {/* Trust line */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
          style={{
            marginTop: 48,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24,
            flexWrap: 'wrap',
          }}
        >
          {['ISO 9001 Certified', 'Neural Safe Protocol', 'FDA Approved'].map(label => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{
                width: 6, height: 6, borderRadius: '50%',
                background: '#00FF9D',
                boxShadow: '0 0 8px #00FF9D',
              }} />
              <span style={{
                fontFamily: 'Share Tech Mono, monospace',
                fontSize: 11, color: '#A0AEC0', letterSpacing: 1,
              }}>{label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
