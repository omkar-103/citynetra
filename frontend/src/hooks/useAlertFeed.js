import { useState, useEffect } from 'react';
import { ALERT_TYPES, INITIAL_REPORTS, generateAlertMessage } from '../data/mumbaiData';

let alertIdCounter = 100;

function generateAlert() {
  const type = ALERT_TYPES[Math.floor(Math.random() * ALERT_TYPES.length)];
  const zone = type.zones[Math.floor(Math.random() * type.zones.length)];
  const severities = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];
  const severity = severities[Math.floor(Math.random() * severities.length)];
  alertIdCounter++;
  return {
    id: `gen-${alertIdCounter}`,
    type: type.type,
    icon: type.icon,
    color: type.color,
    zone,
    severity,
    message: generateAlertMessage(type.type, zone),
    timestamp: Date.now(),
    trustScore: Math.round(82 + Math.random() * 16),
    upvotes: Math.round(Math.random() * 340),
    verified: Math.random() > 0.3,
    time: 'just now',
    category: type.type,
    location: zone,
    description: generateAlertMessage(type.type, zone),
  };
}

export function useAlertFeed() {
  const [alerts, setAlerts] = useState(INITIAL_REPORTS);

  useEffect(() => {
    let timeoutId;
    const scheduleNext = () => {
      const delay = 8000 + Math.random() * 4000;
      timeoutId = setTimeout(() => {
        setAlerts(prev => [generateAlert(), ...prev.slice(0, 11)]);
        scheduleNext();
      }, delay);
    };
    scheduleNext();
    return () => clearTimeout(timeoutId);
  }, []);

  return alerts;
}
