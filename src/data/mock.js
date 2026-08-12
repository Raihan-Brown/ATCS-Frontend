// =============================================================
// OMNISCIENT URBAN INTELLIGENCE - operational mock data
// Every value is internally consistent so the UI tells one
// coherent story about the live city.
// =============================================================

export const CITY = {
  name: 'Bandung Metro',
  district: 'Bandung Command District',
  center: [-6.8168, 107.615],
  zoom: 14,
}

export const SYSTEM = {
  status: 'ONLINE',
  aiEngine: 'OPERATIONAL',
  cameraNetwork: '98.6%',
  dataPipeline: 'HEALTHY',
  gridSync: '00:04:12',
}

export const ZONES = [
  { name: 'Bandung Wetan', cameras: 312, load: 'HIGH' },
  { name: 'Coblong', cameras: 286, load: 'MEDIUM' },
  { name: 'Lembang', cameras: 203, load: 'LOW' },
  { name: 'Bojongsoang', cameras: 184, load: 'MEDIUM' },
  { name: 'Cibiru', cameras: 337, load: 'HIGH' },
]

export const CAMERA_TOTALS = {
  total: 1322,
  online: 1304,
  offline: 18,
  pct: 98.6,
}

export const STATUS_SUMMARY = [
  { id: 'cameras', label: 'Total Cameras', value: '1,322', sub: '98.6% ONLINE', tone: 'slate' },
  { id: 'incidents', label: 'Active Incidents', value: '3', sub: '1 CRITICAL', tone: 'rose' },
  { id: 'congestion', label: 'Congestion Index', value: '2.35', sub: 'MODERATE', tone: 'amber' },
  { id: 'crowd', label: 'Crowd Level', value: 'MODERATE', sub: 'Alun-Alun: 3,204', tone: 'amber' },
  { id: 'weather', label: 'Weather', value: '28°C', sub: 'Partly Cloudy', tone: 'sky' },
  { id: 'air', label: 'Air Quality PM2.5', value: '38', sub: 'MODERATE µm/m³', tone: 'amber' },
  { id: 'speed', label: 'Avg Speed', value: '42 km/h', sub: 'VOLUME 12,450', tone: 'emerald' },
]

// ---------------- Cameras & feeds ----------------
export const CAMERAS = [
  { id: 'CAM-0001', name: 'Sudirman Intersection', zone: 'Bandung Wetan', location: 'Jl. Jend. Sudirman', status: 'online', fps: 60 },
  { id: 'CAM-0002', name: 'Asia Afrika Gate', zone: 'Bandung Wetan', location: 'Jl. Asia Afrika', status: 'online', fps: 60 },
  { id: 'CAM-0003', name: 'Orchard Corner', zone: 'Cibiru', location: 'Jl. Cibiru Raya', status: 'online', fps: 24 },
  { id: 'CAM-0004', name: 'Dago Highline', zone: 'Coblong', location: 'Jl. Ir. H. Juanda (Dago)', status: 'online', fps: 60 },
  { id: 'CAM-0005', name: 'Arch Gate Park', zone: 'Lembang', location: 'Jl. Raya Lembang', status: 'online', fps: 60 },
  { id: 'CAM-0006', name: 'Soekarno-Hatta South', zone: 'Bojongsoang', location: 'Jl. Soekarno-Hatta', status: 'online', fps: 24 },
  { id: 'CAM-0007', name: 'Gatot Subroto Axis', zone: 'Cibiru', location: 'Jl. Gatot Subroto', status: 'online', fps: 60 },
  { id: 'CAM-0008', name: 'Pasteur Link', zone: 'Coblong', location: 'Jl. Dr. Djunjunan (Pasteur)', status: 'online', fps: 60 },
  { id: 'CAM-0009', name: 'Buah Batu Gate', zone: 'Bojongsoang', location: 'Jl. Buah Batu', status: 'online', fps: 60 },
  { id: 'CAM-0010', name: 'Alun-Alun Square', zone: 'Bandung Wetan', location: 'Alun-Alun Bandung', status: 'online', fps: 60 },
  { id: 'CAM-0011', name: 'Ridge Crest', zone: 'Lembang', location: 'Jl. Tangkuban Perahu', status: 'offline', fps: 0 },
  { id: 'CAM-0012', name: 'A.H. Nasution Elder', zone: 'Cibiru', location: 'Jl. A.H. Nasution', status: 'online', fps: 60 },
]

