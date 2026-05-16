import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MUMBAI_LOCATIONS } from '../data/mumbaiData';
import { predictCommute } from '../utils/commutePredictor';
import { MapPin, Clock, Zap, Leaf, TrendingDown, Brain } from 'lucide-react';

const TIME_OPTIONS = [
  "06:00","06:30","07:00","07:30","08:00","08:30","09:00","09:30","10:00","10:30",
  "11:00","12:00","13:00","14:00","15:00","16:00","17:00","17:30","18:00","18:30",
  "19:00","19:30","20:00","21:00","22:00","23:00",
];

const LOADING_TEXTS = [
  "Analyzing real-time traffic density...",
  "Cross-referencing rainfall data...",
  "Computing 847 route permutations...",
  "Generating AI recommendation...",
];

const RISK_COLORS = { LOW: '#00E676', MODERATE: '#FFAA00', HIGH: '#FF8C00', CRITICAL: '#FF4D6D' };

const selectStyle = {
  background: 'rgba(var(--c-text-rgb),0.06)',
  border: '1px solid rgba(0,217,255,0.2)',
  borderRadius: '10px',
  padding: '12px 16px',
  color: 'var(--c-text)',
  fontSize: '14px',
  fontFamily: 'var(--font-body)',
  width: '100%',
  cursor: 'pointer',
  outline: 'none',
  appearance: 'none',
  WebkitAppearance: 'none',
};

