import { useEffect, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ChevronDown, Zap, Activity, Clock } from 'lucide-react';
import { useViewport } from '../hooks/useViewport';

function MumbaiSkyline() {
  return (
    <svg
      viewBox="0 0 1440 320"
      xmlns="http://www.w3.org/2000/svg"
      style={{ position: 'absolute', bottom: 0, width: '100%', opacity: 0.22 }}
      preserveAspectRatio="xMidYMax meet"
    >
      {/* South Mumbai buildings - left */}
      <g stroke="#00D9FF" fill="none">
        <rect x="10" y="240" width="22" height="80" strokeWidth="1"/>
        <rect x="40" y="210" width="18" height="110" strokeWidth="1"/>
        <rect x="68" y="190" width="28" height="130" strokeWidth="1"/>
        <rect x="106" y="160" width="35" height="160" strokeWidth="1.2"/>
        <rect x="112" y="148" width="22" height="12" strokeWidth="1"/>
        <rect x="152" y="140" width="40" height="180" strokeWidth="1.5"/>
        <line x1="172" y1="140" x2="172" y2="120" strokeWidth="1.5"/>
        <rect x="202" y="170" width="26" height="150" strokeWidth="1"/>
        <rect x="238" y="155" width="38" height="165" strokeWidth="1.2"/>
        <rect x="244" y="143" width="24" height="12" strokeWidth="1"/>
        <rect x="286" y="145" width="45" height="175" strokeWidth="1.5"/>
        <line x1="308" y1="145" x2="308" y2="125" strokeWidth="2"/>
        <rect x="340" y="165" width="30" height="155" strokeWidth="1"/>
        <rect x="380" y="175" width="25" height="145" strokeWidth="1"/>
        <rect x="414" y="190" width="32" height="130" strokeWidth="1"/>
        <rect x="456" y="200" width="20" height="120" strokeWidth="1"/>
      </g>

      {/* Water surface */}
      <line x1="480" y1="305" x2="960" y2="305" stroke="#00D9FF" strokeWidth="1.5" opacity="0.6"/>
      <line x1="490" y1="310" x2="950" y2="310" stroke="#00D9FF" strokeWidth="0.8" opacity="0.3"/>

      {/* Bandra-Worli Sea Link */}
      <g stroke="#00D9FF" fill="none">
        {/* Road deck */}
        <line x1="520" y1="290" x2="920" y2="290" strokeWidth="3"/>
        {/* Tower 1 - left */}
        <line x1="630" y1="290" x2="630" y2="120" strokeWidth="3.5"/>
        <line x1="616" y1="130" x2="644" y2="130" strokeWidth="2.5"/>
        <line x1="618" y1="145" x2="642" y2="145" strokeWidth="1.5"/>
        {/* Tower 2 - right */}
        <line x1="810" y1="290" x2="810" y2="120" strokeWidth="3.5"/>
        <line x1="796" y1="130" x2="824" y2="130" strokeWidth="2.5"/>
        <line x1="798" y1="145" x2="822" y2="145" strokeWidth="1.5"/>
        {/* Cable stays tower 1 - left side */}
        <line x1="630" y1="120" x2="520" y2="290" strokeWidth="1"/>
        <line x1="630" y1="120" x2="550" y2="290" strokeWidth="0.8"/>
        <line x1="630" y1="120" x2="580" y2="290" strokeWidth="0.8"/>
        <line x1="630" y1="120" x2="610" y2="290" strokeWidth="0.7"/>
        {/* Cable stays tower 1 - right side */}
        <line x1="630" y1="120" x2="660" y2="290" strokeWidth="0.7"/>
        <line x1="630" y1="120" x2="700" y2="290" strokeWidth="0.8"/>
        <line x1="630" y1="120" x2="730" y2="290" strokeWidth="0.8"/>
        {/* Cable stays tower 2 - left side */}
        <line x1="810" y1="120" x2="710" y2="290" strokeWidth="0.8"/>
        <line x1="810" y1="120" x2="760" y2="290" strokeWidth="0.8"/>
        <line x1="810" y1="120" x2="790" y2="290" strokeWidth="0.7"/>
        {/* Cable stays tower 2 - right side */}
        <line x1="810" y1="120" x2="840" y2="290" strokeWidth="0.7"/>
        <line x1="810" y1="120" x2="870" y2="290" strokeWidth="0.8"/>
        <line x1="810" y1="120" x2="900" y2="290" strokeWidth="0.8"/>
        <line x1="810" y1="120" x2="920" y2="290" strokeWidth="1"/>
      </g>

      {/* Bandra / right side buildings */}
      <g stroke="#00D9FF" fill="none">
        <rect x="966" y="200" width="22" height="120" strokeWidth="1"/>
        <rect x="998" y="180" width="30" height="140" strokeWidth="1"/>
        <rect x="1038" y="155" width="38" height="165" strokeWidth="1.2"/>
        <rect x="1044" y="143" width="24" height="12" strokeWidth="1"/>
        <rect x="1086" y="145" width="45" height="175" strokeWidth="1.5"/>
        <line x1="1108" y1="145" x2="1108" y2="120" strokeWidth="2"/>
        <rect x="1140" y="170" width="28" height="150" strokeWidth="1"/>
        <rect x="1178" y="185" width="32" height="135" strokeWidth="1"/>
        <rect x="1220" y="175" width="40" height="145" strokeWidth="1.2"/>
        <rect x="1270" y="190" width="25" height="130" strokeWidth="1"/>
        <rect x="1305" y="200" width="30" height="120" strokeWidth="1"/>
        <rect x="1345" y="220" width="22" height="100" strokeWidth="1"/>
        <rect x="1378" y="235" width="18" height="85" strokeWidth="1"/>
        <rect x="1406" y="245" width="20" height="75" strokeWidth="1"/>
      </g>

      {/* Ground fill below buildings */}
      <rect x="0" y="318" width="1440" height="2" fill="#00D9FF" opacity="0.4"/>
    </svg>
  );
}

