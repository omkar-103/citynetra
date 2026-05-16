import { useEffect, useRef } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CityPulse from './components/CityPulse';
import CommutePredictor from './components/CommutePredictor';
import DigitalTwin from './components/DigitalTwin';
import FloodIntelligence from './components/FloodIntelligence';
import CommunityFeed from './components/CommunityFeed';
import SustainabilityDashboard from './components/SustainabilityDashboard';
import AppShowcase from './components/AppShowcase';

function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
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
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}

function Footer() {
  return (
    <footer
      data-testid="footer"
      style={{
        background: '#020817',
        borderTop: '1px solid rgba(0,217,255,0.1)',
        padding: '60px 24px 32px',
      }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '40px', marginBottom: '48px' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 700, color: '#00D9FF', marginBottom: '12px' }}>
              CITY<span style={{ animation: 'logo-pulse 2s infinite' }}>◈</span>NETRA
            </div>
            <p style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'var(--font-body)', fontSize: '13px', lineHeight: 1.6, maxWidth: '280px' }}>
              Mumbai&apos;s AI nervous system. Predicting urban disruptions before they happen.
            </p>
          </div>
          {[
            { title: 'Platform', links: ['City Pulse', 'AI Predictor', 'Digital Twin', 'Flood Intel'] },
            { title: 'Technology', links: ['AI Engine', 'Sensor Network', 'Data Pipeline', 'API Access'] },
            { title: 'About', links: ['Our Mission', 'Team', 'Press Kit', 'Contact'] },
          ].map(col => (
            <div key={col.title}>
              <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', letterSpacing: '2px', textTransform: 'uppercase', fontFamily: 'var(--font-body)', marginBottom: '16px' }}>{col.title}</div>
              {col.links.map(link => (
                <div
                  key={link}
                  style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', fontFamily: 'var(--font-body)', marginBottom: '8px', cursor: 'pointer', transition: 'color 200ms' }}
                  onMouseEnter={e => e.target.style.color = '#00D9FF'}
                  onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.5)'}
                >{link}</div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.25)', fontFamily: 'var(--font-body)' }}>© 2027 CityNetra. Built for Mumbai&apos;s future.</span>
          <div style={{ display: 'flex', gap: '12px' }}>
            {['TW', 'GH', 'LI', 'YT'].map(icon => (
              <div
                key={icon}
                style={{
                  width: '32px', height: '32px', borderRadius: '8px',
                  border: '1px solid rgba(0,217,255,0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '10px', color: 'rgba(255,255,255,0.4)',
                  fontFamily: 'var(--font-body)', cursor: 'pointer',
                  transition: 'all 200ms',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(0,217,255,0.5)'; e.currentTarget.style.color = '#00D9FF'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(0,217,255,0.15)'; e.currentTarget.style.color = 'rgba(255,255,255,0.4)'; }}
              >{icon}</div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <div style={{ background: '#020817', minHeight: '100vh' }}>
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

export default App;
