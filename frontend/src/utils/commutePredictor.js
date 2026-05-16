import { MUMBAI_LOCATIONS, TIME_MULTIPLIERS, AI_INSIGHTS } from '../data/mumbaiData';

function generateAlternateRoutes(origin, destination, riskScore) {
  const routes = [
    { name: "Metro + Auto", via: "Metro Line 2A", delay: Math.max(5, Math.round(riskScore * 0.2)), congestion: "LOW" },
    { name: "Eastern Freeway", via: "Sion-Panvel Hwy", delay: Math.round(riskScore * 0.3), congestion: riskScore > 60 ? "MEDIUM" : "LOW" },
    { name: "Coastal Road", via: "Marine Dr bypass", delay: Math.round(riskScore * 0.35), congestion: "LOW" },
  ];
  return routes;
}

export function predictCommute(originId, destinationId, departureTime) {
  const origin = MUMBAI_LOCATIONS.find(l => l.id === originId);
  const destination = MUMBAI_LOCATIONS.find(l => l.id === destinationId);
  if (!origin || !destination) return null;

  const timeMultiplier = TIME_MULTIPLIERS[departureTime] || 1.0;
  const avgCongestion = (origin.congestionBase + destination.congestionBase) / 2;
  const riskScore = Math.min(100, Math.round(avgCongestion * timeMultiplier));

  const riskLevel = riskScore < 40 ? "LOW" : riskScore < 70 ? "MODERATE" : riskScore < 85 ? "HIGH" : "CRITICAL";
  const delayMinutes = Math.round(riskScore * 0.4 + Math.random() * 8);
  const confidenceScore = Math.round(85 + Math.random() * 12);
  const carbonSaved = (delayMinutes * 0.048).toFixed(1);

  const shiftMinutes = 15 + Math.round(Math.random() * 15);
  const timeSaved = Math.round(delayMinutes * (0.28 + Math.random() * 0.14));
  const newDelay = Math.max(0, delayMinutes - timeSaved);

  const insightIndex = Math.min(AI_INSIGHTS.length - 1, Math.floor((riskScore / 100) * AI_INSIGHTS.length));
  const aiInsight = AI_INSIGHTS[insightIndex];

  const waypoints = getWaypoints(origin, destination);

  return {
    riskScore,
    riskLevel,
    delayMinutes,
    confidenceScore,
    carbonSaved,
    bestDeparture: { shiftMinutes, newDelay, timeSaved },
    aiInsight,
    alternateRoutes: generateAlternateRoutes(origin, destination, riskScore),
    waypoints,
    origin,
    destination,
  };
}

function getWaypoints(origin, destination) {
  const midpoints = [
    "Dharavi Junction",
    "Sion Circle",
    "LBS Marg",
    "Eastern Freeway",
    "Western Express Hwy",
    "SV Road",
    "Mahim Causeway",
  ];
  const mid = midpoints[Math.floor(Math.random() * midpoints.length)];
  return [origin.name, mid, destination.name];
}
