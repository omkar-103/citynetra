import { motion } from 'framer-motion';

const PHONE_DATA = [
  {
    rotation: -6,
    delay: 0,
    title: 'AI Alert',
    screenBg: 'var(--bg-page)',
    screen: (
      <div style={{ padding: '12px', height: '100%', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {/* Status bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '9px', color: 'rgba(var(--c-text-rgb),0.4)', fontFamily: 'var(--font-body)', marginBottom: '4px' }}>
          <span>9:41</span>
          <span>CityNetra</span>
          <span>●●●</span>
        </div>
        {/* Notification banner */}
        <div style={{ background: 'rgba(255,77,109,0.15)', border: '1px solid rgba(255,77,109,0.4)', borderRadius: '10px', padding: '10px', marginBottom: '4px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#FF4D6D', animation: 'pulse-dot 1.5s infinite' }} />
            <span style={{ fontSize: '9px', color: '#FF4D6D', fontFamily: 'var(--font-body)', fontWeight: 700, letterSpacing: '1px' }}>FLOOD ALERT</span>
          </div>
          <div style={{ fontSize: '10px', color: 'white', fontFamily: 'var(--font-display)', fontWeight: 600, marginBottom: '2px' }}>Hindmata Underpass</div>
          <div style={{ fontSize: '9px', color: 'rgba(var(--c-text-rgb),0.55)', fontFamily: 'var(--font-body)', lineHeight: 1.4 }}>Water level 32cm above normal. Closure expected in 20 min.</div>
          <div style={{ fontSize: '9px', color: '#FF4D6D', fontFamily: 'var(--font-body)', marginTop: '4px' }}>Predicted 47 min before impact</div>
        </div>
        {/* Quick stats row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
          {[{ label: 'Risk', val: '82/100', color: '#FF4D6D' }, { label: 'Zones', val: '5 active', color: '#FFAA00' }].map(s => (
            <div key={s.label} style={{ background: 'rgba(var(--c-text-rgb),0.04)', borderRadius: '6px', padding: '6px 8px', textAlign: 'center' }}>
              <div style={{ fontSize: '13px', fontFamily: 'var(--font-display)', fontWeight: 700, color: s.color }}>{s.val}</div>
              <div style={{ fontSize: '8px', color: 'rgba(var(--c-text-rgb),0.35)', fontFamily: 'var(--font-body)' }}>{s.label}</div>
            </div>
          ))}
        </div>
        {/* Alert list */}
        {['BKC Junction · CONGESTION', 'Andheri Station · CROWD', 'Western Line · DELAY'].map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '5px 0', borderBottom: '1px solid rgba(var(--c-text-rgb),0.04)' }}>
            <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: ['#FFAA00','#7B61FF','#00D9FF'][i], flexShrink: 0 }} />
            <span style={{ fontSize: '9px', color: 'rgba(var(--c-text-rgb),0.55)', fontFamily: 'var(--font-body)' }}>{item}</span>
          </div>
        ))}
      </div>
    ),
    glowColor: 'rgba(255,77,109,0.25)',
    label: 'AI Alert Notifications',
  },
  {
    rotation: 0,
    delay: 0.2,
    title: 'Live Map',
    screenBg: '#020c1a',
    screen: (
      <div style={{ height: '100%', position: 'relative', overflow: 'hidden' }}>
        {/* Simulated dark map */}
        <div style={{ position: 'absolute', inset: 0, background: '#020c1a' }}>
          {/* Grid lines */}
          {[0.2, 0.4, 0.6, 0.8].map(f => (
            <div key={`h${f}`} style={{ position: 'absolute', left: 0, right: 0, top: `${f * 100}%`, height: '1px', background: 'rgba(var(--c-text-rgb),0.04)' }} />
          ))}
          {[0.25, 0.5, 0.75].map(f => (
            <div key={`v${f}`} style={{ position: 'absolute', top: 0, bottom: 0, left: `${f * 100}%`, width: '1px', background: 'rgba(var(--c-text-rgb),0.04)' }} />
          ))}
          {/* Western Express - vertical cyan line */}
          <div style={{ position: 'absolute', left: '38%', top: 0, bottom: 0, width: '2px', background: 'linear-gradient(180deg, #00D9FF88, #00D9FF44)', boxShadow: '0 0 6px #00D9FF' }} />
          {/* Eastern Express - violet */}
          <div style={{ position: 'absolute', left: '65%', top: 0, bottom: 0, width: '2px', background: 'linear-gradient(180deg, #7B61FF88, #7B61FF44)', boxShadow: '0 0 6px #7B61FF' }} />
          {/* Horizontal road */}
          <div style={{ position: 'absolute', top: '42%', left: 0, right: 0, height: '2px', background: 'rgba(0,217,255,0.4)', boxShadow: '0 0 4px #00D9FF55' }} />
          {/* Congestion zone BKC */}
          <div style={{ position: 'absolute', left: '40%', top: '35%', width: '30px', height: '30px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,77,109,0.4) 0%, transparent 70%)' }} />
          {/* Pulse markers */}
          {[
            { left: '38%', top: '20%', color: '#FFAA00' },
            { left: '38%', top: '55%', color: '#FF4D6D' },
            { left: '65%', top: '40%', color: '#00D9FF' },
            { left: '20%', top: '68%', color: '#00E676' },
          ].map((m, i) => (
            <div key={i} style={{ position: 'absolute', left: m.left, top: m.top, transform: 'translate(-50%,-50%)' }}>
              <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: `${m.color}33`, animation: 'marker-pulse 2s ease-out infinite', animationDelay: `${i * 0.4}s` }} />
              <div style={{ position: 'absolute', top: '4px', left: '4px', width: '8px', height: '8px', borderRadius: '50%', background: m.color, boxShadow: `0 0 6px ${m.color}` }} />
            </div>
          ))}
          {/* HUD overlay */}
          <div style={{ position: 'absolute', top: '8px', left: '8px', background: 'rgba(var(--bg-page-rgb),0.85)', borderRadius: '5px', padding: '4px 7px', border: '1px solid rgba(0,217,255,0.2)' }}>
            <div style={{ fontSize: '8px', color: '#00D9FF', fontFamily: 'var(--font-body)', fontWeight: 600, letterSpacing: '1px' }}>LIVE · MUMBAI</div>
          </div>
          {/* Bottom stats */}
          <div style={{ position: 'absolute', bottom: '8px', left: '8px', right: '8px', display: 'flex', gap: '4px' }}>
            {['8 Alerts', '23 km/h', '248k Vehicles'].map(s => (
              <div key={s} style={{ flex: 1, background: 'rgba(var(--bg-page-rgb),0.9)', borderRadius: '4px', padding: '3px 4px', textAlign: 'center', border: '1px solid rgba(0,217,255,0.15)' }}>
                <div style={{ fontSize: '8px', color: 'rgba(var(--c-text-rgb),0.6)', fontFamily: 'var(--font-body)' }}>{s}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    glowColor: 'rgba(0,217,255,0.25)',
    label: 'Congestion Live Map',
  },
  {
    rotation: 6,
    delay: 0.4,
    title: 'Emergency',
    screenBg: '#0a020a',
    screen: (
      <div style={{ padding: '12px', height: '100%', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {/* Status bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '9px', color: 'rgba(var(--c-text-rgb),0.35)', fontFamily: 'var(--font-body)' }}>
          <span>9:41</span>
          <span style={{ color: '#FF4D6D', fontWeight: 700 }}>EMERGENCY</span>
          <span>●●●</span>
        </div>
        {/* Red alert banner */}
        <div style={{ background: 'rgba(255,77,109,0.2)', border: '1px solid rgba(255,77,109,0.6)', borderRadius: '10px', padding: '10px', textAlign: 'center', animation: 'border-glow 2s ease-in-out infinite' }}>
          <div style={{ fontSize: '18px', marginBottom: '2px' }}>⚠</div>
          <div style={{ fontSize: '12px', fontFamily: 'var(--font-display)', fontWeight: 700, color: '#FF4D6D', letterSpacing: '1px' }}>FLOOD WARNING</div>
          <div style={{ fontSize: '9px', color: 'rgba(var(--c-text-rgb),0.6)', fontFamily: 'var(--font-body)', marginTop: '2px' }}>Kurla Low-lying Zone</div>
          <div style={{ fontSize: '9px', color: '#FF4D6D', fontFamily: 'var(--font-body)' }}>41cm — closure imminent</div>
        </div>
        {/* Safe route */}
        <div style={{ background: 'rgba(0,230,118,0.08)', border: '1px solid rgba(0,230,118,0.25)', borderRadius: '8px', padding: '8px' }}>
          <div style={{ fontSize: '9px', color: '#00E676', fontFamily: 'var(--font-body)', fontWeight: 700, marginBottom: '4px' }}>AI SAFE ROUTE ACTIVE</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            {['Sion', '→', 'LBS Marg', '→', 'CST'].map((s, i) => (
              <span key={i} style={{ fontSize: '9px', color: s === '→' ? 'rgba(var(--c-text-rgb),0.3)' : 'rgba(var(--c-text-rgb),0.65)', fontFamily: 'var(--font-body)' }}>{s}</span>
            ))}
          </div>
          <div style={{ fontSize: '9px', color: 'rgba(var(--c-text-rgb),0.35)', fontFamily: 'var(--font-body)', marginTop: '3px' }}>+9 min · 100% flood-free</div>
        </div>
        {/* Emergency contacts */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '5px', marginTop: 'auto' }}>
          {[{ label: 'Police', color: '#7B61FF' }, { label: 'NDRF', color: '#FF4D6D' }, { label: 'BMC', color: '#00D9FF' }].map(c => (
            <div key={c.label} style={{ background: `${c.color}15`, border: `1px solid ${c.color}33`, borderRadius: '6px', padding: '6px 4px', textAlign: 'center' }}>
              <div style={{ fontSize: '9px', color: c.color, fontFamily: 'var(--font-body)', fontWeight: 600 }}>{c.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    glowColor: 'rgba(255,77,109,0.25)',
    label: 'Flood Warning & Response',
  },
];

function IPhoneFrame({ data }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, delay: data.delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8, scale: 1.02 }}
      style={{
        transform: `rotate(${data.rotation}deg)`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '16px',
      }}
    >
      {/* Phone frame */}
      <div
        data-testid={`iphone-frame-${data.rotation}`}
        style={{
          width: '200px',
          height: '420px',
          background: 'linear-gradient(145deg, #2d2d2d 0%, #1a1a1a 50%, #222 100%)',
          borderRadius: '44px',
          border: '2px solid #383838',
          boxShadow: `0 30px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(var(--c-text-rgb),0.08), 0 0 40px ${data.glowColor}`,
          padding: '10px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Side buttons (decorative) */}
        <div style={{ position: 'absolute', left: '-4px', top: '80px', width: '3px', height: '28px', background: '#333', borderRadius: '2px 0 0 2px' }} />
        <div style={{ position: 'absolute', left: '-4px', top: '116px', width: '3px', height: '44px', background: '#333', borderRadius: '2px 0 0 2px' }} />
        <div style={{ position: 'absolute', right: '-4px', top: '100px', width: '3px', height: '56px', background: '#333', borderRadius: '0 2px 2px 0' }} />

        {/* Screen */}
        <div style={{
          width: '100%',
          height: '100%',
          background: data.screenBg,
          borderRadius: '36px',
          overflow: 'hidden',
          position: 'relative',
        }}>
          {/* Dynamic Island */}
          <div style={{
            position: 'absolute',
            top: '10px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '72px',
            height: '20px',
            background: '#0a0a0a',
            borderRadius: '12px',
            zIndex: 10,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
          }}>
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#1a1a1a', border: '1px solid #333' }} />
            <div style={{ width: '3px', height: '3px', borderRadius: '50%', background: '#333' }} />
          </div>

          {/* Screen content (with top padding for island) */}
          <div style={{ paddingTop: '38px', height: '100%', overflow: 'hidden' }}>
            {data.screen}
          </div>

          {/* Home indicator */}
          <div style={{
            position: 'absolute',
            bottom: '6px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '60px',
            height: '4px',
            background: 'rgba(var(--c-text-rgb),0.18)',
            borderRadius: '2px',
          }} />
        </div>
      </div>

      {/* Label */}
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '12px', color: 'rgba(var(--c-text-rgb),0.6)', fontFamily: 'var(--font-body)', letterSpacing: '0.5px' }}>
          {data.label}
        </div>
      </div>
    </motion.div>
  );
}

export default function AppShowcase() {
  return (
    <section
      id="app-showcase"
      data-testid="app-showcase-section"
      className="rsp-section"
      style={{
        background: 'linear-gradient(180deg, var(--bg-page) 0%, var(--bg-deep) 50%, var(--bg-page) 100%)',
        padding: '100px 24px',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ textAlign: 'center', marginBottom: '80px' }}
        >
          <div style={{ fontSize: '11px', color: '#00D9FF', letterSpacing: '4px', textTransform: 'uppercase', fontFamily: 'var(--font-body)', marginBottom: '12px' }}>
            MOBILE EXPERIENCE
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 700, margin: 0 }}>
            <span style={{ color: 'white' }}>City Intelligence </span>
            <span style={{ color: '#00D9FF' }}>In Your Pocket</span>
          </h2>
          <p style={{ color: 'rgba(var(--c-text-rgb),0.45)', fontFamily: 'var(--font-body)', marginTop: '12px' }}>
            CityNetra mobile gives Mumbai&apos;s citizens predictive alerts, safe route navigation, and AI-verified crowd intelligence
          </p>
        </motion.div>

        {/* 3 phones */}
        <div
          data-testid="phone-showcase-row"
          className="rsp-phone-row"
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '48px',
            flexWrap: 'wrap',
            padding: '20px 0 60px',
          }}
        >
          {PHONE_DATA.map(data => (
            <IPhoneFrame key={data.title} data={data} />
          ))}
        </div>

        {/* Feature callouts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="rsp-grid-3col"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', maxWidth: '900px', margin: '0 auto' }}
        >
          {[
            { label: 'Push Alerts', desc: 'Flood & congestion warnings 40+ min before impact', color: '#FF4D6D' },
            { label: 'Live Map', desc: 'Real-time city intelligence with AI-predicted hotspots', color: '#00D9FF' },
            { label: 'Safe Routes', desc: 'Flood-free paths computed in under 2 seconds', color: '#00E676' },
          ].map(f => (
            <div
              key={f.label}
              style={{ textAlign: 'center', padding: '20px', background: 'rgba(var(--c-text-rgb),0.03)', borderRadius: '12px', border: '1px solid rgba(var(--c-text-rgb),0.06)' }}
            >
              <div style={{ fontSize: '13px', fontFamily: 'var(--font-display)', fontWeight: 600, color: f.color, marginBottom: '6px' }}>{f.label}</div>
              <div style={{ fontSize: '12px', color: 'rgba(var(--c-text-rgb),0.4)', fontFamily: 'var(--font-body)', lineHeight: 1.4 }}>{f.desc}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