export const FEEDS = [
  { id: 'CAM-0001', location: 'Sudirman Intersection', ai: 'AI Tracking: Active', fps: 60, incident: false },
  { id: 'CAM-0002', location: 'Asia Afrika Gate', ai: 'AI Tracking: Active', fps: 60, incident: false },
  { id: 'CAM-0003', location: 'Orchard Corner', ai: 'AI Tracking: Anomaly Detected', fps: 24, incident: true },
  { id: 'CAM-0004', location: 'Dago Highline', ai: 'AI Tracking: Active', fps: 60, incident: false },
  { id: 'CAM-0005', location: 'Pasteur Link', ai: 'AI Tracking: Active', fps: 60, incident: false },
  { id: 'CAM-0006', location: 'Ridge Crest', ai: 'No Connection', fps: 0, incident: false, offline: true },
]

// Vision overlays per camera live view: %-based bounding boxes + tracking IDs
export const VISION_OVERLAYS = {
  'CAM-0001': [
    { type: 'vehicle', label: 'Sedan · ID V-4821', x: 8, y: 26, w: 26, h: 16, conf: 0.96, tone: 'sky' },
    { type: 'vehicle', label: 'Bus · ID V-1143', x: 40, y: 38, w: 30, h: 18, conf: 0.91, tone: 'sky' },
    { type: 'person', label: 'Pedestrian · P-0261', x: 66, y: 22, w: 7, h: 20, conf: 0.88, tone: 'emerald' },
    { type: 'bike', label: 'Moto · M-7305', x: 76, y: 44, w: 9, h: 12, conf: 0.93, tone: 'violet' },
  ],
  'CAM-0003': [
    { type: 'vehicle', label: 'Van · ID V-2290', x: 14, y: 30, w: 30, h: 20, conf: 0.97, tone: 'rose' },
    { type: 'vehicle', label: 'Sedan · ID V-3318', x: 50, y: 36, w: 26, h: 17, conf: 0.94, tone: 'rose' },
    { type: 'person', label: 'Person · P-1142', x: 60, y: 20, w: 7, h: 22, conf: 0.9, tone: 'rose' },
  ],
  'CAM-0004': [
    { type: 'person', label: 'Person · P-0317', x: 10, y: 18, w: 6, h: 20, conf: 0.95, tone: 'emerald' },
    { type: 'person', label: 'Person · P-0318', x: 22, y: 20, w: 6, h: 19, conf: 0.92, tone: 'emerald' },
    { type: 'person', label: 'Person · P-1012', x: 34, y: 16, w: 6, h: 22, conf: 0.9, tone: 'emerald' },
    { type: 'bike', label: 'Moto · M-2201', x: 58, y: 34, w: 9, h: 13, conf: 0.93, tone: 'violet' },
  ],
  'CAM-0002': [
    { type: 'vehicle', label: 'Truck · ID V-9081', x: 12, y: 28, w: 32, h: 20, conf: 0.95, tone: 'sky' },
    { type: 'vehicle', label: 'Sedan · ID V-5520', x: 46, y: 40, w: 24, h: 15, conf: 0.9, tone: 'sky' },
    { type: 'bike', label: 'Moto · M-1187', x: 72, y: 46, w: 9, h: 12, conf: 0.91, tone: 'violet' },
  ],
  'CAM-0005': [
    { type: 'vehicle', label: 'Sedan · ID V-7713', x: 20, y: 30, w: 26, h: 16, conf: 0.94, tone: 'sky' },
    { type: 'bike', label: 'Moto · M-6042', x: 55, y: 42, w: 9, h: 12, conf: 0.92, tone: 'violet' },
  ],
  'CAM-0010': [
    { type: 'person', label: 'Person · P-0001', x: 8, y: 20, w: 6, h: 20, conf: 0.97, tone: 'emerald' },
    { type: 'person', label: 'Person · P-0004', x: 20, y: 22, w: 6, h: 20, conf: 0.96, tone: 'emerald' },
    { type: 'person', label: 'Person · P-0007', x: 44, y: 18, w: 6, h: 22, conf: 0.95, tone: 'emerald' },
    { type: 'person', label: 'Cluster · 12 P', x: 60, y: 30, w: 24, h: 22, conf: 0.89, tone: 'amber' },
  ],
}

