export const MUMBAI_LOCATIONS = [
  { id: "andheri", name: "Andheri Station", lat: 19.1197, lng: 72.8467, zone: "western", congestionBase: 72 },
  { id: "bkc", name: "Bandra Kurla Complex", lat: 19.0665, lng: 72.8680, zone: "central", congestionBase: 85 },
  { id: "dadar", name: "Dadar Station", lat: 19.0178, lng: 72.8478, zone: "central", congestionBase: 78 },
  { id: "cst", name: "Chhatrapati Shivaji Terminus", lat: 18.9398, lng: 72.8354, zone: "south", congestionBase: 65 },
  { id: "lower-parel", name: "Lower Parel", lat: 18.9989, lng: 72.8309, zone: "central", congestionBase: 80 },
  { id: "dharavi", name: "Dharavi Junction", lat: 19.0368, lng: 72.8552, zone: "central", congestionBase: 60 },
  { id: "sion", name: "Sion Circle", lat: 19.0390, lng: 72.8619, zone: "eastern", congestionBase: 55 },
  { id: "ghatkopar", name: "Ghatkopar Station", lat: 19.0869, lng: 72.9100, zone: "eastern", congestionBase: 68 },
  { id: "borivali", name: "Borivali Station", lat: 19.2320, lng: 72.8567, zone: "western", congestionBase: 62 },
  { id: "malad", name: "Malad Station", lat: 19.1869, lng: 72.8480, zone: "western", congestionBase: 57 },
  { id: "mulund", name: "Mulund West", lat: 19.1720, lng: 72.9560, zone: "eastern", congestionBase: 48 },
  { id: "powai", name: "Powai Lake", lat: 19.1197, lng: 72.9051, zone: "eastern", congestionBase: 42 },
  { id: "navi-mumbai", name: "Vashi, Navi Mumbai", lat: 19.0768, lng: 73.0080, zone: "navi", congestionBase: 38 },
  { id: "juhu", name: "Juhu Beach", lat: 19.0979, lng: 72.8264, zone: "western", congestionBase: 45 },
  { id: "versova", name: "Versova", lat: 19.1319, lng: 72.8157, zone: "western", congestionBase: 40 },
  { id: "kurla", name: "Kurla Station", lat: 19.0728, lng: 72.8826, zone: "central", congestionBase: 74 },
  { id: "thane", name: "Thane Station", lat: 19.1940, lng: 72.9615, zone: "thane", congestionBase: 66 },
  { id: "worli", name: "Worli Sea Face", lat: 19.0176, lng: 72.8148, zone: "south", congestionBase: 53 },
  { id: "marine-drive", name: "Marine Drive", lat: 18.9441, lng: 72.8238, zone: "south", congestionBase: 44 },
  { id: "colaba", name: "Colaba Causeway", lat: 18.9067, lng: 72.8147, zone: "south", congestionBase: 50 },
];

export const TIME_MULTIPLIERS = {
  "06:00": 0.4, "06:30": 0.5, "07:00": 0.8, "07:30": 1.0,
  "08:00": 1.4, "08:30": 1.6, "09:00": 1.5, "09:30": 1.3,
  "10:00": 1.1, "10:30": 0.9, "11:00": 0.8, "12:00": 0.85,
  "13:00": 0.9, "14:00": 0.85, "15:00": 0.8, "16:00": 1.0,
  "17:00": 1.3, "17:30": 1.5, "18:00": 1.6, "18:30": 1.5,
  "19:00": 1.3, "19:30": 1.1, "20:00": 0.9, "21:00": 0.7,
  "22:00": 0.5, "23:00": 0.4,
};

