import { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Polygon, Polyline } from 'react-leaflet';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Shield, Phone, Siren, Droplets, Activity } from 'lucide-react';
import { FLOOD_ZONES, WEATHER_DATA } from '../data/mumbaiData';
import { useTheme } from '../hooks/useTheme';
import { useViewport } from '../hooks/useViewport';
import RainOverlay from './RainOverlay';

const SEVERITY_COLORS = { CRITICAL: '#FF4D6D', HIGH: '#FF8C00', MODERATE: '#FFAA00' };

const SAFE_ROUTE = [
  [19.0368, 72.8552],
  [19.0390, 72.8619],
  [19.0500, 72.8700],
  [19.0665, 72.8680],
];

export default function FloodIntelligence() {
  const [safeRouteActive, setSafeRouteActive] = useState(false);
  const [severity, setSeverity] = useState(67);
  const [alertText, setAlertText] = useState('');
  const [pulseActive, setPulseActive] = useState(false);
  const { theme } = useTheme();
  const { isMobile } = useViewport();
  const tileUrl = theme === 'light'
    ? 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png'
    : 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';

  useEffect(() => {
    const t = setInterval(() => {
      setSeverity(s => Math.min(100, Math.max(40, s + (Math.random() - 0.4) * 5)));
    }, 4000);
    return () => clearInterval(t);
  }, []);

  const handleActivateSafeRoute = () => {
    setSafeRouteActive(true);
    setPulseActive(true);
    setAlertText('3 flood-safe alternate routes computed. Kurla zone isolated. Rerouting 1,247 vehicles.');
    setTimeout(() => setPulseActive(false), 3000);
  };

  const sevColor = severity > 70 ? '#FF4D6D' : severity > 50 ? '#FFAA00' : '#00E676';

  return (
    <section
      id="flood-intel"
      data-testid="flood-intelligence-section"
      className="rsp-section"
      style={{ background: 'linear-gradient(180deg, var(--bg-page) 0%, var(--bg-deep) 100%)', padding: '100px 24px' }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ textAlign: 'center', marginBottom: '60px' }}
        >
          <div style={{ fontSize: '11px', color: '#FF4D6D', letterSpacing: '4px', textTransform: 'uppercase', fontFamily: 'var(--font-body)', marginBottom: '12px' }}>
            EMERGENCY SYSTEMS ACTIVE
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 700, margin: 0 }}>
            <span style={{ color: 'var(--c-text)' }}>Flood & </span>
            <span style={{ color: '#FF4D6D' }}>Emergency Intelligence</span>
          </h2>
          <p style={{ color: 'rgba(var(--c-text-rgb),0.45)', fontFamily: 'var(--font-body)', marginTop: '12px' }}>
            AI-powered flood prediction with real-time Mithi River sensor integration and safe route computation
          </p>
        </motion.div>

        <div className="rsp-grid-side" style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '24px' }}>
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="map-shell rsp-map"
            style={{
              borderRadius: '16px',
              overflow: 'hidden',
              border: '1px solid rgba(255,77,109,0.2)',
              height: '560px',
              boxShadow: '0 0 40px rgba(255,77,109,0.08)',
              position: 'relative',
            }}
          >
            <MapContainer
              center={[19.060, 72.855]}
              zoom={12}
              style={{ height: '100%', width: '100%' }}
              zoomControl={false}
            >
              <TileLayer
                attribution='&copy; CartoDB'
                url={tileUrl}
              />
              {FLOOD_ZONES.map((zone, i) => (
                <Polygon
                  key={i}
                  positions={zone.coords}
                  pathOptions={{
                    color: SEVERITY_COLORS[zone.status] || '#FFAA00',
                    fillColor: SEVERITY_COLORS[zone.status] || '#FFAA00',
                    fillOpacity: 0.3,
                    weight: 2,
                    opacity: 0.8,
                  }}
                />
              ))}
              {safeRouteActive && (
                <Polyline
                  positions={SAFE_ROUTE}
                  pathOptions={{
                    color: '#00E676',
                    weight: 4,
                    opacity: 0.9,
                    dashArray: '10 5',
                  }}
                />
              )}
            </MapContainer>
            <RainOverlay count={isMobile ? 30 : 90} intense />
          </motion.div>

          {/* Alert Dashboard */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
          >
            {/* FLOOD ALERT header */}
            <div
              data-testid="flood-alert-header"
              style={{
                background: 'rgba(255,77,109,0.08)',
                border: `1px solid rgba(255,77,109,${pulseActive ? 0.8 : 0.3})`,
                borderRadius: '12px',
                padding: '16px',
                animation: pulseActive ? 'border-pulse 0.5s ease-in-out infinite' : 'border-glow 3s ease-in-out infinite',
                transition: 'border-color 300ms',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <AlertTriangle size={20} color="#FF4D6D" />
                <div>
                  <div style={{ fontSize: '16px', fontFamily: 'var(--font-display)', fontWeight: 700, color: '#FF4D6D' }}>
                    FLOOD ALERT · ORANGE
                  </div>
                  <div style={{ fontSize: '11px', color: 'rgba(var(--c-text-rgb),0.4)', fontFamily: 'var(--font-body)' }}>
                    5 zones at elevated risk · AI confidence 94%
                  </div>
                </div>
              </div>
            </div>

            {/* Severity meter */}
            <div
              data-testid="severity-meter"
              style={{
                background: 'rgba(var(--c-text-rgb),0.04)',
                border: '1px solid rgba(0,217,255,0.12)',
                borderRadius: '12px',
                padding: '16px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '11px', color: 'rgba(var(--c-text-rgb),0.5)', letterSpacing: '1.5px', textTransform: 'uppercase', fontFamily: 'var(--font-body)' }}>FLOOD SEVERITY INDEX</span>
                <span style={{ fontSize: '16px', fontFamily: 'var(--font-display)', fontWeight: 700, color: sevColor }}>{Math.round(severity)}/100</span>
              </div>
              <div style={{ height: '8px', background: 'rgba(var(--c-text-rgb),0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{
                  width: `${severity}%`,
                  height: '100%',
                  background: `linear-gradient(90deg, #00E676, ${sevColor})`,
                  borderRadius: '4px',
                  transition: 'width 1s ease',
                  boxShadow: `0 0 10px ${sevColor}44`,
                }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '6px' }}>
                <span style={{ fontSize: '10px', color: '#00E676', fontFamily: 'var(--font-body)' }}>SAFE</span>
                <span style={{ fontSize: '10px', color: '#FFAA00', fontFamily: 'var(--font-body)' }}>MODERATE</span>
                <span style={{ fontSize: '10px', color: '#FF4D6D', fontFamily: 'var(--font-body)' }}>CRITICAL</span>
              </div>
            </div>

            {/* Affected zones */}
            {FLOOD_ZONES.slice(0, 3).map((zone, i) => (
              <motion.div
                key={i}
                data-testid={`flood-zone-${i}`}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
                style={{
                  background: `rgba(255,77,109,0.05)`,
                  border: `1px solid rgba(255,77,109,0.15)`,
                  borderRadius: '10px',
                  padding: '12px 14px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <div style={{ fontSize: '13px', fontFamily: 'var(--font-body)', fontWeight: 600, color: 'var(--c-text)', marginBottom: '2px' }}>{zone.name}</div>
                  <div style={{ fontSize: '11px', color: 'rgba(var(--c-text-rgb),0.4)', fontFamily: 'var(--font-body)' }}>{zone.waterLevel}</div>
                </div>
                <div style={{
                  fontSize: '10px',
                  fontFamily: 'var(--font-body)',
                  fontWeight: 700,
                  color: SEVERITY_COLORS[zone.status] || '#FFAA00',
                  border: `1px solid ${SEVERITY_COLORS[zone.status] || '#FFAA00'}44`,
                  borderRadius: '4px',
                  padding: '3px 7px',
                  letterSpacing: '1px',
                }}>
                  {zone.status}
                </div>
              </motion.div>
            ))}

            {/* Safe Route button */}
            <motion.button
              data-testid="activate-safe-route-btn"
              whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(0,230,118,0.4)' }}
              whileTap={{ scale: 0.98 }}
              onClick={handleActivateSafeRoute}
              style={{
                background: safeRouteActive ? 'rgba(0,230,118,0.15)' : 'linear-gradient(135deg, rgba(0,230,118,0.2), rgba(0,217,255,0.1))',
                border: `1px solid ${safeRouteActive ? '#00E676' : 'rgba(0,230,118,0.4)'}`,
                borderRadius: '10px',
                padding: '14px',
                color: '#00E676',
                fontSize: '14px',
                fontFamily: 'var(--font-body)',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                transition: 'all 300ms',
              }}
            >
              <Shield size={16} />
              {safeRouteActive ? 'Safe Route Protocol Active' : 'Activate Safe Route Protocol'}
            </motion.button>

            <AnimatePresence>
              {alertText && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  style={{
                    background: 'rgba(0,230,118,0.06)',
                    border: '1px solid rgba(0,230,118,0.2)',
                    borderRadius: '10px',
                    padding: '12px',
                  }}
                >
                  <p style={{ fontSize: '12px', color: '#00E676', fontFamily: 'var(--font-body)', margin: 0, lineHeight: 1.5 }}>
                    {alertText}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Emergency contacts */}
            <div data-testid="emergency-contacts" style={{ display: 'flex', gap: '8px' }}>
              {[
                { label: 'Police', color: '#7B61FF', icon: Shield },
                { label: 'Ambulance', color: '#FF4D6D', icon: Activity },
                { label: 'Fire Dept', color: '#FF8C00', icon: Siren },
              ].map(({ label, color, icon: Icon }) => (
                <button
                  key={label}
                  data-testid={`emergency-${label.toLowerCase()}`}
                  style={{
                    flex: 1,
                    background: `rgba(${color === '#7B61FF' ? '123,97,255' : color === '#FF4D6D' ? '255,77,109' : '255,140,0'},0.1)`,
                    border: `1px solid ${color}44`,
                    borderRadius: '8px',
                    padding: '10px 6px',
                    color,
                    fontSize: '11px',
                    fontFamily: 'var(--font-body)',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '4px',
                    transition: 'all 200ms',
                  }}
                >
                  <Icon size={14} />
                  {label}
                </button>
              ))}
            </div>

            {/* Weather info */}
            <div style={{
              background: 'rgba(0,217,255,0.05)',
              border: '1px solid rgba(0,217,255,0.15)',
              borderRadius: '10px',
              padding: '12px',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '8px',
            }}>
              {[
                { label: 'Rainfall', value: `${WEATHER_DATA.rainfall} mm/hr` },
                { label: 'Expected', value: `${WEATHER_DATA.expectedRainfall}mm / 3hr` },
                { label: 'Wind', value: `${WEATHER_DATA.windSpeed} km/h` },
                { label: 'Visibility', value: `${WEATHER_DATA.visibility} km` },
              ].map(({ label, value }) => (
                <div key={label}>
                  <div style={{ fontSize: '10px', color: 'rgba(var(--c-text-rgb),0.35)', fontFamily: 'var(--font-body)', textTransform: 'uppercase', letterSpacing: '1px' }}>{label}</div>
                  <div style={{ fontSize: '13px', color: '#00D9FF', fontFamily: 'var(--font-display)', fontWeight: 600 }}>{value}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
