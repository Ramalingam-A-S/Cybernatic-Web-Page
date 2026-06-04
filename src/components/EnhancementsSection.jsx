import { motion } from 'framer-motion';
import { Brain, Eye, Zap } from 'lucide-react';

const enhancements = [
  {
    id: 'neural-processor',
    icon: Brain,
    title: 'Neural Processor',
    subtitle: 'COGNITIVE MODULE v4.2',
    description: 'AI-powered cognitive enhancement that multiplies processing speed by 1000x. Integrate seamlessly with external networks and knowledge bases.',
    color: '#00E5FF',
    shadow: 'rgba(0,229,255,0.3)',
    features: ['Real-time AI assistance', 'Memory augmentation', 'Neural link sync'],
  },
  {
    id: 'optical-upgrade',
    icon: Eye,
    title: 'Optical Upgrade',
    subtitle: 'OCULAR SYSTEM v7.1',
    description: 'Real-time visual analytics with 360° field of view, thermal imaging, and augmented reality overlay for enhanced situational awareness.',
    color: '#8A2BE2',
    shadow: 'rgba(138,43,226,0.3)',
    features: ['4K resolution @ 240fps', 'Thermal + IR vision', 'AR data overlay'],
  },
  {
    id: 'exoskeleton',
    icon: Zap,
    title: 'Exoskeleton',
    subtitle: 'KINETIC FRAME v3.8',
    description: 'Strength amplification system delivering 50x human baseline force with reactive nano-fiber musculature and impact absorption.',
    color: '#00FF9D',
    shadow: 'rgba(0,255,157,0.3)',
    features: ['50x strength boost', 'Nano-fiber muscles', 'Impact dampening'],
  },
];

export default function EnhancementsSection() {
  return (
    <section
      id="enhancements"
      style={{
        position: 'relative',
        padding: '100px 8%',
        background: 'linear-gradient(180deg, #050816 0%, #070b1a 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Background glow */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%,-50%)',
        width: 600, height: 400,
        background: 'radial-gradient(ellipse, rgba(138,43,226,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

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
          color: '#00E5FF', fontSize: 12, letterSpacing: 4,
          marginBottom: 16,
          textShadow: '0 0 10px #00E5FF88',
        }}>
          // SECTION_02 :: AUGMENTATION CATALOG //
        </div>
        <h2 style={{
          fontFamily: 'Orbitron, monospace',
          fontSize: 'clamp(28px, 4vw, 48px)',
          fontWeight: 800,
          margin: 0,
          background: 'linear-gradient(135deg, #FFFFFF, #00E5FF)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}>
          CYBERNETIC ENHANCEMENTS
        </h2>
        <p style={{ color: '#A0AEC0', marginTop: 16, fontSize: 16, fontFamily: 'Inter, sans-serif' }}>
          Choose your upgrade path. Become more than human.
        </p>
      </motion.div>

      {/* Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: 24,
        maxWidth: 1200,
        margin: '0 auto',
      }}>
        {enhancements.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.id}
              id={item.id}
              className="glass-card card-hover"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              style={{
                padding: 32,
                position: 'relative',
                overflow: 'hidden',
                cursor: 'default',
              }}
            >
              {/* Top accent line */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0,
                height: 2,
                background: `linear-gradient(90deg, transparent, ${item.color}, transparent)`,
                boxShadow: `0 0 12px ${item.color}`,
              }} />

              {/* Corner decoration */}
              <div style={{
                position: 'absolute', top: 12, right: 12,
                width: 40, height: 40,
                borderTop: `1px solid ${item.color}44`,
                borderRight: `1px solid ${item.color}44`,
              }} />

              {/* Icon */}
              <div style={{
                width: 56, height: 56,
                borderRadius: 12,
                background: `linear-gradient(135deg, ${item.color}22, ${item.color}08)`,
                border: `1px solid ${item.color}44`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: 20,
                boxShadow: `0 0 20px ${item.shadow}`,
              }}>
                <Icon size={26} color={item.color} />
              </div>

              {/* Subtitle */}
              <div style={{
                fontFamily: 'Share Tech Mono, monospace',
                fontSize: 10, color: item.color,
                letterSpacing: 2, marginBottom: 8,
                opacity: 0.8,
              }}>
                {item.subtitle}
              </div>

              {/* Title */}
              <h3 style={{
                fontFamily: 'Orbitron, monospace',
                fontSize: 20, fontWeight: 700,
                color: '#FFFFFF', margin: '0 0 12px 0',
              }}>
                {item.title}
              </h3>

              {/* Description */}
              <p style={{
                color: '#A0AEC0', fontSize: 14, lineHeight: 1.7,
                fontFamily: 'Inter, sans-serif',
                margin: '0 0 24px 0',
              }}>
                {item.description}
              </p>

              {/* Features */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {item.features.map(f => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                      width: 4, height: 4, borderRadius: '50%',
                      background: item.color,
                      boxShadow: `0 0 6px ${item.color}`,
                    }} />
                    <span style={{ fontSize: 13, color: '#A0AEC0', fontFamily: 'Inter, sans-serif' }}>{f}</span>
                  </div>
                ))}
              </div>

              {/* Bottom glow */}
              <div style={{
                position: 'absolute', bottom: -30, left: '50%',
                transform: 'translateX(-50%)',
                width: 120, height: 60,
                background: `radial-gradient(ellipse, ${item.shadow} 0%, transparent 70%)`,
                pointerEvents: 'none',
              }} />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
