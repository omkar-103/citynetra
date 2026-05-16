import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Droplets, Car, AlertTriangle, Train, Navigation, CloudRain, Users, X, Plus, ChevronUp } from 'lucide-react';
import { INITIAL_REPORTS, ALERT_TYPES, generateAlertMessage } from '../data/mumbaiData';

const CATEGORY_CONFIG = {
  FLOODING:     { icon: Droplets,      color: '#00D9FF',  bg: 'rgba(0,217,255,0.08)'  },
  POTHOLE:      { icon: AlertTriangle, color: '#FFAA00',  bg: 'rgba(255,170,0,0.08)'  },
  TRAIN:        { icon: Train,         color: '#7B61FF',  bg: 'rgba(123,97,255,0.08)' },
  ACCIDENT:     { icon: AlertTriangle, color: '#FF4D6D',  bg: 'rgba(255,77,109,0.08)' },
  ROAD_CLOSURE: { icon: Car,           color: '#FF8C00',  bg: 'rgba(255,140,0,0.08)'  },
  CONGESTION:   { icon: Car,           color: '#FFAA00',  bg: 'rgba(255,170,0,0.08)'  },
  CROWD:        { icon: Users,         color: '#7B61FF',  bg: 'rgba(123,97,255,0.08)' },
  WEATHER:      { icon: CloudRain,     color: '#00D9FF',  bg: 'rgba(0,217,255,0.08)'  },
};

const SEV_COLORS = { CRITICAL: '#FF4D6D', HIGH: '#FF8C00', MEDIUM: '#FFAA00', LOW: '#00E676' };

const ZONE_RINGS = [
  { name: 'Western', reports: 8,  color: '#00D9FF', radius: 46 },
  { name: 'Central', reports: 12, color: '#FF4D6D', radius: 64 },
  { name: 'Eastern', reports: 5,  color: '#FFAA00', radius: 82 },
  { name: 'South',   reports: 4,  color: '#00E676', radius: 100 },
  { name: 'Thane',   reports: 3,  color: '#7B61FF', radius: 115 },
];

let feedCounter = 200;
function generateFeedItem() {
  feedCounter++;
  const type = ALERT_TYPES[Math.floor(Math.random() * ALERT_TYPES.length)];
  const zone = type.zones[Math.floor(Math.random() * type.zones.length)];
  const cats = ['FLOODING','CONGESTION','ACCIDENT','CROWD','WEATHER','TRAIN','POTHOLE'];
  const category = cats[Math.floor(Math.random() * cats.length)];
  return {
    id: `feed-${feedCounter}`,
    category,
    location: zone,
    severity: ['CRITICAL','HIGH','MEDIUM','LOW'][Math.floor(Math.random() * 4)],
    trustScore: Math.round(82 + Math.random() * 16),
    upvotes: Math.round(20 + Math.random() * 300),
    time: 'just now',
    description: generateAlertMessage(type.type, zone),
    isNew: true,
  };
}