export const AI_INSIGHTS = [
  "Traffic flow nominal across all monitored corridors. AI-optimized signal timing deployed on 14 arterial intersections. Current city stress index well within operating parameters.",
  "Low-intensity congestion detected at Worli Sea Face egress point. 12% above baseline vehicle density. BEST bus rescheduling initiated to absorb demand. No action required from commuters at this time.",
  "Moderate rainfall advisory for Mumbai South zone. Expected 18mm accumulation over next 2 hours. Recommend monitoring Hindmata underpass water level sensors currently reading 8cm above normal.",
  "Ghatkopar-Vikhroli connector showing 28% above-baseline traffic density. Coordinating with Eastern Freeway traffic management for demand redistribution. Estimated 12-minute delay on E-W corridors.",
  "Borivali station crowd index approaching threshold levels for Saturday afternoon pattern. Pre-emptive crowd management teams deployed. Recommend using platform 3 for Western Line departures.",
  "Moderate congestion surge of 34% above baseline detected on Western Express Highway near Goregaon flyover, cross-referenced with 3.2mm/hr rainfall accumulation data. SV Road alternate route showing 18-minute advantage.",
  "Kurla station area congestion cluster identified — school dismissal pattern + BEST bus convergence creating 41% above-normal density. Signal optimization deployed across 6 intersections in Kurla East.",
  "Lower Parel commercial corridor exhibiting recursive congestion consistent with Friday evening office evacuation. 1.8km vehicle queue on Senapati Bapat Marg. Monorail via Parel reduces journey by 31 minutes with 89% seat availability.",
  "High congestion probability (84%) detected near Bandra Kurla Complex due to simultaneous office shift convergence and 3.8mm/hr rainfall accumulation. Departing 16 minutes earlier reduces expected travel time by 28 minutes and bypasses the Dharavi signal cluster.",
  "Western Express Highway showing 41% above-baseline density near Goregaon flyover. Cross-referencing with Metro Line 7 disruption reports, recommend Eastern Express via Ghatkopar as alternate — projected 19-minute advantage.",
  "Dadar station footfall has exceeded 94th percentile threshold for this time window. Simultaneous crowd surge from Central Railway and BEST bus terminus convergence detected. AI-suggested 22-minute departure delay reduces platform wait by approximately 14 minutes.",
  "Monsoon Severity Index currently at 67/100 for Mumbai North zone. Three waterlogging-prone underpasses showing pre-flood moisture signatures. Route optimization redirects via SV Road — 7-minute overhead, 94% flood-safety confidence.",
  "AI detected tri-point congestion convergence at Sion Circle: hospital ambulance corridor + school shift + market delivery trucks. Probability of full gridlock in 23 minutes: 76%. Immediate diversion via Eastern Freeway recommended.",
  "Bandra-Worli Sea Link traffic flow at 78% capacity approaching threshold for dynamic toll pricing. Wind speed advisory (31 km/h gusts) issued for bridge section. Recommend crossing within next 18 minutes or post 21:00.",
  "Andheri station footfall at 91st percentile for this time window. Office shift convergence + BEST bus clustering detected. AI suggests 22-minute delay reduces wait time by 14 minutes and avoids peak surge window at 18:42-19:15.",
  "Chembur-Kurla connector showing 340% above-normal heavy vehicle density — attributed to JNPT port clearance. Signal optimization deployed — estimated 12-minute reduction in passenger vehicle delay across 6 intersections.",
  "CRITICAL: Congestion surge of 34% above baseline on Western Express Highway near Goregaon flyover. 3.2mm/hr rainfall cross-reference confirms high flood-risk corridor. Departing 31 minutes earlier eliminates 89% of expected delay with 94% confidence.",
  "Flood risk model flagged Hindmata underpass at 73% inundation probability given current 4.2mm/hr rainfall rate and Mithi River upstream gauge reading. Pre-emptive safe route via Tilak Bridge activated — adds 9 minutes, eliminates flood risk.",
  "Mumbai Suburban Railway Western Line running 14-minute delay across all services due to signal failure at Andheri. AI recalculated 2,300 real-time commuter routes. Bus-Metro-Auto combination optimal: 38 min vs 54 min delayed train.",
  "CRITICAL: BKC zone at maximum congestion threshold (97th percentile). Simultaneous office egress from 3 major corporate campuses detected. Probability of gridlock in 18 minutes: 82%. Immediate rerouting via Eastern Freeway strongly recommended.",
  "Extreme congestion event in progress. BKC-Dharavi-Sion triangle showing cascading congestion propagation. AI emergency routing active — diverting 1,247 vehicles via Mahim Causeway and Eastern Freeway alternate corridors.",
  "EMERGENCY LEVEL congestion across central Mumbai. Multiple arterial failures detected. AI Safe Route Protocol activated — all available alternate corridors computed and displayed. Expected clearance time: 47 minutes from activation.",
  "Powai-BKC tech corridor traffic intelligence: Hiranandani peak egress detected 22 minutes ahead of baseline. 847 vehicle surge modelled on Saki Vihar Road. Recommended departure at 17:23 avoids 41-minute delay window beginning 17:45.",
  "Marine Drive and Nariman Point corridor operating at 34% capacity — optimal for scenic south Mumbai commute. Attributed to ongoing MMRDA construction diverting traffic to Pedder Road. Window closes approximately 19:30.",
  "Smart parking intelligence: 76 available MCGM spaces near CST within 400m radius. Street parking demand index: 94 (near-full). Recommending pre-booking at Chatrapati Shivaji Marg multilevel — 12 minutes walk to destination, 23% cost saving.",
  "Real-time air quality index near Vikhroli industrial zone: 147 AQI (Moderate). Combined with current heat index of 36°C, recommend enclosed transit options. AC local train via Kurla-Thane corridor reduces heat exposure by 94%.",
  "Crowd density neural model predicts 91% probability of Andheri station overcrowding between 18:42–19:15 based on: office shift patterns (8,400 workers), BEST bus clustering, and auto-rickshaw queue buildup at western entrance.",
  "Eastern Freeway showing rare zero-congestion window: 100% lanes clear, 58 km/h average speed. Anomaly cross-referenced with IPL match diversion drawing 40% of central Mumbai traffic toward Wankhede. Window expected until 22:15.",
  "Mulund-Airoli bridge capacity utilisation at 23% — significantly below baseline for this time window. Recommended for Thane-to-BKC commuters as alternate to congested LBS Marg. Saves 27 minutes, 94% confidence.",
  "Colaba to Andheri night commute analysis: Coastal Road showing 18 km/h average — 3x faster than Western Express Highway at current load. AI recommends coastal routing for all South-to-North night journeys until 01:00.",
  "CST area pedestrian density at 78th percentile. Combined foot traffic and 3 concurrent BEST bus arrivals creating platform approach gridlock. Delay of 8 minutes before boarding recommended. Use Gates 4-6 for faster access.",
  "Versova-Andheri-Ghatkopar Metro Line 1 showing 94% seat occupancy across last 4 services. AI predicts 6-minute wait at Andheri interchange if arriving after 18:30. Pre-positioning at Chakala junction saves 11 minutes total.",
  "Thane-CST Harbour Line disrupted due to track maintenance at Wadala Road. 19-minute delay cascading across 8 downstream stations. AI recalculated routes for 1,840 affected passengers. BEST route 340 + Metro serves 73% of affected demand.",
  "Dharavi junction vehicle classification data shows 62% increase in two-wheeler density versus baseline. Micro-congestion pattern consistent with monsoon avoidance behavior. Pedestrian bridge at 90th Street recommended for last-mile connectivity.",
  "Juhu Beach approach roads showing elevated tourist traffic density — 44% above weekend baseline attributed to low tide advisory. Versova link road clear. AI rerouting of 340 Ola/Uber vehicles already active, reducing estimated wait from 18 to 7 minutes.",
];

