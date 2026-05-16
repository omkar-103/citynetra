import { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Layers, Activity, Car, Users, Droplets } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

const W = 960;
const H = 560;

// Realistic Mumbai arterial road approximations with multiple control
// points so a Catmull-Rom spline produces natural curves.
const ROAD_PATHS = {
  weh:     [{ x: 0.34, y: 0.04 }, { x: 0.36, y: 0.22 }, { x: 0.40, y: 0.36 }, { x: 0.46, y: 0.42 }, { x: 0.42, y: 0.58 }, { x: 0.36, y: 0.74 }, { x: 0.33, y: 0.95 }],
  eeh:     [{ x: 0.66, y: 0.04 }, { x: 0.67, y: 0.22 }, { x: 0.68, y: 0.38 }, { x: 0.66, y: 0.54 }, { x: 0.64, y: 0.72 }, { x: 0.62, y: 0.95 }],
  lbs:     [{ x: 0.10, y: 0.36 }, { x: 0.24, y: 0.39 }, { x: 0.42, y: 0.40 }, { x: 0.58, y: 0.39 }, { x: 0.70, y: 0.36 }, { x: 0.82, y: 0.34 }],
  sealink: [{ x: 0.16, y: 0.78 }, { x: 0.21, y: 0.72 }, { x: 0.28, y: 0.66 }, { x: 0.34, y: 0.62 }, { x: 0.40, y: 0.58 }],
  jvlr:    [{ x: 0.10, y: 0.24 }, { x: 0.26, y: 0.26 }, { x: 0.42, y: 0.27 }, { x: 0.58, y: 0.27 }, { x: 0.74, y: 0.25 }],
  nm:      [{ x: 0.72, y: 0.46 }, { x: 0.80, y: 0.54 }, { x: 0.86, y: 0.62 }, { x: 0.90, y: 0.74 }, { x: 0.94, y: 0.86 }],
  // Coastal ring road (south-loop) for visual richness
  coastal: [{ x: 0.18, y: 0.84 }, { x: 0.26, y: 0.88 }, { x: 0.38, y: 0.90 }, { x: 0.52, y: 0.88 }, { x: 0.62, y: 0.84 }, { x: 0.70, y: 0.78 }],
};

const CONGESTION_ZONES = [
  { cx: 0.45, cy: 0.38, radius: 0.08, intensity: 0.85, name: 'BKC' },
  { cx: 0.35, cy: 0.62, radius: 0.07, intensity: 0.70, name: 'Dharavi' },
  { cx: 0.36, cy: 0.22, radius: 0.07, intensity: 0.75, name: 'Andheri' },
  { cx: 0.64, cy: 0.54, radius: 0.06, intensity: 0.55, name: 'Kurla' },
];

const PATH_CONFIGS = [
  { key: 'weh', count: 40, baseSpeed: 0.0035 },
  { key: 'eeh', count: 34, baseSpeed: 0.0032 },
  { key: 'lbs', count: 28, baseSpeed: 0.0028 },
  { key: 'sealink', count: 14, baseSpeed: 0.0050 },
  { key: 'jvlr', count: 14, baseSpeed: 0.0038 },
  { key: 'nm', count: 10, baseSpeed: 0.0055 },
  { key: 'coastal', count: 12, baseSpeed: 0.0042 },
];

function lerp(a, b, t) { return a + (b - a) * t; }

/**
 * Catmull-Rom interpolation across a path of points.
 * Returns smooth (x,y) for global t in [0,1].
 */
