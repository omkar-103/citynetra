import { useState, useEffect } from 'react';

const clamp = (val, min, max) => Math.min(max, Math.max(min, val));
const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

function generateMetrics() {
  return {
    cityHealthScore: 72,
    activeAlerts: 8,
    vehiclesMonitored: 248430,
    avgSpeed: 23,
    rainIntensity: 62,
    floodRisk: 41,
    airQualityIndex: 87,
    commutesSaved: 14230,
    co2Reduced: 6.2,
    fuelSaved: 2847,
    lastUpdated: new Date(),
  };
}

export function useLiveMetrics() {
  const [metrics, setMetrics] = useState(generateMetrics());

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        cityHealthScore: clamp(prev.cityHealthScore + randInt(-2, 3), 55, 98),
        activeAlerts: clamp(prev.activeAlerts + randInt(-1, 2), 3, 18),
        vehiclesMonitored: prev.vehiclesMonitored + randInt(-120, 200),
        avgSpeed: clamp(prev.avgSpeed + randInt(-3, 3), 14, 45),
        rainIntensity: clamp(prev.rainIntensity + randInt(-5, 5), 0, 100),
        floodRisk: clamp(prev.floodRisk + randInt(-3, 3), 10, 90),
        co2Reduced: parseFloat((prev.co2Reduced + (Math.random() - 0.3) * 0.1).toFixed(1)),
        lastUpdated: new Date(),
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return metrics;
}
