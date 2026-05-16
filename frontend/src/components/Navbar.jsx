import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['City Pulse', 'AI Predictor', 'Digital Twin', 'Flood Intel', 'Community', 'Sustainability'];

  const scrollTo = (id) => {
    const map = {
      'city pulse': 'city-pulse',
      'ai predictor': 'ai-predictor',
      'digital twin': 'digital-twin',
      'flood intel': 'flood-intel',
      'community': 'community-pulse',
      'sustainability': 'sustainability',
    };
    const el = document.getElementById(map[id.toLowerCase()] || id.toLowerCase().replace(' ', '-'));
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      data-testid="navbar"
      style={{
        position: 'fixed',
        top: 0,
        width: '100%',
        zIndex: 1000,
        background: scrolled ? 'rgba(2,8,23,0.95)' : 'rgba(2,8,23,0.7)',
        backdropFilter: 'blur(24px)',
        borderBottom: '1px solid rgba(0,217,255,0.1)',
        transition: 'background 300ms ease',
      }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>
        {/* Logo */}
        <div
          data-testid="navbar-logo"
          style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '18px', color: '#00D9FF', cursor: 'pointer', letterSpacing: '-0.5px' }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          CITY<span className="logo-pulse">◈</span>NETRA
        </div>

        {/* Nav Links */}
        <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
          {navLinks.map((link) => (
            <button
              key={link}
              data-testid={`nav-link-${link.toLowerCase().replace(' ', '-')}`}
              onClick={() => scrollTo(link.toLowerCase().replace(' ', '-'))}
              style={{
                background: 'none',
                border: 'none',
                color: 'rgba(255,255,255,0.7)',
                fontSize: '14px',
                fontFamily: 'var(--font-body)',
                cursor: 'pointer',
                padding: '4px 0',
                position: 'relative',
                transition: 'color 200ms ease',
              }}
              className="nav-link-btn"
            >
              {link}
            </button>
          ))}
        </div>

        {/* CTA */}
        <motion.button
          data-testid="navbar-cta"
          data-launch-demo="true"
          whileHover={{ scale: 1.04 }}
          onClick={() => document.getElementById('city-pulse')?.scrollIntoView({ behavior: 'smooth' })}
          style={{
            background: 'linear-gradient(135deg, #00D9FF, #7B61FF)',
            border: 'none',
            borderRadius: '8px',
            padding: '10px 20px',
            color: 'white',
            fontSize: '12px',
            fontFamily: 'var(--font-body)',
            fontWeight: 600,
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            cursor: 'pointer',
            boxShadow: '0 0 20px rgba(0,217,255,0.25)',
          }}
        >
          LAUNCH LIVE DEMO
        </motion.button>
      </div>
    </nav>
  );
}