function getPositionOnPath(path, t) {
  const n = path.length - 1;
  const tt = Math.max(0, Math.min(1, t));
  const seg = Math.min(Math.floor(tt * n), n - 1);
  const localT = tt * n - seg;
  const p0 = path[Math.max(0, seg - 1)];
  const p1 = path[seg];
  const p2 = path[seg + 1];
  const p3 = path[Math.min(n, seg + 2)];
  const t2 = localT * localT;
  const t3 = t2 * localT;
  const x = 0.5 * ((2 * p1.x) + (-p0.x + p2.x) * localT + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3);
  const y = 0.5 * ((2 * p1.y) + (-p0.y + p2.y) * localT + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3);
  return { x, y };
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
        // Each particle keeps a short trail (last positions) for motion-blur look
        trail: [],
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
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const drawCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, W, H);

    // Background
    if (isEmergency) {
      ctx.fillStyle = isLight ? '#fce8ee' : '#120208';
    } else {
      ctx.fillStyle = isLight ? '#eef3fa' : '#020817';
    }
    ctx.fillRect(0, 0, W, H);

    // Grid
    if (isLight) {
      ctx.strokeStyle = isEmergency ? 'rgba(230,48,87,0.10)' : 'rgba(10,30,60,0.08)';
    } else {
      ctx.strokeStyle = isEmergency ? 'rgba(255,77,109,0.04)' : 'rgba(0,217,255,0.04)';
    }
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 40) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = 0; y < H; y += 40) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }

    // Rain overlay (vertical streaks)
    rainOffset.current = (rainOffset.current + 0.5) % (W / 60);
    ctx.strokeStyle = isLight ? 'rgba(0,149,199,0.10)' : 'rgba(0,217,255,0.05)';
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

    // Draw road network with smooth Catmull-Rom curves sampled at 64 segments
    const drawSmoothPath = (path, samples = 64) => {
      ctx.beginPath();
      for (let i = 0; i <= samples; i++) {
        const tt = i / samples;
        const pt = getPositionOnPath(path, tt);
        const px = pt.x * W;
        const py = pt.y * H;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
    };

    Object.entries(ROAD_PATHS).forEach(([key, path]) => {
      const isSealink = key === 'sealink';
      const isEeh = key === 'eeh';
      const isCoastal = key === 'coastal';

      // Underglow stroke (wider, low alpha) — adds depth
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.shadowBlur = isEmergency ? 8 : 14;
      ctx.shadowColor = isEmergency ? '#FF4D6D' : (isEeh ? '#7B61FF' : isCoastal ? '#00E676' : '#00D9FF');
      ctx.strokeStyle = isEmergency
        ? 'rgba(255,77,109,0.18)'
        : isEeh ? 'rgba(123,97,255,0.20)'
        : isCoastal ? 'rgba(0,230,118,0.18)'
        : 'rgba(0,217,255,0.20)';
      ctx.lineWidth = isSealink ? 7 : (key === 'weh' || key === 'eeh' ? 6 : 5);
      drawSmoothPath(path);
      ctx.stroke();
      ctx.restore();

      // Bright core stroke
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.shadowBlur = isEmergency ? 4 : 8;
      ctx.shadowColor = isEmergency ? '#FF4D6D' : (isEeh ? '#7B61FF' : isCoastal ? '#00E676' : '#00D9FF');
      ctx.strokeStyle = isEmergency ? '#FF4D6Dcc' : (isEeh ? '#7B61FF' : isCoastal ? '#00E676' : '#00D9FF');
      ctx.lineWidth = isSealink ? 2.5 : (key === 'weh' || key === 'eeh' ? 2 : 1.6);
      drawSmoothPath(path);
      ctx.stroke();
      ctx.restore();
    });

    // Emergency route — smooth bezier curve
    if (isEmergency) {
      const emergPath = [
        { x: 0.35, y: 0.20 }, { x: 0.42, y: 0.30 }, { x: 0.50, y: 0.42 },
        { x: 0.58, y: 0.55 }, { x: 0.64, y: 0.65 }, { x: 0.70, y: 0.74 },
      ];
      ctx.save();
      const t2 = (Date.now() / 800) % 1;
      ctx.shadowBlur = 24;
      ctx.shadowColor = '#00E676';
      ctx.strokeStyle = `rgba(0,230,118,${0.45 + Math.sin(Date.now() / 300) * 0.4})`;
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      ctx.setLineDash([14, 8]);
      ctx.lineDashOffset = -t2 * 22;
      drawSmoothPath(emergPath, 80);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // Update & draw particles with motion-blur trails
    const speedMultiplier = isEmergency ? 0.3 : 1;
    particlesRef.current.forEach(p => {
      const path = ROAD_PATHS[p.pathKey];
      if (!path) return;
      const pos = getPositionOnPath(path, p.t);
      const congestion = getCongestionFactor(pos.x, pos.y, zones, isEmergency);
      const speed = p.speed * congestion * speedMultiplier;
      p.t = (p.t + speed * p.dir + 1) % 1;
      const px = pos.x * W, py = pos.y * H;

      // Maintain a short trail (last 6 positions)
      p.trail.push([px, py]);
      if (p.trail.length > 6) p.trail.shift();

      const speedRatio = speed / p.speed;
      let color;
      if (isEmergency) {
        color = speedRatio < 0.3 ? '#FF4D6D' : '#FF8C00';
      } else {
        color = speedRatio > 0.7 ? '#00D9FF' : speedRatio > 0.4 ? '#FFAA00' : '#FF4D6D';
      }

      // Trail (fading line)
      if (p.trail.length > 1) {
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineCap = 'round';
        ctx.lineWidth = 1.6;
        for (let i = 1; i < p.trail.length; i++) {
          ctx.globalAlpha = (i / p.trail.length) * 0.55;
          ctx.beginPath();
          ctx.moveTo(p.trail[i - 1][0], p.trail[i - 1][1]);
          ctx.lineTo(p.trail[i][0], p.trail[i][1]);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Head dot with glow
      const r = isEmergency ? 4 : 3;
      ctx.save();
      ctx.shadowBlur = 10;
      ctx.shadowColor = color;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Zone labels — theme-aware
    zones.forEach(zone => {
      ctx.fillStyle = isLight ? 'rgba(10,22,40,0.6)' : 'rgba(255,255,255,0.5)';
      ctx.font = '11px Outfit, sans-serif';
      ctx.fillText(zone.name, zone.cx * W + zone.radius * W + 4, zone.cy * H);
    });

    rafRef.current = requestAnimationFrame(drawCanvas);
  }, [isEmergency, isLight]);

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