export const ALERT_TYPES = [
  { type: "FLOOD", icon: "droplets", color: "#00D9FF", zones: ["Hindmata", "Milan Subway", "Andheri Subway", "Kurla Low-lying"] },
  { type: "CONGESTION", icon: "car", color: "#FFAA00", zones: ["WEH Goregaon", "BKC Junction", "Dadar TT", "Sion Circle"] },
  { type: "ACCIDENT", icon: "alert-triangle", color: "#FF4D6D", zones: ["Eastern Freeway KM 4", "Jogeshwari-Vikhroli Link Rd", "Western Express Hwy KM 12"] },
  { type: "CROWD", icon: "users", color: "#7B61FF", zones: ["Andheri Station", "Dadar Station", "Borivali Platform 1", "CST Main Concourse"] },
  { type: "WEATHER", icon: "cloud-rain", color: "#00D9FF", zones: ["Mumbai North", "Mumbai South", "Thane District", "Navi Mumbai"] },
  { type: "ROUTE_OPT", icon: "navigation", color: "#00E676", zones: ["WEH", "SV Road", "LBS Marg", "Eastern Freeway"] },
];

export const INITIAL_REPORTS = [
  { id: "r1", category: "FLOODING", location: "Hindmata underpass, Dadar", severity: "CRITICAL", trustScore: 98, upvotes: 512, time: "3 min ago", description: "Water level at knee height. Complete closure expected within 20 minutes." },
  { id: "r2", category: "POTHOLE", location: "SV Road near Vile Parle flyover", severity: "HIGH", trustScore: 94, upvotes: 247, time: "8 min ago", description: "3 large potholes spanning full left lane. Reported by 12 users." },
  { id: "r3", category: "TRAIN", location: "Andheri Station Platform 1", severity: "HIGH", trustScore: 91, upvotes: 389, time: "5 min ago", description: "Extreme crowding. 14-minute delay on all Western Line services." },
  { id: "r4", category: "ACCIDENT", location: "Eastern Freeway KM 4.2", severity: "MEDIUM", trustScore: 87, upvotes: 134, time: "22 min ago", description: "Fender bender, right lane blocked. Police on scene." },
  { id: "r5", category: "ROAD_CLOSURE", location: "Bandra Linking Road", severity: "MEDIUM", trustScore: 88, upvotes: 167, time: "41 min ago", description: "MCGM water main repair. Expected reopening 22:00." },
  { id: "r6", category: "FLOODING", location: "Milan Subway, Vile Parle", severity: "HIGH", trustScore: 92, upvotes: 298, time: "11 min ago", description: "18cm water accumulation above drain threshold. One lane closed. AI confidence 94%." },
  { id: "r7", category: "CONGESTION", location: "BKC Junction", severity: "HIGH", trustScore: 96, upvotes: 445, time: "2 min ago", description: "97th percentile vehicle density detected. Office egress surge from 3 corporate campuses." },
  { id: "r8", category: "CROWD", location: "Dadar Station West", severity: "HIGH", trustScore: 93, upvotes: 321, time: "7 min ago", description: "Crowd surge at 89th percentile. Crowd management teams deployed. Use eastern entrance." },
  { id: "r9", category: "POTHOLE", location: "LBS Marg, Kurla West", severity: "MEDIUM", trustScore: 85, upvotes: 112, time: "35 min ago", description: "2 potholes in fast lane causing lane change disruptions." },
  { id: "r10", category: "WEATHER", location: "Mumbai North", severity: "HIGH", trustScore: 97, upvotes: 634, time: "1 min ago", description: "Heavy rainfall 4.2mm/hr. Three flood-prone underpasses showing pre-saturation readings." },
  { id: "r11", category: "TRAIN", location: "Borivali Station", severity: "MEDIUM", trustScore: 89, upvotes: 178, time: "18 min ago", description: "AC local overcrowding on Platform 2. Next 3 services at 90%+ capacity." },
  { id: "r12", category: "ACCIDENT", location: "Bandra-Worli Sea Link Km 3", severity: "LOW", trustScore: 82, upvotes: 67, time: "52 min ago", description: "Vehicle breakdown in slow lane. One lane clear. Tow truck en route." },
];

