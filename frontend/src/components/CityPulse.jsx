import { useState, useEffect, memo } from 'react';
import { MapContainer, TileLayer, Marker, Tooltip, Polyline } from 'react-leaflet';
import L from 'leaflet';
import { motion } from 'framer-motion';
import { useLiveMetrics } from '../hooks/useLiveMetrics';
import { MAP_MARKERS } from '../data/mumbaiData';
import { Droplets, RefreshCw } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { useViewport } from '../hooks/useViewport';
import RainOverlay from './RainOverlay';

const createPulseIcon = (color, pulseColor) => L.divIcon({
  className: '',
  html: `<div style="position:relative;width:24px;height:24px"><div style="position:absolute;width:24px;height:24px;border-radius:50%;background:${pulseColor};animation:marker-pulse 2s ease-out infinite"></div><div style="position:absolute;top:6px;left:6px;width:12px;height:12px;border-radius:50%;background:${color};box-shadow:0 0 8px ${color}"></div></div>`,
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

const LiveMarkers = memo(() => {
  const [markers, setMarkers] = useState(MAP_MARKERS);

  useEffect(() => {
    const interval = setInterval(() => {
      const states = [
        { color: '#00D9FF', label: 'HIGH CONGESTION', pulseColor: 'rgba(0,217,255,0.4)' },
        { color: '#FFAA00', label: 'CROWD SURGE', pulseColor: 'rgba(255,170,0,0.4)' },
        { color: '#FF4D6D', label: 'ALERT ACTIVE', pulseColor: 'rgba(255,77,109,0.4)' },
        { color: '#00E676', label: 'FLOW OPTIMAL', pulseColor: 'rgba(0,230,118,0.4)' },
        { color: '#7B61FF', label: 'SMART DIVERT', pulseColor: 'rgba(123,97,255,0.4)' },
      ];
      const idx = Math.floor(Math.random() * markers.length);
      const newState = states[Math.floor(Math.random() * states.length)];
      setMarkers(prev => prev.map((m, i) => i === idx ? { ...m, ...newState } : m));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return markers.map(marker => (
    <Marker key={marker.id} position={[marker.lat, marker.lng]} icon={createPulseIcon(marker.color, marker.pulseColor)}>
      <Tooltip direction="top" offset={[0, -15]}>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: '11px', color: marker.color, fontWeight: 600 }}>
          {marker.name} · {marker.label}
        </span>
      </Tooltip>
    </Marker>
  ));
});

export default function CityPulse() {
  const metrics = useLiveMetrics();
  const [seconds, setSeconds] = useState(2);
  const { theme } = useTheme();
  const { isMobile } = useViewport();
  const tileUrl = theme === 'light'
    ? 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png'
    : 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';

  useEffect(() => {
    const t = setInterval(() => setSeconds(s => s >= 5 ? 2 : s + 1), 1000);
    return () => clearInterval(t);
  }, []);

  const riskScore = Math.max(5, 100 - metrics.cityHealthScore + 15);
  const riskColor = metrics.cityHealthScore > 70 ? '#00E676' : metrics.cityHealthScore > 50 ? '#FFAA00' : '#FF4D6D';

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section
      id="city-pulse"
      data-testid="city-pulse-section"
      className="rsp-section"
      style={{ background: 'linear-gradient(180deg, var(--bg-page) 0%, var(--bg-deep) 50%, var(--bg-page) 100%)', padding: '100px 24px' }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ textAlign: 'center', marginBottom: '60px' }}
        >
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 600, margin: 0 }}>
            <span style={{ color: 'var(--c-text)' }}>Mumbai at a Glance · </span>
            <span style={{ color: '#00D9FF' }}>Live Intelligence Feed</span>
          </h2>
          <p style={{ color: 'rgba(var(--c-text-rgb),0.45)', fontFamily: 'var(--font-body)', marginTop: '12px' }}>
            Real-time AI monitoring across {metrics.vehiclesMonitored.toLocaleString()}+ tracked vehicles and 7 flood sensors
          </p>
        </motion.div>

        <div className="rsp-grid-side" style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '24px', alignItems: 'start' }}>
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="map-shell rsp-map"
            style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--border-primary)', boxShadow: 'var(--shadow-glow)', height: '520px', position: 'relative' }}
          >
            <MapContainer
              center={[19.0760, 72.8777]}
              zoom={12}
              style={{ height: '100%', width: '100%' }}
              zoomControl={false}
            >
              <TileLayer attribution='&copy; CartoDB' url={tileUrl} />
              <LiveMarkers />
              <Polyline
                positions={[[19.0178, 72.8478], [19.0665, 72.8680]]}
                pathOptions={{ color: '#00D9FF', weight: 3, opacity: 0.7, dashArray: '8 4' }}
              />
            </MapContainer>
            <RainOverlay count={isMobile ? 30 : 70} />
          </motion.div>

          {/* Metrics Panel */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
            style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
          >
            <motion.div
              variants={cardVariants}
              data-testid="ai-risk-score"
              style={{ background: 'rgba(var(--c-text-rgb),0.06)', border: '1px solid rgba(0,217,255,0.15)', borderRadius: '12px', padding: '20px', backdropFilter: 'blur(20px)' }}
            >
              <div style={{ fontSize: '11px', color: 'rgba(var(--c-text-rgb),0.5)', letterSpacing: '1.5px', textTransform: 'uppercase', fontFamily: 'var(--font-body)', marginBottom: '8px' }}>AI RISK SCORE</div>
              <div style={{ fontSize: '52px', fontFamily: 'var(--font-display)', fontWeight: 700, color: riskColor, lineHeight: 1 }}>{riskScore}</div>
              <div style={{ fontSize: '12px', color: 'rgba(var(--c-text-rgb),0.4)', fontFamily: 'var(--font-body)', marginTop: '4px' }}>Urban stress index</div>
              <div style={{ height: '4px', background: 'rgba(var(--c-text-rgb),0.1)', borderRadius: '2px', marginTop: '12px' }}>
                <div style={{ width: `${riskScore}%`, height: '100%', background: `linear-gradient(90deg, ${riskColor}, #FF4D6D)`, borderRadius: '2px', transition: 'width 1s ease' }} />
              </div>
            </motion.div>

            <motion.div
              variants={cardVariants}
              data-testid="active-alerts"
              style={{ background: 'rgba(var(--c-text-rgb),0.06)', border: '1px solid rgba(0,217,255,0.15)', borderRadius: '12px', padding: '16px', backdropFilter: 'blur(20px)' }}
            >
              <div style={{ fontSize: '11px', color: 'rgba(var(--c-text-rgb),0.5)', letterSpacing: '1.5px', textTransform: 'uppercase', fontFamily: 'var(--font-body)', marginBottom: '8px' }}>ACTIVE ALERTS</div>
              <div style={{ fontSize: '20px', fontFamily: 'var(--font-display)', fontWeight: 700, color: '#FF4D6D', marginBottom: '10px' }}>{metrics.activeAlerts} Zones Affected</div>
              {[
                { label: 'Flood Warning · Hindmata', sev: 'CRITICAL', color: '#FF4D6D' },
                { label: 'Congestion · BKC Junction', sev: 'HIGH', color: '#FFAA00' },
                { label: 'Crowd · Andheri Station', sev: 'HIGH', color: '#FFAA00' },
              ].map((a, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 0', borderTop: '1px solid rgba(var(--c-text-rgb),0.05)' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: a.color, flexShrink: 0 }} />
                  <span style={{ fontSize: '12px', color: 'rgba(var(--c-text-rgb),0.7)', fontFamily: 'var(--font-body)', flex: 1 }}>{a.label}</span>
                  <span style={{ fontSize: '10px', color: a.color, fontFamily: 'var(--font-body)', fontWeight: 600 }}>{a.sev}</span>
                </div>
              ))}
            </motion.div>

            <motion.div
              variants={cardVariants}
              data-testid="smart-recommendations"
              style={{ background: 'rgba(var(--c-text-rgb),0.06)', border: '1px solid rgba(0,217,255,0.15)', borderRadius: '12px', padding: '16px', backdropFilter: 'blur(20px)' }}
            >
              <div style={{ fontSize: '11px', color: 'rgba(var(--c-text-rgb),0.5)', letterSpacing: '1.5px', textTransform: 'uppercase', fontFamily: 'var(--font-body)', marginBottom: '10px' }}>SMART RECOMMENDATIONS</div>
              {[
                'Use Metro Line 2A — 19 min faster than WEH',
                'Avoid Hindmata underpass until 20:30',
                'Eastern Freeway clear — optimal for Kurla–CST',
              ].map((tip, i) => (
                <div key={i} style={{ display: 'flex', gap: '8px', padding: '5px 0', alignItems: 'flex-start' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00D9FF', flexShrink: 0, marginTop: '5px' }} />
                  <span style={{ fontSize: '12px', color: 'rgba(var(--c-text-rgb),0.65)', fontFamily: 'var(--font-body)', lineHeight: 1.4 }}>{tip}</span>
                </div>
              ))}
            </motion.div>

            <motion.div
              variants={cardVariants}
              data-testid="weather-card"
              style={{ background: 'rgba(0,217,255,0.05)', border: '1px solid rgba(0,217,255,0.2)', borderRadius: '12px', padding: '14px 16px', backdropFilter: 'blur(20px)', display: 'flex', alignItems: 'center', gap: '12px' }}
            >
              <Droplets size={20} color="#00D9FF" />
              <div>
                <div style={{ fontSize: '13px', fontFamily: 'var(--font-display)', fontWeight: 600, color: '#00D9FF' }}>Monsoon Warning · {metrics.rainIntensity}mm</div>
                <div style={{ fontSize: '11px', color: 'rgba(var(--c-text-rgb),0.45)', fontFamily: 'var(--font-body)' }}>expected accumulation next 3 hrs</div>
              </div>
            </motion.div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'flex-end' }}>
              <RefreshCw size={12} color="rgba(0,217,255,0.6)" style={{ animation: 'spin 2s linear infinite' }} />
              <span style={{ fontSize: '11px', color: 'rgba(var(--c-text-rgb),0.3)', fontFamily: 'var(--font-body)' }}>Last updated {seconds}s ago</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