// ---------------- Incidents ----------------
export const INCIDENTS = [
  {
    id: 'INC-2201', type: 'Multi-Vehicle Collision', severity: 'CRITICAL',
    location: 'Sudirman Intersection', zone: 'Bandung Wetan', coords: [-6.8301, 107.612],
    time: '14:38:12', source: 'AI Vision · CAM-0001', status: 'RESPONDING',
    confidence: 0.97, lanes: '2 lanes blocked', unit: 'Rescue Unit RU-4 · Traffic Unit T-2',
    description: 'Three-vehicle collision detected northbound. Two vehicles disabled, debris across the carriageway.',
    recommendedAction: 'Clear fast lane first, reroute traffic via Asia Afrika, dispatch towing to clearance point.',
  },
  {
    id: 'INC-2198', type: 'Fire & Smoke', severity: 'HIGH',
    location: 'Orchard Corner', zone: 'Cibiru', coords: [-6.8072, 107.6281],
    time: '13:12:47', source: 'AI Vision · CAM-0003', status: 'INVESTIGATING',
    confidence: 0.92, lanes: 'Adjacent parking area', unit: 'Fire Brigade FB-2',
    description: 'Smoke plume detected behind retail block. Fire growth model estimates 6-minute window before spread.',
    recommendedAction: 'Pre-position fire brigade at north access. Monitor thermal scan every 60 seconds.',
  },
  {
    id: 'INC-2174', type: 'Traffic Congestion', severity: 'MEDIUM',
    location: 'Soekarno-Hatta South', zone: 'Bojongsoang', coords: [-6.9475, 107.61],
    time: '14:02:09', source: 'Traffic Intelligence', status: 'DETECTED',
    confidence: 0.88, lanes: 'Congestion building toward interchange', unit: 'Signal Control SC-7',
    description: 'Queue length 480 m and growing 4%/min. Corridor LOS degrading from C to D.',
    recommendedAction: 'Extend southbound green time by 12 seconds. Enable adaptive corridor sync.',
  },
  {
    id: 'INC-2161', type: 'Crowd Surge', severity: 'LOW',
    location: 'Alun-Alun Square', zone: 'Bandung Wetan', coords: [-6.9214, 107.6066],
    time: '11:40:33', source: 'AI Vision · CAM-0010', status: 'INVESTIGATING',
    confidence: 0.84, lanes: 'Open plaza', unit: 'Public Safety PS-1',
    description: 'Density above alert threshold near stage area. No mobility constraint detected yet.',
    recommendedAction: 'Monitor re-identification counts. Enable crowd-flow prediction for next 30 minutes.',
  },
]

export const INCIDENT_WORKFLOW = ['DETECTED', 'INVESTIGATING', 'RESPONDING', 'RESOLVED']

export const SEVERITY = { CRITICAL: 'rose', HIGH: 'amber', MEDIUM: 'amber', LOW: 'slate' }

