import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const navLinks = [
  { href: '#hero', label: 'HOME' },
  { href: '#enhancements', label: 'ENHANCEMENTS' },
  { href: '#neural-dashboard', label: 'DASHBOARD' },
  { href: '#gallery', label: 'GALLERY' },
  { href: '#statistics', label: 'STATS' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('#hero');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      id="navbar"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0,
        zIndex: 1000,
        padding: '16px 8%',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        transition: 'all 0.3s ease',
        background: scrolled
          ? 'rgba(5,8,22,0.9)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,229,255,0.08)' : 'none',
      }}
    >
      {/* Logo */}
      <div id="navbar-logo" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 32, height: 32,
          background: 'linear-gradient(135deg, #00E5FF, #8A2BE2)',
          borderRadius: 8,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 0 16px rgba(0,229,255,0.5)',
        }}>
          <span style={{ fontSize: 14, fontWeight: 900, color: '#050816', fontFamily: 'Orbitron, monospace' }}>⚡</span>
        </div>
        <span style={{
          fontFamily: 'Orbitron, monospace',
          fontWeight: 800, fontSize: 14,
          color: '#FFFFFF',
          letterSpacing: 2,
        }}>CYBORG<span style={{ color: '#00E5FF' }}>X</span></span>
      </div>

      {/* Links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
        {navLinks.map(link => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setActive(link.href)}
            style={{
              fontFamily: 'Orbitron, monospace',
              fontSize: 11,
              letterSpacing: 2,
              color: active === link.href ? '#00E5FF' : '#A0AEC0',
              textDecoration: 'none',
              transition: 'color 0.2s',
              textShadow: active === link.href ? '0 0 10px #00E5FF88' : 'none',
            }}
            onMouseEnter={e => { if (active !== link.href) e.target.style.color = '#FFFFFF'; }}
            onMouseLeave={e => { if (active !== link.href) e.target.style.color = '#A0AEC0'; }}
          >
            {link.label}
          </a>
        ))}
      </div>

      {/* CTA */}
      <button
        id="nav-cta"
        className="btn-neon"
        style={{ fontSize: 11, padding: '8px 20px' }}
      >
        INITIATE
      </button>
    </motion.nav>
  );
}