export default function Hero() {
  const particlesRef = useRef([]);
  const containerRef = useRef(null);
  const { isMobile, isTablet } = useViewport();
  const RAIN_COUNT = isMobile ? 40 : isTablet ? 80 : 120;
  const PARTICLE_COUNT = isMobile ? 18 : isTablet ? 40 : 60;

  const rainParticles = useMemo(() => (
    Array.from({ length: RAIN_COUNT }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      height: 12 + Math.random() * 8,
      duration: 0.6 + Math.random() * 0.8,
      delay: Math.random() * 2,
      opacity: 0.2 + Math.random() * 0.3,
    }))
  ), [RAIN_COUNT]);

  const floatingParticles = useMemo(() => (
    Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 2 + Math.random() * 2,
      color: Math.random() > 0.5 ? '#00D9FF' : '#7B61FF',
    }))
  ), [PARTICLE_COUNT]);

  useEffect(() => {
    particlesRef.current.forEach((el, i) => {
      if (!el) return;
      gsap.to(el, {
        x: `random(-60, 60)`,
        y: `random(-60, 60)`,
        opacity: `random(0.1, 0.7)`,
        duration: 3 + Math.random() * 5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: Math.random() * 3,
      });
    });
  }, []);

  const statVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({ opacity: 1, y: 0, transition: { delay: 0.8 + i * 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] } }),
  };

  return (
    <section
      ref={containerRef}
      data-testid="hero-section"
      style={{ height: '100vh', overflow: 'hidden', position: 'relative', background: 'linear-gradient(180deg, var(--bg-page) 0%, var(--bg-deep) 100%)' }}
    >
      {/* Animated grid */}
      <div className="hero-grid" style={{ position: 'absolute', inset: 0, zIndex: 1, overflow: 'hidden' }}>
        <div className="grid-inner" />
      </div>

      {/* Rain particles */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 2, overflow: 'hidden', pointerEvents: 'none' }}>
        {rainParticles.map(p => (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              left: `${p.left}%`,
              top: '-20px',
              width: '1px',
              height: `${p.height}px`,
              background: `rgba(0,217,255,${p.opacity})`,
              animation: `rain-fall ${p.duration}s linear ${p.delay}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Mumbai skyline */}
      <div style={{ position: 'absolute', bottom: 0, width: '100%', zIndex: 3 }}>
        <MumbaiSkyline />
      </div>

      {/* GSAP floating particles */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 4, pointerEvents: 'none' }}>
        {floatingParticles.map((p, i) => (
          <div
            key={p.id}
            ref={el => particlesRef.current[i] = el}
            style={{
              position: 'absolute',
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              borderRadius: '50%',
              background: p.color,
              opacity: 0.3,
              boxShadow: `0 0 6px ${p.color}`,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 5, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', textAlign: 'center', padding: '0 24px' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div
            style={{
              fontSize: '11px',
              fontFamily: 'var(--font-body)',
              color: '#00D9FF',
              letterSpacing: '4px',
              textTransform: 'uppercase',
              marginBottom: '20px',
              opacity: 0.8,
            }}
          >
            Mumbai AI Command Center — 2027
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 'clamp(48px, 7vw, 96px)',
            lineHeight: 1.0,
            margin: '0 0 8px 0',
            letterSpacing: '-2px',
          }}
        >
          <span style={{ color: 'var(--c-text)' }}>Predict Mumbai</span>
          <br />
          <span style={{ background: 'linear-gradient(90deg, #00D9FF, #7B61FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            Before It Reacts
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '18px',
            color: 'rgba(var(--c-text-rgb),0.65)',
            maxWidth: '600px',
            lineHeight: 1.6,
            margin: '20px 0 40px',
          }}
        >
          AI-powered urban intelligence that predicts congestion, flooding, crowd density, and commute disruptions before they affect your city.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}
        >
          <motion.button
            data-testid="hero-cta-primary"
            whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(0,217,255,0.4)' }}
            whileTap={{ scale: 0.98 }}
            onClick={() => document.getElementById('city-pulse')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              background: 'linear-gradient(135deg, #00D9FF, #7B61FF)',
              border: 'none',
              borderRadius: '10px',
              padding: '14px 32px',
              color: '#fff',
              fontSize: '15px',
              fontFamily: 'var(--font-body)',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Explore City Intelligence
          </motion.button>

          <motion.button
            data-testid="hero-cta-secondary"
            whileHover={{ scale: 1.04, borderColor: 'rgba(0,217,255,0.8)', boxShadow: '0 0 20px rgba(0,217,255,0.2)' }}
            whileTap={{ scale: 0.98 }}
            style={{
              background: 'transparent',
              border: '1px solid rgba(0,217,255,0.4)',
              borderRadius: '10px',
              padding: '14px 32px',
              color: 'var(--c-text)',
              fontSize: '15px',
              fontFamily: 'var(--font-body)',
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'border-color 300ms, box-shadow 300ms',
            }}
          >
            Watch System Demo
          </motion.button>
        </motion.div>
      </div>

      {/* Floating stat widgets */}
      <motion.div
        data-testid="stat-live-alerts"
        custom={0}
        initial="hidden"
        animate="visible"
        variants={statVariants}
        className="rsp-hide-mobile"
        style={{
          position: 'absolute',
          top: '22%',
          left: '5%',
          zIndex: 6,
          background: 'rgba(var(--c-text-rgb),0.06)',
          border: '1px solid rgba(0,217,255,0.15)',
          borderRadius: '16px',
          backdropFilter: 'blur(20px)',
          padding: '16px 20px',
          minWidth: '140px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#FF4D6D', animation: 'pulse-dot 2s infinite' }} />
          <span style={{ fontSize: '10px', color: 'rgba(var(--c-text-rgb),0.5)', fontFamily: 'var(--font-body)', letterSpacing: '2px', textTransform: 'uppercase' }}>LIVE ALERTS</span>
        </div>
        <div style={{ fontSize: '36px', fontFamily: 'var(--font-display)', fontWeight: 700, color: '#FF4D6D', lineHeight: 1 }}>24</div>
        <div style={{ fontSize: '11px', color: 'rgba(var(--c-text-rgb),0.4)', marginTop: '4px', fontFamily: 'var(--font-body)' }}>Active zones</div>
      </motion.div>

      <motion.div
        data-testid="stat-city-health"
        custom={1}
        initial="hidden"
        animate="visible"
        variants={statVariants}
        className="rsp-hide-mobile"
        style={{
          position: 'absolute',
          top: '22%',
          right: '5%',
          zIndex: 6,
          background: 'rgba(var(--c-text-rgb),0.06)',
          border: '1px solid rgba(0,217,255,0.15)',
          borderRadius: '16px',
          backdropFilter: 'blur(20px)',
          padding: '16px 20px',
          minWidth: '140px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <Activity size={10} color="#00E676" />
          <span style={{ fontSize: '10px', color: 'rgba(var(--c-text-rgb),0.5)', fontFamily: 'var(--font-body)', letterSpacing: '2px', textTransform: 'uppercase' }}>CITY HEALTH</span>
        </div>
        <div style={{ fontSize: '36px', fontFamily: 'var(--font-display)', fontWeight: 700, color: '#00E676', lineHeight: 1 }}>94%</div>
        <div style={{ height: '4px', background: 'rgba(var(--c-text-rgb),0.1)', borderRadius: '2px', marginTop: '8px', overflow: 'hidden' }}>
          <div style={{ width: '94%', height: '100%', background: 'linear-gradient(90deg, #00E676, #00D9FF)', borderRadius: '2px' }} />
        </div>
      </motion.div>

      <motion.div
        data-testid="stat-commute-saved"
        custom={2}
        initial="hidden"
        animate="visible"
        variants={statVariants}
        className="rsp-hide-mobile"
        style={{
          position: 'absolute',
          bottom: '18%',
          right: '5%',
          zIndex: 6,
          background: 'rgba(var(--c-text-rgb),0.06)',
          border: '1px solid rgba(0,217,255,0.15)',
          borderRadius: '16px',
          backdropFilter: 'blur(20px)',
          padding: '16px 20px',
          minWidth: '140px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <Clock size={10} color="#00D9FF" />
          <span style={{ fontSize: '10px', color: 'rgba(var(--c-text-rgb),0.5)', fontFamily: 'var(--font-body)', letterSpacing: '2px', textTransform: 'uppercase' }}>COMMUTE SAVED</span>
        </div>
        <div style={{ fontSize: '36px', fontFamily: 'var(--font-display)', fontWeight: 700, color: '#00D9FF', lineHeight: 1 }}>34 min</div>
        <div style={{ fontSize: '11px', color: '#00E676', marginTop: '4px', fontFamily: 'var(--font-body)' }}>per commuter avg</div>
      </motion.div>

      {/* Scroll indicator */}
      <div
        data-testid="scroll-indicator"
        style={{ position: 'absolute', bottom: '32px', left: '50%', transform: 'translateX(-50%)', zIndex: 6, animation: 'bounce-y 1.2s ease-in-out infinite' }}
      >
        <ChevronDown size={24} color="rgba(0,217,255,0.6)" />
      </div>
    </section>
  );
}