export default function CommutePredictor() {
  const [origin, setOrigin] = useState('andheri');
  const [destination, setDestination] = useState('bkc');
  const [time, setTime] = useState('08:30');
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [result, setResult] = useState(null);

  const handlePredict = useCallback(() => {
    setLoading(true);
    setResult(null);
    setLoadingStep(0);

    let step = 0;
    const stepInterval = setInterval(() => {
      step++;
      setLoadingStep(step);
      if (step >= LOADING_TEXTS.length - 1) clearInterval(stepInterval);
    }, 400);

    setTimeout(() => {
      clearInterval(stepInterval);
      const prediction = predictCommute(origin, destination, time);
      setResult(prediction);
      setLoading(false);
    }, 1800);
  }, [origin, destination, time]);

  const riskColor = result ? RISK_COLORS[result.riskLevel] : '#00D9FF';

  return (
    <section
      id="ai-predictor"
      data-testid="commute-predictor-section"
      className="rsp-section"
      style={{ background: 'var(--bg-page)', padding: '100px 24px' }}
    >
      <div style={{ maxWidth: '960px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ textAlign: 'center', marginBottom: '48px' }}
        >
          <div style={{ fontSize: '11px', color: '#7B61FF', letterSpacing: '4px', textTransform: 'uppercase', fontFamily: 'var(--font-body)', marginBottom: '12px' }}>
            PREDICTIVE AI ENGINE
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 700, margin: 0, color: 'var(--c-text)' }}>
            AI Commute Intelligence
          </h2>
          <p style={{ color: 'rgba(var(--c-text-rgb),0.45)', fontFamily: 'var(--font-body)', marginTop: '12px' }}>
            Enter your route and departure time for a real-time AI risk assessment
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          style={{
            background: 'rgba(var(--c-text-rgb),0.04)',
            border: '1px solid rgba(0,217,255,0.15)',
            borderRadius: '20px',
            padding: '40px',
            backdropFilter: 'blur(20px)',
          }}
        >
          {/* Input Row */}
          <div className="rsp-form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: '16px', alignItems: 'end', marginBottom: '32px' }}>
            <div>
              <label style={{ fontSize: '11px', color: 'rgba(var(--c-text-rgb),0.5)', letterSpacing: '1.5px', textTransform: 'uppercase', fontFamily: 'var(--font-body)', display: 'block', marginBottom: '8px' }}>
                Origin
              </label>
              <select data-testid="origin-select" value={origin} onChange={e => setOrigin(e.target.value)} style={selectStyle}>
                {MUMBAI_LOCATIONS.map(l => <option key={l.id} value={l.id} style={{ background: 'var(--bg-deep)' }}>{l.name}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize: '11px', color: 'rgba(var(--c-text-rgb),0.5)', letterSpacing: '1.5px', textTransform: 'uppercase', fontFamily: 'var(--font-body)', display: 'block', marginBottom: '8px' }}>
                Destination
              </label>
              <select data-testid="destination-select" value={destination} onChange={e => setDestination(e.target.value)} style={selectStyle}>
                {MUMBAI_LOCATIONS.map(l => <option key={l.id} value={l.id} style={{ background: 'var(--bg-deep)' }}>{l.name}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize: '11px', color: 'rgba(var(--c-text-rgb),0.5)', letterSpacing: '1.5px', textTransform: 'uppercase', fontFamily: 'var(--font-body)', display: 'block', marginBottom: '8px' }}>
                Departure Time
              </label>
              <select data-testid="time-select" value={time} onChange={e => setTime(e.target.value)} style={selectStyle}>
                {TIME_OPTIONS.map(t => <option key={t} value={t} style={{ background: 'var(--bg-deep)' }}>{t}</option>)}
              </select>
            </div>
            <motion.button
              data-testid="predict-route-btn"
              whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(0,217,255,0.4)' }}
              whileTap={{ scale: 0.97 }}
              onClick={handlePredict}
              disabled={loading}
              style={{
                background: loading ? 'rgba(123,97,255,0.3)' : 'linear-gradient(135deg, #00D9FF, #7B61FF)',
                border: 'none',
                borderRadius: '10px',
                padding: '12px 28px',
                color: '#fff',
                fontSize: '14px',
                fontFamily: 'var(--font-body)',
                fontWeight: 600,
                cursor: loading ? 'not-allowed' : 'pointer',
                whiteSpace: 'nowrap',
                height: '44px',
              }}
            >
              {loading ? 'Predicting...' : 'Predict Route'}
            </motion.button>
          </div>

          {/* Loading State */}
          <AnimatePresence>
            {loading && (
              <motion.div
                key="loading"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                style={{ textAlign: 'center', padding: '40px 0' }}
              >
                <div style={{ display: 'inline-block', width: '48px', height: '48px', border: '3px solid rgba(0,217,255,0.2)', borderTop: '3px solid #00D9FF', borderRadius: '50%', animation: 'spin 0.8s linear infinite', marginBottom: '20px' }} />
                <motion.p
                  key={loadingStep}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ color: '#00D9FF', fontFamily: 'var(--font-body)', fontSize: '14px' }}
                >
                  {LOADING_TEXTS[Math.min(loadingStep, LOADING_TEXTS.length - 1)]}
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Results */}
          <AnimatePresence>
            {result && !loading && (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* 4 metric cards */}
                <div className="rsp-grid-4col" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '20px' }}>
                  {[
                    { label: 'URBAN RISK SCORE', value: result.riskScore, suffix: '/100', color: riskColor, icon: Zap, sub: result.riskLevel },
                    { label: 'ESTIMATED DELAY', value: `${result.delayMinutes} min`, color: '#FFAA00', icon: Clock, sub: 'above normal' },
                    { label: 'CARBON SAVED', value: `${result.carbonSaved} kg`, suffix: ' CO₂', color: '#00E676', icon: Leaf, sub: 'vs baseline route' },
                    { label: 'AI CONFIDENCE', value: `${result.confidenceScore}%`, color: '#7B61FF', icon: Brain, sub: 'prediction accuracy' },
                  ].map((m) => (
                    <motion.div
                      key={m.label}
                      whileHover={{ y: -2, borderColor: 'rgba(0,217,255,0.4)' }}
                      style={{
                        background: 'rgba(var(--c-text-rgb),0.05)',
                        border: '1px solid rgba(0,217,255,0.12)',
                        borderRadius: '12px',
                        padding: '16px',
                        textAlign: 'center',
                      }}
                    >
                      <m.icon size={16} color={m.color} style={{ marginBottom: '8px' }} />
                      <div style={{ fontSize: '22px', fontFamily: 'var(--font-display)', fontWeight: 700, color: m.color }}>{m.value}</div>
                      <div style={{ fontSize: '10px', color: 'rgba(var(--c-text-rgb),0.4)', fontFamily: 'var(--font-body)', marginTop: '4px', letterSpacing: '1px', textTransform: 'uppercase' }}>{m.label}</div>
                      <div style={{ fontSize: '11px', color: 'rgba(var(--c-text-rgb),0.35)', fontFamily: 'var(--font-body)' }}>{m.sub}</div>
                    </motion.div>
                  ))}
                </div>

                {/* AI Insight box */}
                <div
                  data-testid="ai-insight-box"
                  style={{
                    background: 'rgba(0,217,255,0.04)',
                    border: '1px solid rgba(0,217,255,0.25)',
                    borderRadius: '12px',
                    padding: '20px',
                    marginBottom: '16px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                    <div style={{
                      background: 'linear-gradient(135deg, #00D9FF, #7B61FF)',
                      borderRadius: '6px',
                      padding: '3px 8px',
                      fontSize: '10px',
                      fontFamily: 'var(--font-body)',
                      fontWeight: 700,
                      color: '#fff',
                      letterSpacing: '1px',
                    }}>AI</div>
                    <span style={{ fontSize: '12px', color: '#00D9FF', fontFamily: 'var(--font-body)', fontWeight: 600 }}>PREDICTIVE INSIGHT</span>
                  </div>
                  <p style={{ color: 'rgba(var(--c-text-rgb),0.8)', fontFamily: 'var(--font-body)', fontSize: '13px', lineHeight: 1.6, fontStyle: 'italic', margin: '0 0 12px' }}>
                    {result.aiInsight}
                  </p>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {[result.origin?.name?.split(' ')[0]?.toUpperCase(), 'TRAFFIC MODEL', `${result.confidenceScore}% CONFIDENCE`].filter(Boolean).map(tag => (
                      <span key={tag} style={{ fontSize: '10px', color: 'rgba(0,217,255,0.7)', border: '1px solid rgba(0,217,255,0.2)', borderRadius: '4px', padding: '2px 8px', fontFamily: 'var(--font-body)', letterSpacing: '0.5px' }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Route timeline */}
                <div
                  data-testid="route-timeline"
                  style={{ display: 'flex', alignItems: 'center', gap: '0', overflow: 'hidden' }}
                >
                  {result.waypoints?.map((wp, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', flex: i === result.waypoints.length - 1 ? 0 : 1 }}>
                      <div style={{ textAlign: 'center', minWidth: '100px' }}>
                        <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: i === 0 ? '#00D9FF' : i === result.waypoints.length - 1 ? '#7B61FF' : '#FFAA00', margin: '0 auto 4px', boxShadow: `0 0 8px ${i === 0 ? '#00D9FF' : i === result.waypoints.length - 1 ? '#7B61FF' : '#FFAA00'}` }} />
                        <div style={{ fontSize: '11px', color: 'rgba(var(--c-text-rgb),0.6)', fontFamily: 'var(--font-body)', lineHeight: 1.2 }}>{wp}</div>
                      </div>
                      {i < result.waypoints.length - 1 && (
                        <div style={{ flex: 1, height: '2px', background: `linear-gradient(90deg, ${i === 0 ? '#00D9FF' : '#FFAA00'}, ${i === 0 ? '#FFAA00' : '#7B61FF'})`, margin: '0 8px', position: 'relative', top: '-8px' }}>
                          <span style={{ position: 'absolute', top: '-16px', left: '50%', transform: 'translateX(-50%)', fontSize: '10px', color: '#FFAA00', fontFamily: 'var(--font-body)', whiteSpace: 'nowrap' }}>
                            ~{Math.round(result.delayMinutes / 2)} min
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Best departure suggestion */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  style={{
                    marginTop: '16px',
                    background: 'rgba(0,230,118,0.06)',
                    border: '1px solid rgba(0,230,118,0.2)',
                    borderRadius: '10px',
                    padding: '12px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                  }}
                >
                  <TrendingDown size={16} color="#00E676" />
                  <span style={{ fontSize: '13px', color: 'rgba(var(--c-text-rgb),0.8)', fontFamily: 'var(--font-body)' }}>
                    <strong style={{ color: '#00E676' }}>Recommend departing {result.bestDeparture?.shiftMinutes} min earlier.</strong>
                    {' '}Saves {result.bestDeparture?.timeSaved} minutes. New estimated delay: {result.bestDeparture?.newDelay} min.
                  </span>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
