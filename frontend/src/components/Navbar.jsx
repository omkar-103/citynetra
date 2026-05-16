import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { useViewport } from '../hooks/useViewport';

const NAV_LINKS = [
  { label: 'City Pulse', id: 'city-pulse' },
  { label: 'AI Predictor', id: 'ai-predictor' },
  { label: 'Digital Twin', id: 'digital-twin' },
  { label: 'Flood Intel', id: 'flood-intel' },
  { label: 'Community', id: 'community-pulse' },
  { label: 'Sustainability', id: 'sustainability' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { isMobile } = useViewport();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Lock body scroll when mobile menu is open
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <>
      <nav
        data-testid="navbar"
        style={{
          position: 'fixed',
          top: 0,
          width: '100%',
          zIndex: 1000,
          background: scrolled ? 'rgba(var(--bg-page-rgb), 0.95)' : 'rgba(var(--bg-page-rgb), 0.7)',
          backdropFilter: 'blur(24px)',
          borderBottom: '1px solid var(--border-primary)',
          transition: 'background 300ms ease',
        }}
      >
        <div
          style={{
            maxWidth: '1400px',
            margin: '0 auto',
            padding: '0 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '64px',
            gap: '16px',
          }}
        >
          {/* Logo */}
          <div
            data-testid="navbar-logo"
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 600,
              fontSize: '18px',
              color: 'var(--primary)',
              cursor: 'pointer',
              letterSpacing: '-0.5px',
              flexShrink: 0,
            }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            CITY<span className="logo-pulse">◈</span>NETRA
          </div>

          {/* Desktop nav links */}
          {!isMobile && (
            <div style={{ display: 'flex', gap: '28px', alignItems: 'center' }}>
              {NAV_LINKS.map(({ label, id }) => (
                <button
                  key={label}
                  data-testid={`nav-link-${label.toLowerCase().replace(' ', '-')}`}
                  onClick={() => scrollTo(id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'rgba(var(--c-text-rgb), 0.7)',
                    fontSize: '14px',
                    fontFamily: 'var(--font-body)',
                    cursor: 'pointer',
                    padding: '4px 0',
                    position: 'relative',
                    transition: 'color 200ms ease',
                  }}
                  className="nav-link-btn"
                >
                  {label}
                </button>
              ))}
            </div>
          )}

          {/* Right cluster */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
            <ThemeToggle compact />

            {!isMobile && (
              <motion.button
                data-testid="navbar-cta"
                data-launch-demo="true"
                whileHover={{ scale: 1.04 }}
                onClick={() => scrollTo('city-pulse')}
                style={{
                  background: 'linear-gradient(135deg, #00D9FF, #7B61FF)',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '10px 18px',
                  color: '#fff',
                  fontSize: '11px',
                  fontFamily: 'var(--font-body)',
                  fontWeight: 600,
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  boxShadow: '0 0 20px rgba(0,217,255,0.25)',
                  whiteSpace: 'nowrap',
                }}
              >
                LAUNCH DEMO
              </motion.button>
            )}

            {isMobile && (
              <button
                data-testid="navbar-hamburger"
                onClick={() => setOpen((p) => !p)}
                aria-label="Toggle menu"
                style={{
                  background: 'rgba(var(--c-text-rgb), 0.06)',
                  border: '1px solid var(--border-primary)',
                  borderRadius: '10px',
                  width: '38px',
                  height: '38px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: 'var(--primary)',
                }}
              >
                {open ? <X size={18} /> : <Menu size={18} />}
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile menu sheet */}
      <AnimatePresence>
        {open && isMobile && (
          <motion.div
            data-testid="navbar-mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{
              position: 'fixed',
              inset: '64px 0 0 0',
              background: 'rgba(var(--bg-page-rgb), 0.98)',
              backdropFilter: 'blur(24px)',
              zIndex: 999,
              padding: '32px 24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
              overflowY: 'auto',
            }}
          >
            {NAV_LINKS.map(({ label, id }, i) => (
              <motion.button
                key={label}
                data-testid={`mobile-nav-link-${label.toLowerCase().replace(' ', '-')}`}
                initial={{ x: 40, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.05 + i * 0.05, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => scrollTo(id)}
                style={{
                  background: 'rgba(var(--c-text-rgb), 0.04)',
                  border: '1px solid var(--border-primary)',
                  borderRadius: '12px',
                  padding: '18px 20px',
                  color: 'var(--c-text)',
                  fontSize: '16px',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 600,
                  cursor: 'pointer',
                  textAlign: 'left',
                  letterSpacing: '0.5px',
                }}
              >
                {label}
              </motion.button>
            ))}
            <motion.button
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.4 }}
              data-testid="mobile-launch-demo-btn"
              onClick={() => scrollTo('city-pulse')}
              style={{
                marginTop: '20px',
                background: 'linear-gradient(135deg, #00D9FF, #7B61FF)',
                border: 'none',
                borderRadius: '12px',
                padding: '16px',
                color: '#fff',
                fontSize: '13px',
                fontFamily: 'var(--font-body)',
                fontWeight: 600,
                letterSpacing: '2px',
                textTransform: 'uppercase',
                cursor: 'pointer',
                boxShadow: '0 0 24px rgba(0,217,255,0.3)',
              }}
            >
              LAUNCH LIVE DEMO
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