// ---------------- Traffic ----------------
export const TRAFFIC_CORRIDORS = [
  { name: 'Sudirman', ci: 2.35, los: 'D', speed: 38, density: 92, queue: 480, delay: 340, travel: 11.4, count: 3410, tone: 'amber' },
  { name: 'Asia Afrika', ci: 1.8, los: 'C', speed: 44, density: 71, queue: 260, delay: 210, travel: 8.6, count: 2980, tone: 'amber' },
  { name: 'Dago (Juanda)', ci: 1.1, los: 'B', speed: 52, density: 48, queue: 120, delay: 120, travel: 7.2, count: 2310, tone: 'emerald' },
  { name: 'Buah Batu', ci: 2.1, los: 'D', speed: 40, density: 84, queue: 360, delay: 290, travel: 9.8, count: 3120, tone: 'amber' },
  { name: 'Gatot Subroto', ci: 0.9, los: 'B', speed: 55, density: 42, queue: 90, delay: 95, travel: 6.4, count: 1980, tone: 'emerald' },
  { name: 'Pasteur', ci: 0.6, los: 'A', speed: 61, density: 30, queue: 40, delay: 55, travel: 5.1, count: 1650, tone: 'emerald' },
  { name: 'Soekarno-Hatta', ci: 2.7, los: 'E', speed: 32, density: 108, queue: 640, delay: 430, travel: 14.2, count: 4020, tone: 'rose' },
]

export const TRAFFIC_SERIES = [
  { time: '06:00', car: 480, motorcycle: 920, truck: 120, ci: 0.9 },
  { time: '07:00', car: 720, motorcycle: 1180, truck: 150, ci: 1.3 },
  { time: '08:00', car: 1040, motorcycle: 1420, truck: 210, ci: 2.4 },
  { time: '09:00', car: 880, motorcycle: 1210, truck: 180, ci: 1.9 },
  { time: '10:00', car: 610, motorcycle: 980, truck: 140, ci: 1.4 },
  { time: '11:00', car: 550, motorcycle: 920, truck: 130, ci: 1.2 },
  { time: '12:00', car: 640, motorcycle: 1050, truck: 150, ci: 1.3 },
  { time: '13:00', car: 590, motorcycle: 950, truck: 145, ci: 1.2 },
  { time: '14:00', car: 710, motorcycle: 1080, truck: 160, ci: 1.5 },
  { time: '15:00', car: 890, motorcycle: 1230, truck: 180, ci: 1.9 },
  { time: '16:00', car: 1120, motorcycle: 1440, truck: 220, ci: 2.5 },
  { time: '17:00', car: 1310, motorcycle: 1620, truck: 250, ci: 3.1 },
  { time: '18:00', car: 990, motorcycle: 1280, truck: 210, ci: 2.6 },
]

export const VEHICLE_STATS = {
  volumeToday: 84210,
  avgSpeed: 42,
  classification: [
    { name: 'Motorcycle', value: 45, tone: '#8b5cf6' },
    { name: 'Car', value: 38, tone: '#2563eb' },
    { name: 'Truck', value: 7, tone: '#0ea5e9' },
    { name: 'Bus', value: 4, tone: '#10b981' },
    { name: 'Other', value: 6, tone: '#94a3b8' },
  ],
  peak: '17:00',
  violationToday: 214,
}

export const SYSTEM_HEALTH = [
  { label: 'Networking Stability', value: 99.1, unit: '%', status: 'green' },
  { label: 'AI Server · Inference', value: 62, unit: '% GPU', status: 'amber' },
  { label: 'CPU Load · Analytics', value: 44, unit: '%', status: 'green' },
  { label: 'Data Pipeline', value: 100, unit: '% HEALTHY', status: 'green' },
  { label: 'Model Latency · YOLOv8', value: 23, unit: 'ms', status: 'green' },
  { label: 'Re-index Queue', value: 12, unit: 'jobs', status: 'amber' },
]

// ---------------- Crowd ----------------
export const CROWD_ZONES = [
  { name: 'Alun-Alun Bandung', density: 72, level: 'HIGH', people: 3204, loitering: 4, reid: 112 },
  { name: 'Cihampelas Walk', density: 51, level: 'MODERATE', people: 2110, loitering: 2, reid: 58 },
  { name: 'Braga Street', density: 44, level: 'MODERATE', people: 1640, loitering: 1, reid: 41 },
  { name: 'Trans Studio Mall', density: 27, level: 'LOW', people: 890, loitering: 0, reid: 22 },
  { name: 'Kebun Binatang', density: 12, level: 'LOW', people: 430, loitering: 0, reid: 9 },
]

