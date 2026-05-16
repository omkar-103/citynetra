import { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Layers, Activity, Car, Users, Droplets } from 'lucide-react';

const W = 960;
const H = 560;

const ROAD_PATHS = {
  weh: [{ x: 0.35, y: 0.05 }, { x: 0.35, y: 0.5 }, { x: 0.33, y: 0.95 }],
  eeh: [{ x: 0.65, y: 0.05 }, { x: 0.67, y: 0.5 }, { x: 0.65, y: 0.95 }],
  lbs: [{ x: 0.1, y: 0.35 }, { x: 0.45, y: 0.40 }, { x: 0.78, y: 0.35 }],
  sealink: [{ x: 0.18, y: 0.72 }, { x: 0.27, y: 0.65 }, { x: 0.38, y: 0.60 }],
  jvlr: [{ x: 0.12, y: 0.25 }, { x: 0.42, y: 0.27 }, { x: 0.72, y: 0.26 }],
  nm: [{ x: 0.75, y: 0.50 }, { x: 0.85, y: 0.60 }, { x: 0.92, y: 0.75 }],
};

const CONGESTION_ZONES = [
  { cx: 0.45, cy: 0.38, radius: 0.07, intensity: 0.85, name: 'BKC' },
  { cx: 0.35, cy: 0.62, radius: 0.06, intensity: 0.70, name: 'Dharavi' },
  { cx: 0.35, cy: 0.20, radius: 0.06, intensity: 0.75, name: 'Andheri' },
];

const PATH_CONFIGS = [
  { key: 'weh', count: 35, baseSpeed: 0.004 },
  { key: 'eeh', count: 30, baseSpeed: 0.0035 },
  { key: 'lbs', count: 25, baseSpeed: 0.003 },
  { key: 'sealink', count: 12, baseSpeed: 0.005 },
  { key: 'jvlr', count: 10, baseSpeed: 0.004 },
  { key: 'nm', count: 8, baseSpeed: 0.006 },
];

function lerp(a, b, t) { return a + (b - a) * t; }

function getPositionOnPath(path, t) {
  const n = path.length - 1;
  const segment = Math.min(Math.floor(t * n), n - 1);
  const localT = t * n - segment;
  const p1 = path[segment];
  const p2 = path[segment + 1];
  return { x: lerp(p1.x, p2.x, localT), y: lerp(p1.y, p2.y, localT) };
}

function getCongestionFactor(nx, ny, zones, emergencyMode) {
  let maxIntensity = 0;
  zones.forEach(z => {
    const dist = Math.sqrt((nx - z.cx) ** 2 + (ny - z.cy) ** 2);
    if (dist < z.radius) {
      const factor = 1 - dist / z.radius;
      maxIntensity = Math.max(maxIntensity, z.intensity * factor);
    }
  });
  return emergencyMode ? 1 - maxIntensity * 0.95 : 1 - maxIntensity * 0.7;
}

function initParticles() {
  const particles = [];
  PATH_CONFIGS.forEach(({ key, count, baseSpeed }) => {
    for (let i = 0; i < count; i++) {
      particles.push({
        pathKey: key,
        t: Math.random(),
        speed: baseSpeed * (0.7 + Math.random() * 0.6),
        dir: Math.random() > 0.3 ? 1 : -1,
      });
    }
  });
  return particles;
}

const LAYER_OPTIONS = ['Traffic', 'Flood', 'Crowd', 'Emergency'];

const HUD_STATS = ['248,432 Vehicles', '23 km/h Avg', '8 Active Alerts', '67% Rain Risk'];

