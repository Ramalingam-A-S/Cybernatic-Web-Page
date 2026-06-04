import { motion } from 'framer-motion';
import { useState } from 'react';
import { ZoomIn } from 'lucide-react';

const gallery = [
  {
    id: 'gallery-cyber-arm',
    src: '/cyber_arm.png',
    title: 'Cyber Arm',
    tag: 'LIMB ENHANCEMENT',
    desc: 'Titanium alloy skeleton with haptic neural feedback and precision micro-actuators.',
    color: '#00E5FF',
  },
  {
    id: 'gallery-neural-implant',
    src: '/neural_implant.png',
    title: 'Neural Implant',
    tag: 'COGNITIVE MODULE',
    desc: 'Sub-millimeter cortical chip with 128,000 electrode array for direct neural interfacing.',
    color: '#8A2BE2',
  },
  {
    id: 'gallery-cyber-eye',
    src: '/cyber_eye.png',
    title: 'Cyber Eye',
    tag: 'OPTICAL SYSTEM',
    desc: '20MP sensor with real-time AR overlay, threat detection, and low-light amplification.',
    color: '#00FF9D',
  },
  {
    id: 'gallery-combat-suit',
    src: '/combat_suit.png',
    title: 'Combat Suit',
    tag: 'EXOSUIT FRAME',
    desc: 'Full-body kinetic exoskeleton with reactive nano-armor and environmental shielding.',
    color: '#00E5FF',
  },
];

export default function GallerySection() {
  const [hovered, setHovered] = useState(null);

  return (
    <section
      id="gallery"
      style={{
        padding: '100px 8%',
        background: 'linear-gradient(180deg, #050816 0%, #080d1e 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background decoration */}
      <div style={{
        position: 'absolute', bottom: 0, right: 0,
        width: 500, height: 500,
        background: 'radial-gradient(ellipse, rgba(0,229,255,0.05) 0%, transparent 70%)',
        pointerEvents: 'none',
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
            color: '#00FF9D', fontSize: 12, letterSpacing: 4, marginBottom: 16,
            textShadow: '0 0 10px #00FF9D88',
          }}>
            // SECTION_04 :: AUGMENTATION_GALLERY //
          </div>
          <h2 style={{
            fontFamily: 'Orbitron, monospace',
            fontSize: 'clamp(28px, 4vw, 48px)',
            fontWeight: 800, margin: 0,
            background: 'linear-gradient(135deg, #FFFFFF, #00FF9D)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            AUGMENTATION GALLERY
          </h2>
          <p style={{ color: '#A0AEC0', marginTop: 16, fontSize: 16, fontFamily: 'Inter, sans-serif' }}>
            State-of-the-art augmentations engineered to perfection.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 20,
        }}>
          {gallery.map((item, i) => (
            <motion.div
              key={item.id}
              id={item.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              onMouseEnter={() => setHovered(item.id)}
              onMouseLeave={() => setHovered(null)}
              style={{
                position: 'relative',
                borderRadius: 16,
                overflow: 'hidden',
                cursor: 'pointer',
                background: 'rgba(255,255,255,0.02)',
                border: `1px solid ${hovered === item.id ? item.color + '66' : 'rgba(255,255,255,0.06)'}`,
                transition: 'border-color 0.3s, box-shadow 0.3s, transform 0.3s',
                transform: hovered === item.id ? 'translateY(-10px) scale(1.02)' : 'translateY(0) scale(1)',
                boxShadow: hovered === item.id
                  ? `0 0 30px ${item.color}44, 0 20px 40px rgba(0,0,0,0.4)`
                  : '0 4px 20px rgba(0,0,0,0.3)',
              }}
            >
              {/* Image */}
              <div style={{ position: 'relative', overflow: 'hidden', height: 220 }}>
                <img
                  src={item.src}
                  alt={item.title}
                  style={{
                    width: '100%', height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease',
                    transform: hovered === item.id ? 'scale(1.1)' : 'scale(1)',
                    filter: hovered === item.id
                      ? `drop-shadow(0 0 20px ${item.color}88)`
                      : 'none',
                  }}
                />
                {/* Overlay */}
                <div style={{
                  position: 'absolute', inset: 0,
                  background: hovered === item.id
                    ? `linear-gradient(to bottom, ${item.color}11 0%, rgba(5,8,22,0.6) 100%)`
                    : 'linear-gradient(to bottom, transparent 30%, rgba(5,8,22,0.7) 100%)',
                  transition: 'background 0.3s',
                }} />

                {/* Zoom icon */}
                <div style={{
                  position: 'absolute', top: 12, right: 12,
                  width: 32, height: 32,
                  borderRadius: 8,
                  background: `${item.color}22`,
                  border: `1px solid ${item.color}44`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  opacity: hovered === item.id ? 1 : 0,
                  transition: 'opacity 0.3s',
                }}>
                  <ZoomIn size={14} color={item.color} />
                </div>

                {/* Tag */}
                <div style={{
                  position: 'absolute', top: 12, left: 12,
                  background: `${item.color}22`,
                  border: `1px solid ${item.color}44`,
                  borderRadius: 4, padding: '3px 8px',
                }}>
                  <span style={{
                    fontFamily: 'Share Tech Mono, monospace',
                    fontSize: 9, color: item.color, letterSpacing: 1,
                  }}>{item.tag}</span>
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: 20 }}>
                <h3 style={{
                  fontFamily: 'Orbitron, monospace',
                  fontSize: 16, fontWeight: 700,
                  color: '#FFFFFF', margin: '0 0 8px 0',
                }}>
                  {item.title}
                </h3>
                <p style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 13, color: '#A0AEC0',
                  lineHeight: 1.6, margin: 0,
                }}>
                  {item.desc}
                </p>

                {/* Bottom accent */}
                <div style={{
                  marginTop: 16,
                  height: 1,
                  background: hovered === item.id
                    ? `linear-gradient(90deg, ${item.color}88, transparent)`
                    : 'transparent',
                  transition: 'background 0.3s',
                }} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