// ---------------- Weather / environment ----------------
export const WEATHER = {
  temperature: 28, feelsLike: 31, humidity: 68, rain: 0.2, wind: 6, condition: 'Partly Cloudy',
  city: 'Bandung Metro', updated: '14:40:05 WIB',
  stations: [
    { id: 'WS-01', name: 'Sudirman Station', coords: [-6.83, 107.612], temp: 28, humidity: 66, rain: 0.1, wind: 6, pm25: 38 },
    { id: 'WS-02', name: 'Alun-Alun Station', coords: [-6.921, 107.607], temp: 29, humidity: 64, rain: 0.0, wind: 5, pm25: 41 },
    { id: 'WS-03', name: 'Lembang Ridge', coords: [-6.807, 107.617], temp: 24, humidity: 78, rain: 0.4, wind: 9, pm25: 22 },
    { id: 'WS-04', name: 'Bojongsoang', coords: [-6.947, 107.61], temp: 30, humidity: 61, rain: 0.0, wind: 4, pm25: 44 },
    { id: 'WS-05', name: 'Cibiru East', coords: [-6.893, 107.697], temp: 29, humidity: 63, rain: 0.1, wind: 5, pm25: 39 },
  ],
}

export const FLOOD_SENSORS = [
  { id: 'FL-01', name: 'Cikapundung River', level: 1.2, threshold: 2.5, status: 'NORMAL' },
  { id: 'FL-02', name: 'Cidurian Culvert', level: 3.8, threshold: 4.0, status: 'WATCH' },
  { id: 'FL-03', name: 'North Drainage', level: 2.1, threshold: 2.5, status: 'NORMAL' },
]

// ---------------- IoT / sensor ecosystem ----------------
export const SENSOR_TYPES = [
  { name: 'CCTV Cameras', count: CAMERA_TOTALS.total, unit: 'nodes', status: 'green' },
  { name: 'GPS Trackers', count: 640, unit: 'nodes', status: 'green' },
  { name: 'Smart Traffic Lights', count: 210, unit: 'corners', status: 'green' },
  { name: 'Fire Alarms', count: 130, unit: 'points', status: 'green' },
  { name: 'Body Cameras', count: 120, unit: 'units', status: 'green' },
  { name: 'Emergency Call Boxes', count: 88, unit: 'points', status: 'green' },
  { name: 'Variable Message Signs', count: 35, unit: 'boards', status: 'green' },
  { name: 'Weather Stations', count: 24, unit: 'stations', status: 'green' },
  { name: 'Flood / Water Sensors', count: 42, unit: 'sensors', status: 'amber' },
  { name: 'Smart Parking Sensors', count: 60, unit: 'lots', status: 'green' },
  { name: 'PM2.5 Air Sensors', count: 58, unit: 'sensors', status: 'amber' },
  { name: 'Panic Buttons', count: 96, unit: 'points', status: 'green' },
  { name: 'Drones', count: 12, unit: 'airborne', status: 'green' },
]

export const IOT_DEVICES = [
  { id: 'TRF-1144', type: 'Smart Traffic Light', location: 'Sudirman × Asia Afrika', status: 'online', battery: 'GRID', updated: 'just now' },
  { id: 'VMS-07', type: 'Variable Message Sign', location: 'Soekarno-Hatta Toll', status: 'online', battery: 'GRID', updated: '2 min' },
  { id: 'FL-02', type: 'Flood Sensor', location: 'Cidurian Culvert', status: 'watch', battery: '82%', updated: 'just now' },
  { id: 'PM-118', type: 'PM2.5 Sensor', location: 'Cihampelas Walk', status: 'online', battery: '64%', updated: '5 min' },
  { id: 'PAN-043', type: 'Panic Button', location: 'Trans Studio Mall', status: 'online', battery: '91%', updated: '22 min' },
  { id: 'ECB-12', type: 'Emergency Call Box', location: 'Alun-Alun Square', status: 'online', battery: '77%', updated: '8 min' },
  { id: 'BWC-A17', type: 'Body Camera', location: 'Patrol Unit 3', status: 'online', battery: '58%', updated: '1 min' },
  { id: 'DRN-02', type: 'Patrol Drone', location: 'Lembang Ridge', status: 'online', battery: '44%', updated: 'just now' },
  { id: 'WTR-03', type: 'Weather Station', location: 'Lembang Ridge', status: 'online', battery: 'GRID', updated: '3 min' },
  { id: 'PKG-22', type: 'Smart Parking', location: 'Braga Street Lot B', status: 'online', battery: '88%', updated: '4 min' },
]