export default function DigitalTwin() {
  const canvasRef = useRef(null);
  const particlesRef = useRef(initParticles());
  const zonesRef = useRef(CONGESTION_ZONES.map(z => ({ ...z })));
  const rafRef = useRef(null);
  const rainOffset = useRef(0);
  const [activeLayer, setActiveLayer] = useState('Traffic');
  const [hudStats, setHudStats] = useState(HUD_STATS);
  const isEmergency = activeLayer === 'Emergency';

  const drawCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, W, H);

    // Background
    if (isEmergency) {
      ctx.fillStyle = '#120208';
    } else {
      ctx.fillStyle = 'var(--bg-page)';
    }
    ctx.fillRect(0, 0, W, H);

    // Grid
    ctx.strokeStyle = isEmergency ? 'rgba(255,77,109,0.04)' : 'rgba(0,217,255,0.04)';
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 40) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = 0; y < H; y += 40) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }

    // Rain overlay
    rainOffset.current = (rainOffset.current + 0.5) % (W / 60);
    ctx.strokeStyle = 'rgba(0,217,255,0.04)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 60; i++) {
      const x = (i * (W / 60) + rainOffset.current * 3) % W;
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }

    // Congestion heat zones
    const zones = zonesRef.current;
    zones.forEach(zone => {
      const cx = zone.cx * W;
      const cy = zone.cy * H;
      const r = zone.radius * Math.min(W, H) * (isEmergency ? 1.3 : 1);
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      if (isEmergency) {
        grad.addColorStop(0, `rgba(255,77,109,${zone.intensity * 0.35})`);
        grad.addColorStop(1, 'transparent');
      } else {
        grad.addColorStop(0, `rgba(255,77,109,${zone.intensity * 0.2})`);
        grad.addColorStop(0.5, `rgba(255,200,0,${zone.intensity * 0.08})`);
        grad.addColorStop(1, 'transparent');
      }
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Draw road network
    const roadColor = isEmergency ? '#FF4D6D' : '#00D9FF';
    Object.entries(ROAD_PATHS).forEach(([key, path]) => {
      const isSealink = key === 'sealink';
      const isEeh = key === 'eeh';
      ctx.save();
      ctx.shadowBlur = isEmergency ? 6 : 10;
      ctx.shadowColor = isEmergency ? '#FF4D6D' : (isEeh ? '#7B61FF' : '#00D9FF');
      ctx.strokeStyle = isEmergency ? '#FF4D6D88' : (isEeh ? '#7B61FF' : '#00D9FF');
      ctx.lineWidth = isSealink ? 2.5 : (key === 'weh' || key === 'eeh' ? 2 : 1.5);
      ctx.beginPath();
      path.forEach((pt, i) => {
        const px = pt.x * W, py = pt.y * H;
        i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      });
      ctx.stroke();
      ctx.restore();
    });

    // Emergency route
    if (isEmergency) {
      const emergPath = [{ x: 0.35, y: 0.20 }, { x: 0.45, y: 0.35 }, { x: 0.55, y: 0.55 }, { x: 0.65, y: 0.70 }];
      ctx.save();
      const t2 = (Date.now() / 800) % 1;
      ctx.shadowBlur = 20;
      ctx.shadowColor = '#00E676';
      ctx.strokeStyle = `rgba(0,230,118,${0.4 + Math.sin(Date.now() / 300) * 0.4})`;
      ctx.lineWidth = 3;
      ctx.setLineDash([12, 6]);
      ctx.lineDashOffset = -t2 * 18;
      ctx.beginPath();
      emergPath.forEach((pt, i) => {
        const px = pt.x * W, py = pt.y * H;
        i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      });
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // Update & draw particles
    const speedMultiplier = isEmergency ? 0.3 : 1;
    particlesRef.current.forEach(p => {
      const path = ROAD_PATHS[p.pathKey];
      if (!path) return;
      const pos = getPositionOnPath(path, p.t);
      const congestion = getCongestionFactor(pos.x, pos.y, zones, isEmergency);
      const speed = p.speed * congestion * speedMultiplier;
      p.t = (p.t + speed * p.dir + 1) % 1;
      const px = pos.x * W, py = pos.y * H;

      const speedRatio = speed / p.speed;
      let color;
      if (isEmergency) {
        color = speedRatio < 0.3 ? '#FF4D6D' : '#FF8C00';
      } else {
        color = speedRatio > 0.7 ? '#00D9FF' : speedRatio > 0.4 ? '#FFAA00' : '#FF4D6D';
      }
      const r = isEmergency ? 4 : 3;
      ctx.save();
      ctx.shadowBlur = 6;
      ctx.shadowColor = color;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Zone labels
    zones.forEach(zone => {
      ctx.fillStyle = 'rgba(var(--c-text-rgb),0.5)';
      ctx.font = '10px Outfit, sans-serif';
      ctx.fillText(zone.name, zone.cx * W + zone.radius * W + 4, zone.cy * H);
    });

    rafRef.current = requestAnimationFrame(drawCanvas);
  }, [isEmergency]);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(drawCanvas);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [drawCanvas]);

  // Mutate zone intensities every 5s
  useEffect(() => {
    const t = setInterval(() => {
      const idx = Math.floor(Math.random() * zonesRef.current.length);
      zonesRef.current = zonesRef.current.map((z, i) =>
        i === idx ? { ...z, intensity: Math.min(1, Math.max(0.3, z.intensity + (Math.random() - 0.5) * 0.3)) } : z
      );
    }, 5000);
    return () => clearInterval(t);
  }, []);

  // Update HUD stats every 2s
  useEffect(() => {
    const t = setInterval(() => {
      setHudStats([
        `${(248000 + Math.round(Math.random() * 1000)).toLocaleString()} Vehicles`,
        `${Math.round(20 + Math.random() * 8)} km/h Avg`,
        `${Math.round(6 + Math.random() * 4)} Active Alerts`,
        `${Math.round(60 + Math.random() * 15)}% Rain Risk`,
      ]);
    }, 2000);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      id="digital-twin"
      data-testid="digital-twin-section"
      className="rsp-section"
      style={{ background: 'var(--bg-page)', padding: '100px 24px' }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ textAlign: 'center', marginBottom: '48px' }}
        >
          <div style={{ fontSize: '11px', color: '#00D9FF', letterSpacing: '4px', textTransform: 'uppercase', fontFamily: 'var(--font-body)', marginBottom: '12px' }}>
            REAL-TIME SIMULATION
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 700, margin: 0 }}>
            <span style={{ color: 'var(--c-text)' }}>Digital Urban </span>
            <span style={{ color: '#00D9FF' }}>Twin</span>
          </h2>
          <p style={{ color: 'rgba(var(--c-text-rgb),0.45)', fontFamily: 'var(--font-body)', marginTop: '12px' }}>
            Live particle simulation of Mumbai's road network with AI congestion modeling
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          style={{ position: 'relative', border: `1px solid ${isEmergency ? 'rgba(255,77,109,0.3)' : 'rgba(0,217,255,0.2)'}`, borderRadius: '16px', overflow: 'hidden', boxShadow: isEmergency ? '0 0 40px rgba(255,77,109,0.15)' : '0 0 40px rgba(0,217,255,0.08)' }}
        >
          {/* Canvas */}
          <canvas
            ref={canvasRef}
            width={W}
            height={H}
            style={{ width: '100%', display: 'block' }}
          />

          {/* Top-left HUD badge */}
          <div
            data-testid="twin-hud-badge"
            style={{
              position: 'absolute',
              top: '16px',
              left: '16px',
              background: 'rgba(var(--bg-page-rgb),0.8)',
              border: `1px solid ${isEmergency ? 'rgba(255,77,109,0.4)' : 'rgba(0,217,255,0.3)'}`,
              borderRadius: '8px',
              padding: '8px 12px',
              backdropFilter: 'blur(10px)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: isEmergency ? '#FF4D6D' : '#00E676', animation: 'pulse-dot 1.5s infinite' }} />
              <span style={{ fontSize: '11px', color: isEmergency ? '#FF4D6D' : '#00D9FF', fontFamily: 'var(--font-body)', fontWeight: 600, letterSpacing: '1.5px' }}>
                {isEmergency ? 'EMERGENCY MODE · ACTIVE' : 'DIGITAL TWIN · LIVE SIMULATION'}
              </span>
            </div>
          </div>

          {/* Top-right Layer toggle */}
          <div
            data-testid="layer-toggle"
            className="rsp-hide-mobile"
            style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              display: 'flex',
              gap: '6px',
              flexWrap: 'wrap',
              justifyContent: 'flex-end',
            }}
          >
            {LAYER_OPTIONS.map(layer => (
              <button
                key={layer}
                data-testid={`layer-btn-${layer.toLowerCase()}`}
                onClick={() => setActiveLayer(layer)}
                style={{
                  background: activeLayer === layer ? (layer === 'Emergency' ? '#FF4D6D' : 'rgba(0,217,255,0.2)') : 'rgba(var(--bg-page-rgb),0.7)',
                  border: `1px solid ${activeLayer === layer ? (layer === 'Emergency' ? '#FF4D6D' : '#00D9FF') : 'rgba(0,217,255,0.2)'}`,
                  borderRadius: '6px',
                  padding: '5px 10px',
                  color: activeLayer === layer ? 'var(--c-text)' : 'rgba(var(--c-text-rgb),0.5)',
                  fontSize: '11px',
                  fontFamily: 'var(--font-body)',
                  cursor: 'pointer',
                  transition: 'all 200ms',
                  backdropFilter: 'blur(8px)',
                }}
              >
                {layer}
              </button>
            ))}
          </div>

          {/* Bottom HUD stats */}
          <div
            data-testid="twin-hud-stats"
            style={{
              position: 'absolute',
              bottom: '16px',
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              gap: '8px',
              flexWrap: 'wrap',
              justifyContent: 'center',
            }}
          >
            {hudStats.map((stat, i) => (
              <div
                key={i}
                style={{
                  background: 'rgba(var(--bg-page-rgb),0.85)',
                  border: '1px solid rgba(0,217,255,0.2)',
                  borderRadius: '6px',
                  padding: '5px 12px',
                  fontSize: '11px',
                  color: 'rgba(var(--c-text-rgb),0.7)',
                  fontFamily: 'var(--font-body)',
                  backdropFilter: 'blur(8px)',
                  whiteSpace: 'nowrap',
                }}
              >
                {stat}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Mobile layer toggle — visible only on small screens */}
        <div
          data-testid="layer-toggle-mobile"
          className="rsp-show-mobile"
          style={{
            display: 'none',
            gap: '6px',
            flexWrap: 'wrap',
            justifyContent: 'center',
            marginTop: '14px',
          }}
        >
          {LAYER_OPTIONS.map(layer => (
            <button
              key={layer}
              data-testid={`layer-btn-mobile-${layer.toLowerCase()}`}
              onClick={() => setActiveLayer(layer)}
              style={{
                background: activeLayer === layer ? (layer === 'Emergency' ? '#FF4D6D' : 'rgba(0,217,255,0.2)') : 'rgba(var(--bg-page-rgb),0.7)',
                border: `1px solid ${activeLayer === layer ? (layer === 'Emergency' ? '#FF4D6D' : '#00D9FF') : 'rgba(0,217,255,0.2)'}`,
                borderRadius: '6px',
                padding: '6px 12px',
                color: activeLayer === layer ? '#fff' : 'rgba(var(--c-text-rgb),0.6)',
                fontSize: '12px',
                fontFamily: 'var(--font-body)',
                cursor: 'pointer',
                transition: 'all 200ms',
              }}
            >
              {layer}
            </button>
          ))}
        </div>

        {/* Legend */}
        <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', marginTop: '16px', flexWrap: 'wrap' }}>
          {[
            { color: '#00D9FF', label: 'Moving freely' },
            { color: '#FFAA00', label: 'Slow traffic' },
            { color: '#FF4D6D', label: 'Congested' },
            { color: '#00E676', label: 'Emergency route' },
            { color: '#7B61FF', label: 'Eastern Expressway' },
          ].map(item => (
            <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: item.color, boxShadow: `0 0 6px ${item.color}` }} />
              <span style={{ fontSize: '11px', color: 'rgba(var(--c-text-rgb),0.45)', fontFamily: 'var(--font-body)' }}>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