export const SUSTAINABILITY_DATA = {
  fuelSaved: { value: 2847, unit: "litres/day", trend: 12.4 },
  co2Reduced: { value: 6.2, unit: "tonnes CO\u2082/day", trend: 8.7 },
  optimizedTrips: { value: 14230, unit: "journeys/day", trend: 19.2 },
  hoursReturned: { value: 9400, unit: "hrs/month", trend: 14.1 },
};

export const WEATHER_DATA = {
  temperature: 31,
  humidity: 87,
  rainfall: 3.8,
  expectedRainfall: 87,
  windSpeed: 24,
  monsoonSeverityIndex: 67,
  floodAlertLevel: "ORANGE",
  visibility: 2.4,
  lastReading: "2 min ago",
};

export const FLOOD_ZONES = [
  { name: "Kurla Low-lying Zone", risk: 82, status: "CRITICAL", coords: [[19.072,72.879],[19.079,72.886],[19.068,72.891]], waterLevel: "41cm — approaching closure threshold" },
  { name: "Hindmata, Dadar", risk: 78, status: "HIGH", coords: [[19.014,72.838],[19.020,72.845],[19.011,72.849]], waterLevel: "32cm above normal" },
  { name: "Andheri Subway", risk: 69, status: "HIGH", coords: [[19.118,72.842],[19.124,72.850],[19.115,72.855]], waterLevel: "24cm above normal" },
  { name: "Milan Subway, Vile Parle", risk: 61, status: "MODERATE", coords: [[19.086,72.826],[19.092,72.833],[19.083,72.838]], waterLevel: "18cm above drain" },
  { name: "SCLR Underpass", risk: 44, status: "MODERATE", coords: [[19.075,72.860],[19.080,72.866],[19.070,72.870]], waterLevel: "11cm above normal" },
];