// ---------------- Predictions ----------------
export const PREDICTIONS = [
  {
    id: 'PRD-401', corridor: 'Sudirman Corridor',
    current: 'Volume rising 8%/15min during school pickup',
    predicted: 'Congestion Index ≥ 3.0 (LOS E)',
    warning: 'Early warning active · 18 min to threshold',
    impact: 'Avg travel time +6 min · queue 480 → 900 m',
    action: 'Extend northbound green +12s · reroute via Asia Afrika',
    eta: 18, confidence: 0.86, state: 'PROJECTED',
  },
  {
    id: 'PRD-402', corridor: 'Soekarno-Hatta',
    current: 'Truck inflow rising ahead of toll closure',
    predicted: 'Queue spillback onto main carriageway',
    warning: 'Flagged · 26 min to predicted event',
    impact: '2 lanes affected · delay +9 min',
    action: 'Open alternate truck route · alert VMS-07',
    eta: 26, confidence: 0.81, state: 'PROJECTED',
  },
  {
    id: 'PRD-403', corridor: 'Alun-Alun Square',
    current: 'Crowd density 3,204 and increasing',
    predicted: 'Crowd surge above safe threshold at stage area',
    warning: 'Monitoring · 35 min to predicted event',
    impact: 'Exit flow constrained · evacuation time +150%',
    action: 'Pre-position Public Safety · open secondary exit',
    eta: 35, confidence: 0.79, state: 'PROJECTED',
  },
  {
    id: 'PRD-404', corridor: 'Pasteur Link',
    current: 'Evening flow returning to baseline',
    predicted: 'Stable within LOS B · no intervention',
    warning: 'Cleared · forecast updated',
    impact: 'No disruption expected',
    action: 'Continue passive monitoring',
    eta: 0, confidence: 0.94, state: 'NOMINAL',
  },
]

// ---------------- Reports ----------------
export const REPORTS = [
  { id: 'RPT-2026-0427', title: 'Daily Operations Report', type: 'DAILY', period: '26 Aug 2026', status: 'READY', findings: '30 incidents, 98.6% camera uptime, congestion peaked 17:00 on Soekarno-Hatta.', generated: '14:45' },
  { id: 'RPT-2026-0419', title: 'Weekly Traffic Summary', type: 'WEEKLY', period: 'Wk 34', status: 'READY', findings: 'Average CI 1.8; Sudirman above urban threshold on 3 of 7 days.', generated: 'Mon 06:30' },
  { id: 'RPT-2026-0412', title: 'Monthly Incident Report', type: 'MONTHLY', period: 'Jul 2026', status: 'READY', findings: '312 incidents registered; 68% resolved within SOP window.', generated: '01 Aug' },
  { id: 'RPT-2026-0408', title: 'Camera Health Report', type: 'SYSTEM', period: 'Rolling', status: 'READY', findings: '18 cameras offline; 11 unresolved for > 2 h.', generated: '14:00' },
  { id: 'RPT-2026-0399', title: 'AI Accuracy Report', type: 'MODEL', period: 'Jul 2026', status: 'READY', findings: 'mAP@0.5 94.2% on 1.8M detections; false-positive drift +0.2%.', generated: '01 Aug' },
  { id: 'RPT-2026-0431', title: 'Operational Summary (Night)', type: 'DAILY', period: '25 Aug 2026', status: 'PENDING', findings: 'Compiling shift summary from 24h telemetry.', generated: 'Scheduled 06:00' },
]

