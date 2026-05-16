import { useMemo } from 'react';

/**
 * RainOverlay — reusable animated rain effect for placement over maps / heroes.
 * Position your parent with position:relative. Uses CSS var --rain-color
 * so it adapts to dark / light themes automatically.
 */
export default function RainOverlay({ count = 80, intense = false, style }) {
  const drops = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        dur: (intense ? 0.5 : 0.7) + Math.random() * 0.7,
        delay: Math.random() * 2.5,
        opacity: 0.25 + Math.random() * 0.45,
      })),
    [count, intense]
  );

  return (
    <div className="rain-overlay" style={style} aria-hidden="true">
      {drops.map((d) => (
        <span
          key={d.id}
          className="drop"
          style={{
            left: `${d.left}%`,
            opacity: d.opacity,
            '--dur': `${d.dur}s`,
            '--delay': `${d.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
