import { useRef, useEffect, useState, useMemo } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import { AreaChart, Area, Tooltip, ResponsiveContainer } from 'recharts';
import { Fuel, Wind, MapPin, Clock, TrendingUp } from 'lucide-react';
import { SUSTAINABILITY_DATA } from '../data/mumbaiData';

function generateSparkData(baseValue) {
  return Array.from({ length: 7 }, (_, i) => ({
    day: ['M', 'T', 'W', 'T', 'F', 'S', 'S'][i],
    value: Math.round(baseValue * (0.82 + i * 0.03 + Math.random() * 0.04)),
  }));
}

function AnimatedCounter({ target, decimals = 0, suffix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const ctrl = animate(0, target, {
      duration: 2.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(latest) {
        setDisplay(decimals > 0 ? parseFloat(latest.toFixed(decimals)) : Math.round(latest));
      },
    });
    return () => ctrl.stop();
  }, [isInView, target, decimals]);

  return <span ref={ref}>{decimals > 0 ? display.toFixed(decimals) : display.toLocaleString()}{suffix}</span>;
}

const METRICS = [
  {
    key: 'fuelSaved',
    label: 'Fuel Saved',
    value: 2847,
    unit: 'litres/day',
    trend: 12.4,
    color: '#00E676',
    decimals: 0,
    icon: Fuel,
    punchline: 'Enough to fill 71 fuel tanks daily',
    gradientId: 'grad-fuel',
  },
  {
    key: 'co2Reduced',
    label: 'CO₂ Reduced',
    value: 6.2,
    unit: 'tonnes/day',
    trend: 8.7,
    color: '#00D9FF',
    decimals: 1,
    icon: Wind,
    punchline: 'Equivalent to 284 trees per year',
    gradientId: 'grad-co2',
  },
  {
    key: 'optimizedTrips',
    label: 'Commutes Optimized',
    value: 14230,
    unit: 'journeys/day',
    trend: 19.2,
    color: '#7B61FF',
    decimals: 0,
    icon: MapPin,
    punchline: 'Mumbai\'s entire Western Line daily load',
    gradientId: 'grad-trips',
  },
  {
    key: 'hoursReturned',
    label: 'Hours Returned',
    value: 9400,
    unit: 'hrs/month',
    trend: 14.1,
    color: '#FFAA00',
    decimals: 0,
    icon: Clock,
    punchline: '1 year of human life. Every month.',
    gradientId: 'grad-hours',
  },
];