// ---------------- Alerts ----------------
export const ALERTS = [
  { id: 'ALT-9001', type: 'CRITICAL', message: 'Multi-vehicle collision detected at Sudirman Intersection.', time: '14:38', read: false },
  { id: 'ALT-9002', type: 'HIGH', message: 'Smoke plume rising near Orchard Corner (CAM-0003).', time: '13:12', read: false },
  { id: 'ALT-9003', type: 'SYSTEM', message: 'CAM-0011 Ridge Crest offline for 2h 14m — maintenance ticket open.', time: '12:04', read: false },
  { id: 'ALT-9004', type: 'MEDIUM', message: 'Flood sensor FL-02 at 95% threshold in Cidurian Culvert.', time: '11:48', read: true },
  { id: 'ALT-9005', type: 'SYSTEM', message: 'GPU cluster autoscaled to 3 nodes during peak inference.', time: '11:02', read: true },
  { id: 'ALT-9006', type: 'LOW', message: 'Smart parking lot Braga B at 94% occupancy.', time: '10:31', read: true },
]

// ---------------- Quick actions / command center ----------------
export const QUICK_ACTIONS = [
  { id: 'qa1', label: 'Dispatch Unit', tone: 'rose', desc: 'Route nearest response unit' },
  { id: 'qa2', label: 'Open Burst View', tone: 'sky', desc: 'Camera-to-camera tracking' },
  { id: 'qa3', label: 'Trigger Prediction', tone: 'amber', desc: 'Re-forecast 6 corridors' },
  { id: 'qa4', label: 'Sync Signal Corridor', tone: 'emerald', desc: 'Adaptive traffic-light sync' },
]

export const LAYER_TYPES = [
  { id: 'cameras', label: 'Cameras', color: '#10b981' },
  { id: 'incidents', label: 'Incidents', color: '#e11d48' },
  { id: 'congestion', label: 'Congestion', color: '#f59e0b' },
  { id: 'weather', label: 'Weather Stations', color: '#0ea5e9' },
  { id: 'iot', label: 'IoT / Sensors', color: '#8b5cf6' },
]

export const MAP_POINTS = [
  { id: 'MP-01', kind: 'camera', label: 'CAM-0001 · Sudirman', coords: [-6.8301, 107.612] },
  { id: 'MP-02', kind: 'camera', label: 'CAM-0003 · Orchard', coords: [-6.8072, 107.6281] },
  { id: 'MP-03', kind: 'camera', label: 'CAM-0010 · Alun-Alun', coords: [-6.9214, 107.6066] },
  { id: 'MP-04', kind: 'camera', label: 'CAM-0011 · Ridge (offline)', coords: [-6.807, 107.617] },
  { id: 'MP-05', kind: 'incident', label: 'INC-2201 · Collision', coords: [-6.8301, 107.6116] },
  { id: 'MP-06', kind: 'incident', label: 'INC-2198 · Fire/Smoke', coords: [-6.8072, 107.6274] },
  { id: 'MP-07', kind: 'incident', label: 'INC-2174 · Congestion', coords: [-6.9475, 107.61] },
  { id: 'MP-08', kind: 'congestion', label: 'Soekarno-Hatta', coords: [-6.9475, 107.609] },
  { id: 'MP-09', kind: 'congestion', label: 'Sudirman', coords: [-6.8304, 107.6124] },
  { id: 'MP-10', kind: 'congestion', label: 'Buah Batu', coords: [-6.9256, 107.6256] },
  { id: 'MP-11', kind: 'weather', label: 'WS-01 · Sudirman', coords: [-6.8298, 107.6122] },
  { id: 'MP-12', kind: 'weather', label: 'WS-02 · Alun-Alun', coords: [-6.921, 107.6069] },
  { id: 'MP-13', kind: 'weather', label: 'WS-03 · Lembang', coords: [-6.8068, 107.6172] },
  { id: 'MP-14', kind: 'iot', label: 'TRF-1144 · Signal', coords: [-6.8302, 107.6121] },
  { id: 'MP-15', kind: 'iot', label: 'FL-02 · Flood', coords: [-6.9002, 107.6201] },
  { id: 'MP-16', kind: 'iot', label: 'PM-118 · Air', coords: [-6.8885, 107.6299] },
]
