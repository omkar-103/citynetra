import { useEffect, useRef, useState } from 'react';
import './App.css';
import { ThemeProvider } from './hooks/useTheme';
import { useViewport } from './hooks/useViewport';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CityPulse from './components/CityPulse';
import CommutePredictor from './components/CommutePredictor';
import DigitalTwin from './components/DigitalTwin';
import FloodIntelligence from './components/FloodIntelligence';
import CommunityFeed from './components/CommunityFeed';
import SustainabilityDashboard from './components/SustainabilityDashboard';
import AppShowcase from './components/AppShowcase';
import { Activity, Droplets, Wind, Zap } from 'lucide-react';

function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const { isDesktop } = useViewport();

  useEffect(() => {
    if (!isDesktop) return;
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;
    let animId;

    const handleMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.left = `${mouseX}px`;
        dotRef.current.style.top = `${mouseY}px`;
      }
    };

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.left = `${ringX}px`;
        ringRef.current.style.top = `${ringY}px`;
      }
      animId = requestAnimationFrame(animateRing);
    };

    window.addEventListener('mousemove', handleMove);
    animId = requestAnimationFrame(animateRing);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      cancelAnimationFrame(animId);
    };
  }, [isDesktop]);

  if (!isDesktop) return null;
  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}

function CityHealthWidget() {
  const [data, setData] = useState({ score: 94, flow: 23, air: 142, alerts: 8 });
  useEffect(() => {
    const t = setInterval(() => {
      setData({
        score: Math.round(88 + Math.random() * 8),
        flow: Math.round(20 + Math.random() * 10),
        air: Math.round(130 + Math.random() * 25),
        alerts: Math.round(6 + Math.random() * 5),
      });
    }, 3500);
    return () => clearInterval(t);
  }, []);

  const items = [
    { Icon: Activity, label: 'Health Index', value: `${data.score}%`, color: 'var(--success)' },
    { Icon: Zap, label: 'Avg Flow', value: `${data.flow} km/h`, color: 'var(--primary)' },
    { Icon: Wind, label: 'Air Quality', value: data.air, color: 'var(--accent)' },
    { Icon: Droplets, label: 'Active Alerts', value: data.alerts, color: 'var(--danger)' },
  ];

  return (
    <div
      data-testid="footer-city-health-widget"
      style={{
        background: 'rgba(var(--c-text-rgb), 0.04)',
        border: '1px solid var(--border-primary)',
        borderRadius: '16px',
        padding: '20px',
        backdropFilter: 'blur(20px)',
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '12px',
      }}
      className="rsp-grid-4col"
    >
      {items.map(({ Icon, label, value, color }) => (
        <div key={label} style={{ textAlign: 'left' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
            <Icon size={11} color={color} />
            <span style={{ fontSize: '10px', color: 'rgba(var(--c-text-rgb), 0.4)', fontFamily: 'var(--font-body)', letterSpacing: '1.5px', textTransform: 'uppercase' }}>{label}</span>
          </div>
          <div style={{ fontSize: '18px', fontFamily: 'var(--font-display)', fontWeight: 700, color }}>{value}</div>
        </div>
      ))}
    </div>
  );
}

function Footer() {
  return (
    <footer
      data-testid="footer"
      style={{
        background: 'var(--bg-page)',
        borderTop: '1px solid var(--border-primary)',
        padding: '64px 24px 32px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Animated grid background */}
      <div
        aria-hidden="true"
        className="hero-grid"
        style={{ position: 'absolute', inset: 0, opacity: 0.35, pointerEvents: 'none' }}
      >
        <div className="grid-inner" />
      </div>

      <div style={{ maxWidth: '1400px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Live City Health Widget */}
        <CityHealthWidget />

        {/* Link columns */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr',
            gap: '40px',
            margin: '40px 0',
          }}
          className="rsp-grid-4col"
        >
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 700, color: 'var(--primary)', marginBottom: '12px' }}>
              CITY<span className="logo-pulse">◈</span>NETRA
            </div>
            <p style={{ color: 'rgba(var(--c-text-rgb), 0.45)', fontFamily: 'var(--font-body)', fontSize: '13px', lineHeight: 1.6, maxWidth: '280px' }}>
              Mumbai&apos;s AI nervous system. Predicting urban disruptions before they happen.
            </p>
          </div>
          {[
            { title: 'Platform', links: ['City Pulse', 'AI Predictor', 'Digital Twin', 'Flood Intel'] },
            { title: 'Technology', links: ['AI Engine', 'Sensor Network', 'Data Pipeline', 'API Access'] },
            { title: 'About', links: ['Our Mission', 'Team', 'Press Kit', 'Contact'] },
          ].map((col) => (
            <div key={col.title}>
              <div
                style={{
                  fontSize: '11px',
                  color: 'rgba(var(--c-text-rgb), 0.35)',
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                  fontFamily: 'var(--font-body)',
                  marginBottom: '16px',
                }}
              >
                {col.title}
              </div>
              {col.links.map((link) => (
                <div
                  key={link}
                  data-testid={`footer-link-${link.toLowerCase().replace(/\s+/g, '-')}`}
                  style={{
                    fontSize: '13px',
                    color: 'rgba(var(--c-text-rgb), 0.55)',
                    fontFamily: 'var(--font-body)',
                    marginBottom: '8px',
                    cursor: 'pointer',
                    transition: 'color 200ms',
                  }}
                  onMouseEnter={(e) => (e.target.style.color = 'var(--primary)')}
                  onMouseLeave={(e) => (e.target.style.color = 'rgba(var(--c-text-rgb), 0.55)')}
                >
                  {link}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(var(--c-text-rgb), 0.08)',
            paddingTop: '24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px',
          }}
          className="rsp-flex-col"
        >
          <span style={{ fontSize: '12px', color: 'rgba(var(--c-text-rgb), 0.3)', fontFamily: 'var(--font-body)' }}>
            © 2027 CityNetra. Built for Mumbai&apos;s future.
          </span>
          <div style={{ display: 'flex', gap: '12px' }}>
            {['TW', 'GH', 'LI', 'YT'].map((icon) => (
              <div
                key={icon}
                data-testid={`footer-social-${icon.toLowerCase()}`}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  border: '1px solid var(--border-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '10px',
                  color: 'rgba(var(--c-text-rgb), 0.45)',
                  fontFamily: 'var(--font-body)',
                  cursor: 'pointer',
                  transition: 'all 200ms',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-primary-hi)';
                  e.currentTarget.style.color = 'var(--primary)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-primary)';
                  e.currentTarget.style.color = 'rgba(var(--c-text-rgb), 0.45)';
                }}
              >
                {icon}
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function AppInner() {
  return (
    <div style={{ background: 'var(--bg-page)', minHeight: '100vh', color: 'var(--c-text)' }}>
      <CustomCursor />
      <Navbar />
      <Hero />
      <CityPulse />
      <CommutePredictor />
      <DigitalTwin />
      <FloodIntelligence />
      <CommunityFeed />
      <SustainabilityDashboard />
      <AppShowcase />
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppInner />
    </ThemeProvider>
  );
}