function MetricCard({ metric }) {
  const sparkData = useMemo(() => generateSparkData(metric.value), [metric.value]);
  const Icon = metric.icon;

  return (
    <motion.div
      data-testid={`sustainability-card-${metric.key}`}
      whileHover={{ y: -3, borderColor: `${metric.color}44` }}
      style={{
        background: 'rgba(var(--c-text-rgb),0.04)',
        border: `1px solid rgba(var(--c-text-rgb),0.08)`,
        borderRadius: '16px',
        padding: '24px',
        backdropFilter: 'blur(20px)',
        transition: 'all 300ms cubic-bezier(0.16, 1, 0.3, 1)',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Subtle glow bg */}
      <div style={{
        position: 'absolute', top: 0, right: 0, width: '120px', height: '120px',
        background: `radial-gradient(circle, ${metric.color}12 0%, transparent 70%)`,
        borderRadius: '50%',
      }} />

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px', position: 'relative' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <Icon size={14} color={metric.color} />
            <span style={{ fontSize: '11px', color: 'rgba(var(--c-text-rgb),0.4)', letterSpacing: '1.5px', textTransform: 'uppercase', fontFamily: 'var(--font-body)' }}>
              {metric.label}
            </span>
          </div>
        </div>
        <div style={{
          display: 'flex', alignItems: 'center', gap: '3px',
          background: `${metric.color}18`, border: `1px solid ${metric.color}33`,
          borderRadius: '6px', padding: '3px 8px',
        }}>
          <TrendingUp size={10} color={metric.color} />
          <span style={{ fontSize: '11px', color: metric.color, fontFamily: 'var(--font-body)', fontWeight: 600 }}>+{metric.trend}%</span>
        </div>
      </div>

      {/* Big counter */}
      <div style={{ marginBottom: '4px' }}>
        <span style={{ fontSize: '42px', fontFamily: 'var(--font-display)', fontWeight: 700, color: metric.color, lineHeight: 1 }}>
          <AnimatedCounter target={metric.value} decimals={metric.decimals} />
        </span>
      </div>
      <div style={{ fontSize: '12px', color: 'rgba(var(--c-text-rgb),0.35)', fontFamily: 'var(--font-body)', marginBottom: '16px' }}>
        {metric.unit}
      </div>

      {/* Sparkline */}
      <ResponsiveContainer width="100%" height={56}>
        <AreaChart data={sparkData} margin={{ top: 2, right: 0, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={metric.gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={metric.color} stopOpacity={0.35} />
              <stop offset="95%" stopColor={metric.color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <Tooltip
            contentStyle={{ background: 'var(--bg-deep)', border: `1px solid ${metric.color}44`, borderRadius: '6px', fontSize: '10px', fontFamily: 'var(--font-body)', color: 'var(--c-text)', padding: '4px 8px' }}
            formatter={(v) => [metric.decimals > 0 ? v.toFixed(metric.decimals) : v.toLocaleString(), metric.unit]}
            labelFormatter={(label) => label}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke={metric.color}
            strokeWidth={1.5}
            fill={`url(#${metric.gradientId})`}
            dot={false}
            activeDot={{ r: 3, fill: metric.color, stroke: 'none' }}
          />
        </AreaChart>
      </ResponsiveContainer>

      {/* Punchline */}
      <div style={{ marginTop: '8px', fontSize: '11px', color: 'rgba(var(--c-text-rgb),0.3)', fontFamily: 'var(--font-body)', fontStyle: 'italic', lineHeight: 1.3 }}>
        {metric.punchline}
      </div>
    </motion.div>
  );
}

export default function SustainabilityDashboard() {
  return (
    <section
      id="sustainability"
      data-testid="sustainability-section"
      className="rsp-section"
      style={{ background: 'var(--bg-page)', padding: '100px 24px' }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ textAlign: 'center', marginBottom: '64px' }}
        >
          <div style={{ fontSize: '11px', color: '#00E676', letterSpacing: '4px', textTransform: 'uppercase', fontFamily: 'var(--font-body)', marginBottom: '12px' }}>
            ENVIRONMENTAL IMPACT
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 700, margin: 0 }}>
            <span style={{ color: 'var(--c-text)' }}>Sustainability </span>
            <span style={{ color: '#00E676' }}>Dashboard</span>
          </h2>
          <p style={{ color: 'rgba(var(--c-text-rgb),0.45)', fontFamily: 'var(--font-body)', marginTop: '12px', maxWidth: '560px', margin: '12px auto 0' }}>
            Every route optimization cascades into real-world fuel savings, carbon reduction, and time returned to Mumbai&apos;s 20 million citizens
          </p>
        </motion.div>

        {/* 4-column metric grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          className="rsp-grid-4col"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '48px' }}
        >
          {METRICS.map((metric, i) => (
            <motion.div
              key={metric.key}
              variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } } }}
            >
              <MetricCard metric={metric} />
            </motion.div>
          ))}
        </motion.div>

        {/* Punch-line banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          style={{
            background: 'linear-gradient(135deg, rgba(0,230,118,0.08), rgba(0,217,255,0.06))',
            border: '1px solid rgba(0,230,118,0.2)',
            borderRadius: '16px',
            padding: '28px 40px',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', width: '400px', height: '200px', background: 'radial-gradient(ellipse, rgba(0,230,118,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />
          <div style={{ fontSize: '13px', color: 'rgba(var(--c-text-rgb),0.4)', fontFamily: 'var(--font-body)', marginBottom: '8px', letterSpacing: '2px', textTransform: 'uppercase' }}>
            THE REAL IMPACT
          </div>
          <div style={{ fontSize: 'clamp(18px, 2.5vw, 26px)', fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--c-text)', lineHeight: 1.3 }}>
            CityNetra has returned{' '}
            <span style={{ color: '#00E676' }}>9,400 hours</span>
            {' '}to Mumbai commuters this month alone.
          </div>
          <div style={{ fontSize: '16px', color: 'rgba(var(--c-text-rgb),0.45)', fontFamily: 'var(--font-body)', marginTop: '8px' }}>
            That&apos;s{' '}
            <span style={{ color: '#00D9FF', fontWeight: 600 }}>over 1 year of human life.</span>
            {' '}Every single month.
          </div>
        </motion.div>
      </div>
    </section>
  );
}