export const MAP_MARKERS = [
  { id: "bkc", name: "BKC Business Hub", lat: 19.0665, lng: 72.8680, color: "#00D9FF", label: "HIGH CONGESTION", pulseColor: "rgba(0,217,255,0.4)" },
  { id: "dadar", name: "Dadar Station", lat: 19.0178, lng: 72.8478, color: "#FFAA00", label: "CROWD ALERT", pulseColor: "rgba(255,170,0,0.4)" },
  { id: "sion", name: "Sion Hospital", lat: 19.0390, lng: 72.8619, color: "#FF4D6D", label: "EMERGENCY ROUTE", pulseColor: "rgba(255,77,109,0.4)" },
  { id: "dharavi", name: "Dharavi Junction", lat: 19.0368, lng: 72.8552, color: "#7B61FF", label: "SMART DIVERT", pulseColor: "rgba(123,97,255,0.4)" },
  { id: "sealink", name: "Bandra-Worli Sea Link", lat: 19.0439, lng: 72.8160, color: "#00E676", label: "FLOW OPTIMAL", pulseColor: "rgba(0,230,118,0.4)" },
  { id: "andheri", name: "Andheri Station", lat: 19.1197, lng: 72.8467, color: "#FFAA00", label: "CROWD SURGE", pulseColor: "rgba(255,170,0,0.4)" },
  { id: "lower-parel", name: "Lower Parel", lat: 18.9989, lng: 72.8309, color: "#00D9FF", label: "OFFICE RUSH", pulseColor: "rgba(0,217,255,0.4)" },
];

export const generateAlertMessage = (type, zone) => {
  const msgs = {
    FLOOD: `Waterlogging detected at ${zone}. Water level rising at 2.3cm/hr. Avoid until clearance issued.`,
    CONGESTION: `${zone} showing ${Math.round(60 + Math.random() * 35)}% above baseline vehicle density. Signal optimization active.`,
    ACCIDENT: `Minor collision reported at ${zone}. Emergency services en route. One lane blocked. Estimated clearance: ${Math.round(15 + Math.random() * 25)} min.`,
    CROWD: `${zone} crowd index: CRITICAL. Footfall at ${Math.round(88 + Math.random() * 11)}th percentile. Crowd management deployed.`,
    WEATHER: `Heavy rainfall advisory for ${zone}. Expected accumulation: ${Math.round(40 + Math.random() * 60)}mm in next 3 hours.`,
    ROUTE_OPT: `Smart diversion active on ${zone}. AI rerouted ${Math.round(1200 + Math.random() * 800)} vehicles. Average time saved: ${Math.round(8 + Math.random() * 18)} min.`,
  };
  return msgs[type] || msgs.CONGESTION;
};