function ReportCard({ report, isNew }) {
  const cfg = CATEGORY_CONFIG[report.category] || CATEGORY_CONFIG.CONGESTION;
  const Icon = cfg.icon;
  const [upvotes, setUpvotes] = useState(report.upvotes);
  const [voted, setVoted] = useState(false);

  return (
    <motion.div
      layout
      initial={isNew ? { opacity: 0, y: -40, scale: 0.97 } : { opacity: 1, y: 0 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      data-testid={`feed-card-${report.id}`}
      style={{
        background: cfg.bg,
        border: `1px solid ${cfg.color}22`,
        borderRadius: '12px',
        padding: '14px',
        marginBottom: '8px',
        flexShrink: 0,
      }}
    >
      <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
        {/* Icon + badge */}
        <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: `${cfg.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Icon size={15} color={cfg.color} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '3px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '10px', fontFamily: 'var(--font-body)', fontWeight: 700, color: cfg.color, letterSpacing: '1.5px' }}>
              {report.category}
            </span>
            <span style={{ fontSize: '10px', color: SEV_COLORS[report.severity], fontFamily: 'var(--font-body)', border: `1px solid ${SEV_COLORS[report.severity]}44`, borderRadius: '3px', padding: '1px 5px' }}>
              {report.severity}
            </span>
          </div>
          <div style={{ fontSize: '12px', fontFamily: 'var(--font-body)', fontWeight: 600, color: 'var(--c-text)', marginBottom: '2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {report.location}
          </div>
          <div style={{ fontSize: '11px', color: 'rgba(var(--c-text-rgb),0.45)', fontFamily: 'var(--font-body)', lineHeight: 1.4, marginBottom: '8px' }}>
            {report.description.substring(0, 80)}{report.description.length > 80 ? '…' : ''}
          </div>
          {/* Trust bar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
            <span style={{ fontSize: '10px', color: 'rgba(var(--c-text-rgb),0.35)', fontFamily: 'var(--font-body)' }}>Trust</span>
            <div style={{ flex: 1, height: '3px', background: 'rgba(var(--c-text-rgb),0.08)', borderRadius: '2px', overflow: 'hidden' }}>
              <div style={{ width: `${report.trustScore}%`, height: '100%', background: `linear-gradient(90deg, ${cfg.color}, #00E676)`, borderRadius: '2px' }} />
            </div>
            <span style={{ fontSize: '10px', color: cfg.color, fontFamily: 'var(--font-body)', fontWeight: 600 }}>{report.trustScore}%</span>
          </div>
          {/* Footer row */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              onClick={() => { if (!voted) { setUpvotes(u => u + 1); setVoted(true); }}}
              style={{
                display: 'flex', alignItems: 'center', gap: '4px',
                background: voted ? `${cfg.color}25` : 'rgba(var(--c-text-rgb),0.05)',
                border: `1px solid ${voted ? cfg.color : 'rgba(var(--c-text-rgb),0.1)'}`,
                borderRadius: '6px', padding: '3px 8px', cursor: 'pointer',
                color: voted ? cfg.color : 'rgba(var(--c-text-rgb),0.5)',
                fontSize: '11px', fontFamily: 'var(--font-body)',
                transition: 'all 200ms',
              }}
            >
              <ChevronUp size={11} />
              {upvotes}
            </button>
            {report.trustScore > 88 && (
              <span style={{ fontSize: '10px', color: '#00E676', fontFamily: 'var(--font-body)', display: 'flex', alignItems: 'center', gap: '3px' }}>
                ✓ Verified by AI
              </span>
            )}
            <span style={{ fontSize: '10px', color: 'rgba(var(--c-text-rgb),0.25)', fontFamily: 'var(--font-body)', marginLeft: 'auto' }}>{report.time}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ZoneDensityRings({ reports }) {
  const maxR = 12;
  const cx = 130, cy = 130;
  return (
    <svg width="260" height="260" style={{ display: 'block', margin: '0 auto' }}>
      {/* Center label */}
      <text x={cx} y={cy - 8} textAnchor="middle" fill="rgba(var(--c-text-rgb),0.5)" fontSize="10" fontFamily="Outfit, sans-serif">REPORT</text>
      <text x={cx} y={cy + 8} textAnchor="middle" fill="rgba(var(--c-text-rgb),0.5)" fontSize="10" fontFamily="Outfit, sans-serif">DENSITY</text>
      {ZONE_RINGS.map((zone, i) => {
        const circumference = 2 * Math.PI * zone.radius;
        const fillRatio = Math.min(zone.reports / maxR, 1);
        const dashFill = fillRatio * circumference;
        return (
          <g key={zone.name}>
            {/* Background track */}
            <circle cx={cx} cy={cy} r={zone.radius} fill="none" stroke={`${zone.color}18`} strokeWidth="6" />
            {/* Filled arc */}
            <motion.circle
              cx={cx} cy={cy} r={zone.radius}
              fill="none" stroke={zone.color} strokeWidth="6"
              strokeDasharray={`${dashFill} ${circumference}`}
              strokeDashoffset={circumference * 0.25}
              strokeLinecap="round"
              style={{ filter: `drop-shadow(0 0 4px ${zone.color})` }}
              initial={{ strokeDasharray: `0 ${circumference}` }}
              whileInView={{ strokeDasharray: `${dashFill} ${circumference}` }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            />
            {/* Zone label */}
            <text
              x={cx + zone.radius + 8}
              y={cy + 4}
              fill={zone.color}
              fontSize="9"
              fontFamily="Outfit, sans-serif"
              opacity="0.8"
            >{zone.name} ({zone.reports})</text>
          </g>
        );
      })}
    </svg>
  );
}

function SubmitModal({ onClose }) {
  const [form, setForm] = useState({ category: 'POTHOLE', location: '', description: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!form.location) return;
    setSubmitted(true);
    setTimeout(onClose, 2500);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(var(--bg-page-rgb),0.85)',
        backdropFilter: 'blur(8px)', zIndex: 9999,
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px',
      }}
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ scale: 0.92, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.92, y: 20 }}
        style={{
          background: 'rgba(7,20,38,0.98)',
          border: '1px solid rgba(0,217,255,0.2)',
          borderRadius: '20px',
          padding: '32px',
          width: '100%',
          maxWidth: '480px',
          position: 'relative',
        }}
      >
        <button onClick={onClose} style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(var(--c-text-rgb),0.4)' }}>
          <X size={18} />
        </button>
        {submitted ? (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{ fontSize: '32px', marginBottom: '12px' }}>✓</div>
            <div style={{ color: '#00E676', fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 600 }}>Report Submitted</div>
            <div style={{ color: 'rgba(var(--c-text-rgb),0.4)', fontFamily: 'var(--font-body)', fontSize: '13px', marginTop: '6px' }}>AI verification in progress...</div>
          </div>
        ) : (
          <>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 700, color: 'var(--c-text)', marginBottom: '24px' }}>Submit City Report</h3>
            {[
              { label: 'Category', node: (
                <select
                  value={form.category}
                  onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                  style={{ width: '100%', background: 'rgba(var(--c-text-rgb),0.05)', border: '1px solid rgba(0,217,255,0.2)', borderRadius: '8px', padding: '10px 12px', color: 'var(--c-text)', fontFamily: 'var(--font-body)', fontSize: '13px', outline: 'none' }}
                >
                  {Object.keys(CATEGORY_CONFIG).map(k => <option key={k} value={k} style={{ background: 'var(--bg-deep)' }}>{k}</option>)}
                </select>
              )},
              { label: 'Location', node: (
                <input
                  placeholder="e.g. SV Road near Vile Parle flyover"
                  value={form.location}
                  onChange={e => setForm(f => ({ ...f, location: e.target.value }))}
                  style={{ width: '100%', background: 'rgba(var(--c-text-rgb),0.05)', border: '1px solid rgba(0,217,255,0.2)', borderRadius: '8px', padding: '10px 12px', color: 'var(--c-text)', fontFamily: 'var(--font-body)', fontSize: '13px', outline: 'none' }}
                />
              )},
              { label: 'Description', node: (
                <textarea
                  placeholder="Describe the issue..."
                  value={form.description}
                  onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  rows={3}
                  style={{ width: '100%', background: 'rgba(var(--c-text-rgb),0.05)', border: '1px solid rgba(0,217,255,0.2)', borderRadius: '8px', padding: '10px 12px', color: 'var(--c-text)', fontFamily: 'var(--font-body)', fontSize: '13px', outline: 'none', resize: 'none' }}
                />
              )},
            ].map(({ label, node }) => (
              <div key={label} style={{ marginBottom: '16px' }}>
                <label style={{ fontSize: '11px', color: 'rgba(var(--c-text-rgb),0.5)', letterSpacing: '1.5px', textTransform: 'uppercase', fontFamily: 'var(--font-body)', display: 'block', marginBottom: '6px' }}>{label}</label>
                {node}
              </div>
            ))}
            <motion.button
              data-testid="submit-report-submit-btn"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSubmit}
              style={{
                width: '100%', background: 'linear-gradient(135deg, #00D9FF, #7B61FF)',
                border: 'none', borderRadius: '10px', padding: '12px',
                color: '#fff', fontFamily: 'var(--font-body)', fontWeight: 600,
                fontSize: '14px', cursor: 'pointer',
              }}
            >
              Submit & AI Verify
            </motion.button>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function CommunityFeed() {
  const [reports, setReports] = useState(INITIAL_REPORTS);
  const [showModal, setShowModal] = useState(false);
  const feedRef = useRef(null);
  const pausedRef = useRef(false);

  // Auto-scroll
  useEffect(() => {
    let animId;
    const scroll = () => {
      if (!pausedRef.current && feedRef.current) {
        feedRef.current.scrollTop += 0.6;
        if (feedRef.current.scrollTop >= feedRef.current.scrollHeight - feedRef.current.clientHeight - 2) {
          feedRef.current.scrollTop = 0;
        }
      }
      animId = requestAnimationFrame(scroll);
    };
    animId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animId);
  }, []);

  // New report every 8s
  useEffect(() => {
    let tid;
    const schedule = () => {
      tid = setTimeout(() => {
        setReports(prev => [generateFeedItem(), ...prev.slice(0, 11)]);
        schedule();
      }, 8000 + Math.random() * 3000);
    };
    schedule();
    return () => clearTimeout(tid);
  }, []);

  return (
    <section
      id="community-pulse"
      data-testid="community-feed-section"
      className="rsp-section"
      style={{ background: 'linear-gradient(180deg, var(--bg-page) 0%, var(--bg-deep) 50%, var(--bg-page) 100%)', padding: '100px 24px' }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ textAlign: 'center', marginBottom: '60px' }}
        >
          <div style={{ fontSize: '11px', color: '#7B61FF', letterSpacing: '4px', textTransform: 'uppercase', fontFamily: 'var(--font-body)', marginBottom: '12px' }}>
            CROWDSOURCED INTELLIGENCE
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 700, margin: 0 }}>
            <span style={{ color: 'var(--c-text)' }}>Community </span>
            <span style={{ color: '#7B61FF' }}>Pulse Feed</span>
          </h2>
          <p style={{ color: 'rgba(var(--c-text-rgb),0.45)', fontFamily: 'var(--font-body)', marginTop: '12px' }}>
            Live citizen reports AI-verified in under 4 seconds — trust-scored and geo-validated
          </p>
        </motion.div>

        <div className="rsp-grid-side" style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '32px', alignItems: 'start' }}>
          {/* Feed */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              ref={feedRef}
              data-testid="community-feed-list"
              onMouseEnter={() => { pausedRef.current = true; }}
              onMouseLeave={() => { pausedRef.current = false; }}
              className="rsp-feed"
              style={{
                height: '560px',
                overflowY: 'auto',
                paddingRight: '8px',
                scrollbarWidth: 'none',
              }}
            >
              <AnimatePresence initial={false}>
                {reports.map((r, i) => (
                  <ReportCard key={r.id} report={r} isNew={i === 0 && r.isNew} />
                ))}
              </AnimatePresence>
            </div>

            {/* Submit button */}
            <div style={{ marginTop: '20px', textAlign: 'center' }}>
              <motion.button
                data-testid="submit-report-btn"
                whileHover={{ scale: 1.03, borderColor: 'rgba(0,217,255,0.6)', boxShadow: '0 0 20px rgba(0,217,255,0.15)' }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setShowModal(true)}
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(0,217,255,0.3)',
                  borderRadius: '10px',
                  padding: '12px 32px',
                  color: '#00D9FF',
                  fontSize: '14px',
                  fontFamily: 'var(--font-body)',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'all 300ms',
                }}
              >
                <Plus size={16} />
                Submit Report
              </motion.button>
            </div>
          </motion.div>

          {/* Zone Density */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{
              background: 'rgba(var(--c-text-rgb),0.04)',
              border: '1px solid rgba(0,217,255,0.12)',
              borderRadius: '16px',
              padding: '24px',
              backdropFilter: 'blur(20px)',
            }}
          >
            <div style={{ fontSize: '11px', color: 'rgba(var(--c-text-rgb),0.4)', letterSpacing: '2px', textTransform: 'uppercase', fontFamily: 'var(--font-body)', marginBottom: '20px', textAlign: 'center' }}>
              INCIDENT DENSITY BY ZONE
            </div>
            <ZoneDensityRings reports={reports} />
            <div style={{ marginTop: '16px' }}>
              {ZONE_RINGS.map(zone => (
                <div key={zone.name} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '5px 0' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: zone.color, boxShadow: `0 0 6px ${zone.color}` }} />
                  <span style={{ fontSize: '12px', color: 'rgba(var(--c-text-rgb),0.6)', fontFamily: 'var(--font-body)', flex: 1 }}>{zone.name}</span>
                  <span style={{ fontSize: '12px', color: zone.color, fontFamily: 'var(--font-display)', fontWeight: 600 }}>{zone.reports} reports</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid rgba(var(--c-text-rgb),0.06)' }}>
              <div style={{ fontSize: '11px', color: 'rgba(var(--c-text-rgb),0.3)', fontFamily: 'var(--font-body)', textAlign: 'center' }}>
                AI verification: <span style={{ color: '#00E676' }}>avg 3.8 sec</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {showModal && <SubmitModal onClose={() => setShowModal(false)} />}
      </AnimatePresence>
    </section>
  );
}
