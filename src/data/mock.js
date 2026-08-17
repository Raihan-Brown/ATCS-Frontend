// =============================================================
// ATCS DISHUB KBB - AI Traffic Monitoring mock data
// Kabupaten Bandung Barat CCTV network - 58 camera points.
// Every value is internally consistent so the UI tells one
// coherent story about the traffic network. Incidents, alerts,
// and ANPR records reference cameras by (roadId, segment name)
// via the CAM helper so they can never drift out of sync with
// the generated camera list.
// =============================================================

export const REGION = {
  name: 'Kabupaten Bandung Barat',
  short: 'DISHUB KBB',
  province: 'Jawa Barat',
  center: [-6.8345, 107.523],
  zoom: 12,
  cameraCount: 58,
}

export const SYSTEM = {
  status: 'ONLINE',
  aiEngine: 'OPERATIONAL',
  cameraNetwork: '93.1% ONLINE',
  streamGateway: 'HEALTHY',
  lastSync: '00:00:18',
}

// ---------------- Districts (KBB) ----------------
export const DISTRICTS = [
  'Ngamprah',
  'Padalarang',
  'Batujajar',
  'Cihampelas',
  'Lembang',
  'Parongpong',
  'Cisarua',
  'Cikalong Wetan',
  'Cipatat',
  'Cililin',
  'Gununghalu',
  'Saguling',
  'Sindangkerta',
  'Rongga',
  'Cipeundeuy',
]

// ---------------- Roads & camera placement ----------------
// Each road is placed as a polyline between `from` and `to`; one
// camera is created per segment so the whole network is coherent.
export const ROADS = [
  {
    id: 'rd-padalarang',
    name: 'Jl. Raya Padalarang',
    district: 'Ngamprah',
    from: [-6.8318, 107.5612],
    to: [-6.8468, 107.4998],
    segments: [
      'Perbatasan Cimahi',
      'Simpang Kol. Masturi',
      'Simpang Ngamprah',
      'Pasar Ngamprah',
      'Simpang Cimareme',
      'Terminal Padalarang',
      'Simpang Tagogapu',
      'Bunderan Padalarang',
    ],
  },
  {
    id: 'rd-cimareme',
    name: 'Jl. Raya Cimareme',
    district: 'Padalarang',
    from: [-6.8439, 107.499],
    to: [-6.8298, 107.457],
    segments: ['Cimareme Barat', 'Cimareme I', 'Jembatan Cimareme', 'Cimareme II', 'Perempatan Cimareme'],
  },
  {
    id: 'rd-ciburuy',
    name: 'Jl. Raya Ciburuy',
    district: 'Ngamprah',
    from: [-6.7925, 107.506],
    to: [-6.7705, 107.518],
    segments: ['Simpang Ciburuy', 'Pasar Ciburuy', 'Ciburuy I', 'Lembur Kopo Ciburuy'],
  },
  {
    id: 'rd-batujajar',
    name: 'Jl. Raya Batujajar',
    district: 'Batujajar',
    from: [-6.8742, 107.547],
    to: [-6.9055, 107.58],
    segments: ['Simpang Batujajar', 'Pasar Batujajar', 'Simpang Cangkorah', 'Kantor Kec. Batujajar', 'Simpang Gadobangkong', 'Terminal Batujajar'],
  },
  {
    id: 'rd-cihampelas',
    name: 'Jl. Raya Cihampelas',
    district: 'Cihampelas',
    from: [-6.8535, 107.519],
    to: [-6.844, 107.546],
    segments: ['Simpang Cihampelas', 'Pasar Cihampelas', 'Cihampelas I', 'Perempatan Cihampelas'],
  },
  {
    id: 'rd-lembang',
    name: 'Jl. Raya Lembang',
    district: 'Lembang',
    from: [-6.831, 107.595],
    to: [-6.7955, 107.652],
    segments: ['Simpang Cibodas', 'Pasar Lembang', 'Simpang Lembang–Parongpong', 'Taman Hutan Raya', 'Simpang Jayagiri', 'Kahuripan'],
  },
  {
    id: 'rd-parongpong',
    name: 'Jl. Raya Parongpong',
    district: 'Parongpong',
    from: [-6.798, 107.566],
    to: [-6.771, 107.585],
    segments: ['Simpang Parongpong', 'Pasar Parongpong', 'Parongpong I', 'Kampung Jambu'],
  },
  {
    id: 'rd-cisarua',
    name: 'Jl. Raya Cisarua',
    district: 'Cisarua',
    from: [-6.768, 107.532],
    to: [-6.751, 107.542],
    segments: ['Simpang Cisarua', 'Pasar Cisarua'],
  },
  {
    id: 'rd-cikalong',
    name: 'Jl. Raya Cikalong Wetan',
    district: 'Cikalong Wetan',
    from: [-6.733, 107.456],
    to: [-6.756, 107.472],
    segments: ['Simpang Cikalong', 'Pasar Cikalong Wetan', 'Cikalong I'],
  },
  {
    id: 'rd-cipatat',
    name: 'Jl. Raya Cipatat–Rajamandala',
    district: 'Cipatat',
    from: [-6.8345, 107.405],
    to: [-6.853, 107.442],
    segments: ['Simpang Rajamandala', 'Pasar Cipatat', 'Simpang Cipatat', 'Jembatan Cipatat'],
  },
  {
    id: 'rd-cililin',
    name: 'Jl. Raya Cililin',
    district: 'Cililin',
    from: [-6.882, 107.434],
    to: [-6.916, 107.462],
    segments: ['Simpang Cililin', 'Pasar Cililin', 'Cililin I'],
  },
  {
    id: 'rd-gununghalu',
    name: 'Jl. Raya Gununghalu',
    district: 'Gununghalu',
    from: [-6.937, 107.482],
    to: [-6.972, 107.502],
    segments: ['Simpang Gununghalu', 'Pasar Gununghalu', 'Gununghalu I'],
  },
  {
    id: 'rd-saguling',
    name: 'Jl. Raya Saguling',
    district: 'Saguling',
    from: [-6.856, 107.496],
    to: [-6.876, 107.514],
    segments: ['Simpang Saguling', 'Akses Waduk Saguling'],
  },
  {
    id: 'rd-sindangkerta',
    name: 'Jl. Raya Sindangkerta',
    district: 'Sindangkerta',
    from: [-6.92, 107.427],
    to: [-6.941, 107.447],
    segments: ['Simpang Sindangkerta', 'Pasar Sindangkerta'],
  },
  {
    id: 'rd-rongga',
    name: 'Jl. Raya Rongga',
    district: 'Rongga',
    from: [-6.858, 107.479],
    to: [-6.871, 107.49],
    segments: ['Simpang Rongga'],
  },
  {
    id: 'rd-cipendeuy',
    name: 'Jl. Raya Cipeundeuy',
    district: 'Cipeundeuy',
    from: [-6.831, 107.521],
    to: [-6.845, 107.536],
    segments: ['Simpang Cipeundeuy'],
  },
]

// ---------------- AI module / tier model ----------------
// BASIC  => Live Streaming, Vehicle Detection, Vehicle Counting
// PRO    => Basic + Average Speed, Congestion + Alert
// ENTERPRISE => Pro + Wrong-Way, Accident Detection, ANPR
export const TIER_RANK = { basic: 1, pro: 2, enterprise: 3 }

export const AI_MODULES = [
  { id: 'detection', name: 'Vehicle Detection', desc: 'Deteksi & klasifikasi kendaraan', tier: 'basic', icon: 'Scan' },
  { id: 'counting', name: 'Vehicle Counting', desc: 'Penghitungan IN / OUT per jalur', tier: 'basic', icon: 'Count' },
  { id: 'speed', name: 'Speed Estimation', desc: 'Estimasi kecepatan rata-rata', tier: 'pro', icon: 'Speed' },
  { id: 'congestion', name: 'Congestion', desc: 'Index kemacetan + alert', tier: 'pro', icon: 'Cong' },
  { id: 'wrongWay', name: 'Wrong-Way Detection', desc: 'Deteksi kendaraan melawan arus', tier: 'enterprise', icon: 'Wrong' },
  { id: 'incident', name: 'Incident Detection', desc: 'Deteksi kecelakaan / kendaraan berhenti', tier: 'enterprise', icon: 'Incident' },
  { id: 'anpr', name: 'ANPR', desc: 'Pengenalan plat nomor kendaraan', tier: 'enterprise', icon: 'Anpr' },
]

export const SUBSCRIPTION_TIERS = [
  {
    id: 'basic',
    name: 'BASIC',
    price: 'Rp 1,5 jt',
    period: '/kam·bin',
    desc: 'Live streaming + deteksi dasar',
    features: ['Live Streaming', 'Vehicle Detection', 'Vehicle Counting'],
    tone: 'slate',
  },
  {
    id: 'pro',
    name: 'PRO',
    price: 'Rp 3,5 jt',
    period: '/kam·bin',
    desc: 'Pemantauan lalu lintas aktif',
    recommended: true,
    features: ['Live Streaming', 'Vehicle Detection', 'Vehicle Counting', 'Average Speed', 'Congestion + Alert'],
    tone: 'sky',
  },
  {
    id: 'enterprise',
    name: 'ENTERPRISE',
    price: 'Custom',
    period: '',
    desc: 'AI penuh + penegakan hukum',
    features: ['Semua fitur PRO', 'Wrong-Way Detection', 'Accident Detection', 'ANPR'],
    tone: 'violet',
  },
]

export function modulesForTier(tier) {
  const rank = TIER_RANK[tier] || TIER_RANK.basic
  return Object.fromEntries(AI_MODULES.map((m) => [m.id, TIER_RANK[m.tier] <= rank]))
}

// ---------------- Cameras (58 points) ----------------
const jitter = (n, spread) => ((n * 7919) % 1000 / 1000 - 0.5) * spread

const CAMERA_BRANDS = ['Hikvision DS-2CD2686G2-I', 'Dahua IPC-HFW5242E', 'Uniview IPC3625SB']
const CAL_DATES = ['10 Agu 2026', '12 Agu 2026', '14 Agu 2026']

function buildCameras() {
  const out = []
  let idx = 0
  ROADS.forEach((road) => {
    road.segments.forEach((seg, si) => {
      const t = road.segments.length === 1 ? 0 : si / (road.segments.length - 1)
      const lat = road.from[0] + (road.to[0] - road.from[0]) * t + jitter(si + idx, 0.0016)
      const lng = road.from[1] + (road.to[1] - road.from[1]) * t + jitter(si + idx + 3, 0.0016)
      const num = idx + 1
      const id = 'KBB-' + String(num).padStart(2, '0')
      const tier = ['basic', 'pro', 'enterprise'][num % 3]
      const offline = [12, 24, 35, 48].includes(num)
      let congestion = 'smooth'
      if ([3, 6, 11, 18, 26, 33].includes(num)) congestion = 'heavy'
      else if (num % 4 === 0) congestion = 'moderate'
      const modules = modulesForTier(tier)
      const districtNo = DISTRICTS.indexOf(road.district) + 1
      out.push({
        id,
        name: seg,
        roadId: road.id,
        road: road.name,
        district: road.district,
        location: road.name,
        coords: [lat, lng],
        status: offline ? 'offline' : 'online',
        fps: offline ? 0 : num % 2 === 0 ? 30 : 25,
        tier,
        congestion,
        activeModules: AI_MODULES.filter((m) => modules[m.id]).length,
        modules,
        direction: 'Dua arah',
        countingLine: { position: 58, laneIn: 2, laneOut: 2 },
        updated: 'baru saja',
        streamUrl: 'rtsp://cctv.dishub-kbb.go.id/live/' + id.toLowerCase(),
        snapshot: 'https://cctv.dishub-kbb.go.id/snapshot/' + id.toLowerCase() + '.jpg',
        brand: CAMERA_BRANDS[num % CAMERA_BRANDS.length],
        ip: '10.8.' + districtNo + '.' + (100 + num),
        vmsId: 'VMS-KBB-' + num,
        uptimeSec: offline ? 0 : 86400 * (2 + (num % 9)),
        lastCalibration: CAL_DATES[num % CAL_DATES.length],
      })
      idx++
    })
  })
  return out
}

export const CAMERAS = buildCameras()

export const CAMERA_TOTALS = {
  total: CAMERAS.length,
  online: CAMERAS.filter((c) => c.status === 'online').length,
  offline: CAMERAS.filter((c) => c.status === 'offline').length,
  pct: Math.round((CAMERAS.filter((c) => c.status === 'online').length / CAMERAS.length) * 1000) / 10,
  byTier: {
    basic: CAMERAS.filter((c) => c.tier === 'basic').length,
    pro: CAMERAS.filter((c) => c.tier === 'pro').length,
    enterprise: CAMERAS.filter((c) => c.tier === 'enterprise').length,
  },
}

export const CAMERA_POINTS = CAMERAS.map((c) => ({
  id: c.id,
  kind: 'camera',
  label: c.id + ' · ' + c.name,
  sub: c.road,
  coords: c.coords,
  offline: c.status === 'offline',
  congestion: c.congestion,
  cameraId: c.id,
}))

export const CAMERA_MAP = Object.fromEntries(CAMERAS.map((c) => [c.id, c]))

// Reference helper: resolve a camera by (roadId, segment name) so
// derived records below can never point at the wrong camera.
const CAM = (roadId, seg) => CAMERAS.find((c) => c.roadId === roadId && c.name === seg)
const camId = (roadId, seg) => (CAM(roadId, seg) || CAMERAS[0]).id
const camCoord = (roadId, seg) => (CAM(roadId, seg) || CAMERAS[0]).coords

// ---------------- Vision AI overlays (%-based boxes per camera) ----------------
export const VISION_OVERLAYS = {
  'KBB-03': [
    { type: 'car', label: 'Mobil · D 4821 WG', x: 8, y: 26, w: 24, h: 16, conf: 0.96 },
    { type: 'motorcycle', label: 'Motor · D 7305 NM', x: 40, y: 42, w: 9, h: 13, conf: 0.93 },
    { type: 'truck', label: 'Truk · B 9143 TJ', x: 52, y: 34, w: 28, h: 20, conf: 0.91 },
    { type: 'car', label: 'Mobil · D 1190 RK', x: 76, y: 30, w: 20, h: 14, conf: 0.88 },
  ],
  'KBB-06': [
    { type: 'bus', label: 'Bus · B 5510 BKA', x: 12, y: 34, w: 30, h: 19, conf: 0.95 },
    { type: 'car', label: 'Mobil · D 9081 YT', x: 46, y: 40, w: 22, h: 15, conf: 0.9 },
    { type: 'motorcycle', label: 'Motor · D 1187 AP', x: 72, y: 46, w: 9, h: 12, conf: 0.92 },
  ],
  'KBB-18': [
    { type: 'car', label: 'Mobil · D 7713 MH', x: 20, y: 30, w: 24, h: 16, conf: 0.94 },
    { type: 'motorcycle', label: 'Motor · D 6042 QZ', x: 55, y: 42, w: 9, h: 12, conf: 0.92 },
    { type: 'car', label: 'Mobil · D 5541 EC', x: 70, y: 32, w: 20, h: 15, conf: 0.87 },
  ],
  'KBB-24': [
    { type: 'truck', label: 'Truk · B 9290 YT', x: 14, y: 30, w: 30, h: 20, conf: 0.97 },
    { type: 'motorcycle', label: 'Motor · D 3318 KM', x: 50, y: 46, w: 9, h: 12, conf: 0.9 },
  ],
  'KBB-26': [
    { type: 'car', label: 'Mobil · D 6177 LO', x: 24, y: 32, w: 26, h: 16, conf: 0.95 },
    { type: 'bus', label: 'Bus · B 9023 BD', x: 58, y: 36, w: 28, h: 17, conf: 0.93 },
  ],
  'KBB-33': [
    { type: 'motorcycle', label: 'Motor · D 2201 PX', x: 12, y: 44, w: 9, h: 12, conf: 0.93 },
    { type: 'car', label: 'Mobil · D 4488 JJ', x: 34, y: 30, w: 24, h: 16, conf: 0.91 },
    { type: 'car', label: 'Mobil · D 7310 SA', x: 62, y: 36, w: 22, h: 15, conf: 0.89 },
    { type: 'motorcycle', label: 'Motor · D 3319 ND', x: 82, y: 46, w: 8, h: 11, conf: 0.86 },
  ],
}

// ---------------- Incidents (traffic-focused, camera-linked) ----------------
export const INCIDENTS = [
  {
    id: 'INC-2603',
    type: 'Kecelakaan',
    category: 'accident',
    severity: 'CRITICAL',
    location: 'Simpang Cibodas',
    cameraId: camId('rd-lembang', 'Simpang Cibodas'),
    district: 'Lembang',
    coords: camCoord('rd-lembang', 'Simpang Cibodas'),
    time: '17:42:10',
    source: 'AI Vision · ' + camId('rd-lembang', 'Simpang Cibodas'),
    status: 'RESPONDING',
    confidence: 0.94,
    lanes: '1 lajur terblokir',
    description: 'Tabrakan dua mobil terdeteksi di jalur menuju Pasar Lembang. Kendaraan berhenti di badan jalan, antrean mulai terbentuk.',
    snapshot: true,
  },
  {
    id: 'INC-2602',
    type: 'Kemacetan',
    category: 'congestion',
    severity: 'HIGH',
    location: 'Simpang Ngamprah',
    cameraId: camId('rd-padalarang', 'Simpang Ngamprah'),
    district: 'Ngamprah',
    coords: camCoord('rd-padalarang', 'Simpang Ngamprah'),
    time: '17:15:33',
    source: 'AI Vision · ' + camId('rd-padalarang', 'Simpang Ngamprah'),
    status: 'RESPONDING',
    confidence: 0.91,
    lanes: 'Antrean ± 420 m arah Padalarang',
    description: 'Volume lalu lintas padat menjelang jam pulang kerja. Kecepatan rata-rata turun ke 18 km/h.',
    snapshot: true,
  },
  {
    id: 'INC-2601',
    type: 'Melawan Arus',
    category: 'wrongway',
    severity: 'HIGH',
    location: 'Simpang Batujajar',
    cameraId: camId('rd-batujajar', 'Simpang Batujajar'),
    district: 'Batujajar',
    coords: camCoord('rd-batujajar', 'Simpang Batujajar'),
    time: '16:58:47',
    source: 'AI Vision · ' + camId('rd-batujajar', 'Simpang Batujajar'),
    status: 'DETECTED',
    confidence: 0.88,
    lanes: 'Lajur selatan arah Cimahi',
    description: 'Kendaraan roda dua terdeteksi melawan arus di lajur utama. Platform mencatat trajektori selama 14 detik.',
    snapshot: true,
  },
  {
    id: 'INC-2598',
    type: 'Kemacetan',
    category: 'congestion',
    severity: 'MEDIUM',
    location: 'Cimareme I',
    cameraId: camId('rd-cimareme', 'Cimareme I'),
    district: 'Padalarang',
    coords: camCoord('rd-cimareme', 'Cimareme I'),
    time: '16:21:19',
    source: 'AI Vision · ' + camId('rd-cimareme', 'Cimareme I'),
    status: 'INVESTIGATING',
    confidence: 0.87,
    lanes: 'Kecepatan 12–18 km/h',
    description: 'Padat pada akses kawasan industri. Index kemacetan naik dari 2.1 ke 2.8 dalam 30 menit.',
    snapshot: false,
  },
  {
    id: 'INC-2593',
    type: 'Kecelakaan',
    category: 'accident',
    severity: 'HIGH',
    location: 'Jembatan Cipatat',
    cameraId: camId('rd-cipatat', 'Jembatan Cipatat'),
    district: 'Cipatat',
    coords: camCoord('rd-cipatat', 'Jembatan Cipatat'),
    time: '15:44:02',
    source: 'AI Vision · ' + camId('rd-cipatat', 'Jembatan Cipatat'),
    status: 'INVESTIGATING',
    confidence: 0.92,
    lanes: '1 lajur terganggu',
    description: 'Truk berhenti mendadak di jembatan. Kendaraan di belakang mengecilkan kecepatan, terdeteksi indikasi kecelakaan ringan.',
    snapshot: true,
  },
  {
    id: 'INC-2590',
    type: 'Melawan Arus',
    category: 'wrongway',
    severity: 'MEDIUM',
    location: 'Pasar Cikalong Wetan',
    cameraId: camId('rd-cikalong', 'Pasar Cikalong Wetan'),
    district: 'Cikalong Wetan',
    coords: camCoord('rd-cikalong', 'Pasar Cikalong Wetan'),
    time: '14:12:51',
    source: 'AI Vision · ' + camId('rd-cikalong', 'Pasar Cikalong Wetan'),
    status: 'DETECTED',
    confidence: 0.84,
    lanes: 'Akses pasar',
    description: 'Sepeda motor masuk dari arah berlawanan dekat pintu Pasar Cikalong.',
    snapshot: false,
  },
]

export const INCIDENT_WORKFLOW = ['DETECTED', 'INVESTIGATING', 'RESPONDING', 'RESOLVED']
export const SEVERITY = { CRITICAL: 'rose', HIGH: 'amber', MEDIUM: 'amber', LOW: 'slate' }

export const INCIDENT_POINTS = INCIDENTS.map((i) => ({
  id: i.id,
  kind: 'incident',
  label: i.type,
  sub: i.cameraId + ' · ' + i.location,
  coords: i.coords,
  cameraId: i.cameraId,
}))

export const ALERTS = [
  { id: 'ALT-8311', type: 'HIGH', message: 'Kemacetan terdeteksi di Simpang Ngamprah (KBB-03) — antrean 420 m.', time: '17:15', read: false },
  { id: 'ALT-8310', type: 'CRITICAL', message: 'Kecelakaan di Simpang Cibodas (KBB-28) — 1 lajur terblokir.', time: '17:42', read: false },
  { id: 'ALT-8309', type: 'HIGH', message: 'Kendaraan melawan arus di Simpang Batujajar (KBB-18).', time: '16:58', read: false },
  { id: 'ALT-8308', type: 'SYSTEM', message: 'KBB-24 (Simpang Cihampelas) offline 1j 12m — tiket perawatan dibuka.', time: '16:02', read: false },
  { id: 'ALT-8307', type: 'MEDIUM', message: 'Kemacetan naik ke index 2.8 di Cimareme I (KBB-10).', time: '16:21', read: false },
  { id: 'ALT-8306', type: 'SYSTEM', message: 'KBB-57 (Simpang Rongga) kembali online setelah pemeliharaan.', time: '15:48', read: true },
]

// ---------------- Traffic analytics ----------------
export const TRAFFIC_SERIES = [
  { time: '00:00', car: 120, motorcycle: 180, truck: 40, bus: 14, speed: 46, ci: 0.4 },
  { time: '02:00', car: 70, motorcycle: 110, truck: 32, bus: 8, speed: 48, ci: 0.3 },
  { time: '04:00', car: 90, motorcycle: 140, truck: 55, bus: 10, speed: 46, ci: 0.4 },
  { time: '06:00', car: 420, motorcycle: 760, truck: 120, bus: 40, speed: 41, ci: 1.2 },
  { time: '07:00', car: 780, motorcycle: 1240, truck: 190, bus: 72, speed: 33, ci: 2.4 },
  { time: '08:00', car: 940, motorcycle: 1380, truck: 210, bus: 80, speed: 29, ci: 2.9 },
  { time: '09:00', car: 720, motorcycle: 1060, truck: 170, bus: 62, speed: 36, ci: 2.1 },
  { time: '10:00', car: 510, motorcycle: 820, truck: 120, bus: 44, speed: 41, ci: 1.4 },
  { time: '11:00', car: 460, motorcycle: 780, truck: 105, bus: 40, speed: 43, ci: 1.2 },
  { time: '12:00', car: 540, motorcycle: 860, truck: 115, bus: 46, speed: 42, ci: 1.3 },
  { time: '13:00', car: 490, motorcycle: 800, truck: 120, bus: 42, speed: 42, ci: 1.3 },
  { time: '14:00', car: 560, motorcycle: 920, truck: 130, bus: 48, speed: 40, ci: 1.5 },
  { time: '15:00', car: 720, motorcycle: 1080, truck: 150, bus: 60, speed: 36, ci: 2.0 },
  { time: '16:00', car: 900, motorcycle: 1260, truck: 170, bus: 74, speed: 31, ci: 2.6 },
  { time: '17:00', car: 1080, motorcycle: 1500, truck: 190, bus: 90, speed: 26, ci: 3.2 },
  { time: '18:00', car: 920, motorcycle: 1280, truck: 170, bus: 78, speed: 30, ci: 2.7 },
  { time: '19:00', car: 560, motorcycle: 820, truck: 90, bus: 44, speed: 40, ci: 1.6 },
  { time: '20:00', car: 350, motorcycle: 540, truck: 60, bus: 28, speed: 44, ci: 1.0 },
  { time: '22:00', car: 180, motorcycle: 260, truck: 40, bus: 14, speed: 47, ci: 0.6 },
]

export const ROAD_SUMMARY = ROADS.map((road) => {
  const cams = CAMERAS.filter((c) => c.roadId === road.id)
  const online = cams.filter((c) => c.status === 'online')
  const heavy = cams.some((c) => c.congestion === 'heavy')
  const mod = cams.some((c) => c.congestion === 'moderate')
  const congestion = heavy ? 'heavy' : mod ? 'moderate' : 'smooth'
  return {
    road: road.name,
    district: road.district,
    cameras: cams.length,
    online: online.length,
    congestion,
    avgSpeed: congestion === 'heavy' ? 22 : congestion === 'moderate' ? 34 : 46,
    volume: online.length * (congestion === 'heavy' ? 2400 : congestion === 'moderate' ? 1700 : 1100),
  }
})

export const VEHICLE_STATS = {
  volumeToday: 84210,
  avgSpeed: 36,
  congestionIndex: 2.1,
  peak: '17:00',
  classification: [
    { name: 'Motorcycle', value: 52, tone: '#8b5cf6' },
    { name: 'Car', value: 30, tone: '#2563eb' },
    { name: 'Truck', value: 9, tone: '#0ea5e9' },
    { name: 'Bus', value: 6, tone: '#10b981' },
    { name: 'Other', value: 3, tone: '#94a3b8' },
  ],
}

// ---------------- ANPR records (sensitive, camera-linked) ----------------
// `date` (ISO) drives the time-range filter; `dateLabel` is the UI display.
export const ANPR_RECORDS = [
  { id: 'ANPR-260814-011', date: '2026-08-14', dateLabel: '14 Agu', plate: 'D 1483 JD', vehicleType: 'Mobil', cameraId: camId('rd-padalarang', 'Simpang Ngamprah'), location: 'Simpang Ngamprah', district: 'Ngamprah', timestamp: '17:44:12', speed: 24, confidence: 0.96, direction: 'Barat' },
  { id: 'ANPR-260814-010', date: '2026-08-14', dateLabel: '14 Agu', plate: 'D 9021 ST', vehicleType: 'Mobil', cameraId: camId('rd-lembang', 'Simpang Cibodas'), location: 'Simpang Cibodas', district: 'Lembang', timestamp: '17:41:55', speed: 18, confidence: 0.93, direction: 'Utara' },
  { id: 'ANPR-260814-009', date: '2026-08-14', dateLabel: '14 Agu', plate: 'B 2450 XQ', vehicleType: 'Truk', cameraId: camId('rd-padalarang', 'Simpang Ngamprah'), location: 'Simpang Ngamprah', district: 'Ngamprah', timestamp: '17:39:02', speed: 21, confidence: 0.91, direction: 'Timur' },
  { id: 'ANPR-260814-007', date: '2026-08-14', dateLabel: '14 Agu', plate: 'D 1029 BG', vehicleType: 'Mobil', cameraId: camId('rd-cimareme', 'Cimareme I'), location: 'Cimareme I', district: 'Padalarang', timestamp: '17:22:18', speed: 15, confidence: 0.94, direction: 'Barat' },
  { id: 'ANPR-260814-005', date: '2026-08-14', dateLabel: '14 Agu', plate: 'D 3307 JP', vehicleType: 'Mobil', cameraId: camId('rd-cihampelas', 'Simpang Cihampelas'), location: 'Simpang Cihampelas', district: 'Cihampelas', timestamp: '17:10:04', speed: 41, confidence: 0.95, direction: 'Utara' },
  { id: 'ANPR-260813-008', date: '2026-08-13', dateLabel: '13 Agu', plate: 'D 7713 MH', vehicleType: 'Motor', cameraId: camId('rd-batujajar', 'Simpang Batujajar'), location: 'Simpang Batujajar', district: 'Batujajar', timestamp: '17:30:41', speed: 38, confidence: 0.88, direction: 'Selatan' },
  { id: 'ANPR-260813-006', date: '2026-08-13', dateLabel: '13 Agu', plate: 'B 8841 KA', vehicleType: 'Bus', cameraId: camId('rd-cimareme', 'Cimareme I'), location: 'Cimareme I', district: 'Padalarang', timestamp: '17:18:36', speed: 22, confidence: 0.9, direction: 'Timur' },
  { id: 'ANPR-260813-002', date: '2026-08-13', dateLabel: '13 Agu', plate: 'D 6134 ER', vehicleType: 'Mobil', cameraId: camId('rd-cikalong', 'Simpang Cikalong'), location: 'Simpang Cikalong', district: 'Cikalong Wetan', timestamp: '16:40:55', speed: 33, confidence: 0.93, direction: 'Utara' },
  { id: 'ANPR-260812-004', date: '2026-08-12', dateLabel: '12 Agu', plate: 'D 5560 CD', vehicleType: 'Motor', cameraId: camId('rd-cipatat', 'Jembatan Cipatat'), location: 'Jembatan Cipatat', district: 'Cipatat', timestamp: '16:58:27', speed: 35, confidence: 0.87, direction: 'Selatan' },
  { id: 'ANPR-260812-003', date: '2026-08-12', dateLabel: '12 Agu', plate: 'B 1298 NZ', vehicleType: 'Truk', cameraId: camId('rd-cipatat', 'Jembatan Cipatat'), location: 'Jembatan Cipatat', district: 'Cipatat', timestamp: '16:51:13', speed: 28, confidence: 0.92, direction: 'Utara' },
  { id: 'ANPR-260811-001', date: '2026-08-11', dateLabel: '11 Agu', plate: 'D 2031 AA', vehicleType: 'Mobil', cameraId: camId('rd-padalarang', 'Terminal Padalarang'), location: 'Terminal Padalarang', district: 'Ngamprah', timestamp: '16:22:39', speed: 26, confidence: 0.9, direction: 'Barat' },
]

// ---------------- Reports & history (traffic-focused) ----------------
export const REPORTS = [
  { id: 'RPT-260814', title: 'Laporan Operasional Harian', type: 'DAILY', period: '14 Agu 2026', status: 'READY', summary: 'Volume 84.210 kendaraan · kecepatan rata 36 km/h · 3 insiden · puncak kemacetan 17:00 di Ngamprah–Padalarang.', metrics: { volume: 84210, speed: 36, congestion: 2.1, incidents: 3 }, generated: '15:45' },
  { id: 'RPT-260814-H1', title: 'Ringkasan Jam Terpadat', type: 'HOURLY', period: '17:00–18:00', status: 'READY', summary: 'Index kemacetan 3.2 (berat). Sepeda motor 1.500 · mobil 1.080 · truk 190.', metrics: { volume: 2860, speed: 26, congestion: 3.2, incidents: 1 }, generated: '18:05' },
  { id: 'RPT-260812', title: 'Analisis Volume Mingguan', type: 'WEEKLY', period: 'Wk 33', status: 'READY', summary: 'Volume naik 4% vs minggu lalu. Lembang terdampak puncak akhir pekan.', metrics: { volume: 581000, speed: 38, congestion: 1.8, incidents: 19 }, generated: 'Sen 06:30' },
  { id: 'RPT-260730', title: 'Laporan Bulanan Juli', type: 'MONTHLY', period: 'Jul 2026', status: 'READY', summary: '82 insiden tercatat · 92% tertangani dalam SOP · kamera online rata-rata 94%.', metrics: { volume: 2590000, speed: 37, congestion: 1.9, incidents: 82 }, generated: '01 Agu' },
  { id: 'RPT-260814-C', title: 'Kesehatan Kamera CCTV', type: 'SYSTEM', period: 'Rolling', status: 'READY', summary: '4 kamera offline. KBB-24 (Simpang Cihampelas) terputus 1j 12m tanpa resolusi.', metrics: { volume: 0, speed: 0, congestion: 0, incidents: 0 }, generated: '16:30' },
  { id: 'RPT-260814-A', title: 'Kinerja Modul AI', type: 'MODEL', period: '7 hari', status: 'READY', summary: 'Akurasi deteksi 94% · ANPR 91% · false-positive drift +0.3%.', metrics: { volume: 0, speed: 0, congestion: 0, incidents: 0 }, generated: '09:00' },
]

// ---------------- Users, roles & access ----------------
export const MODULE_GATES = [
  { id: 'live', label: 'Live Streaming', scope: ['atcs_operator', 'decision_maker', 'system_admin', 'external_agency'] },
  { id: 'detection', label: 'Vehicle Detection', scope: ['atcs_operator', 'system_admin'] },
  { id: 'counting', label: 'Vehicle Counting', scope: ['atcs_operator', 'system_admin'] },
  { id: 'speed', label: 'Speed Estimation', scope: ['atcs_operator', 'decision_maker', 'system_admin'] },
  { id: 'congestion', label: 'Congestion + Alert', scope: ['atcs_operator', 'decision_maker', 'system_admin', 'external_agency'] },
  { id: 'wrongWay', label: 'Wrong-Way Detection', scope: ['atcs_operator', 'system_admin'] },
  { id: 'incident', label: 'Incident Detection', scope: ['atcs_operator', 'decision_maker', 'system_admin'] },
  { id: 'anpr', label: 'ANPR', scope: ['system_admin', 'external_agency'] },
  { id: 'reports', label: 'Reports & History', scope: ['atcs_operator', 'decision_maker', 'system_admin'] },
  { id: 'settings', label: 'System Settings', scope: ['system_admin'] },
]

export const ROLES = [
  { id: 'atcs_operator', label: 'ATCS Operator', desc: 'Operator pemantauan lalu lintas harian' },
  { id: 'decision_maker', label: 'Decision Maker', desc: 'Kepala Dinas / pengambil kebijakan' },
  { id: 'system_admin', label: 'System Admin', desc: 'Administrator teknis & konfigurasi' },
  { id: 'external_agency', label: 'External Agency', desc: 'Instansi eksternal resmi (terotorisasi)' },
]

export const USERS = [
  { id: 'USR-01', name: 'R. Sulistyono', username: 'r.sulistyono', role: 'system_admin', status: 'ACTIVE', lastActive: 'Baru saja' },
  { id: 'USR-02', name: 'A. Fauzi', username: 'a.fauzi', role: 'atcs_operator', status: 'ACTIVE', lastActive: '2 menit' },
  { id: 'USR-03', name: 'D. Pertiwi', username: 'd.pertiwi', role: 'atcs_operator', status: 'ACTIVE', lastActive: '18 menit' },
  { id: 'USR-04', name: 'Ir. H. Mulyana', username: 'kadishub', role: 'decision_maker', status: 'ACTIVE', lastActive: '1 jam' },
  { id: 'USR-05', name: 'Korlantas Ekst. Unit 2', username: 'eksternal.02', role: 'external_agency', status: 'ACTIVE', lastActive: '4 jam' },
  { id: 'USR-06', name: 'T. Nugraha', username: 't.nugraha', role: 'atcs_operator', status: 'SUSPENDED', lastActive: '3 hari' },
]

export const CURRENT_USER = {
  id: 'USR-01',
  name: 'R. Sulistyono',
  roleId: 'system_admin',
  role: 'System Admin',
  accessTier: 'ENTERPRISE',
}

export function roleHasAccess(roleId, moduleId) {
  const gate = MODULE_GATES.find((m) => m.id === moduleId)
  if (!gate) return false
  return gate.scope.includes(roleId)
}

// ---------------- Map layers ----------------
export const LAYER_TYPES = [
  { id: 'cameras', label: 'Cameras', color: '#10b981' },
  { id: 'incidents', label: 'Incidents', color: '#e11d48' },
  { id: 'congestion', label: 'Congestion', color: '#f59e0b' },
]

export const CONGESTION_POINTS = ROAD_SUMMARY.filter((r) => r.congestion !== 'smooth').map((r) => {
  const road = ROADS.find((x) => x.name === r.road)
  return {
    id: 'CG-' + road.id,
    kind: 'congestion',
    label: r.road,
    sub: r.congestion === 'heavy' ? 'Berat' : 'Sedang',
    coords: [(road.from[0] + road.to[0]) / 2, (road.from[1] + road.to[1]) / 2],
  }
})

export const MAP_POINTS = [...CAMERA_POINTS, ...INCIDENT_POINTS, ...CONGESTION_POINTS]

// ---------------- AI configuration (global presets) ----------------
export const AI_CONFIG = [
  { module: 'detection', params: { confidence: 0.5, iou: 0.45, model: 'YOLOv8-m' }, status: 'TRAINED' },
  { module: 'counting', params: { linePosition: 58, hysteresis: 2, minVehicleHits: 3 }, status: 'CALIBRATED' },
  { module: 'speed', params: { calibrationPoints: 4, smoothingFactor: 0.6 }, status: 'CALIBRATED' },
  { module: 'congestion', params: { moderateThreshold: 1.5, heavyThreshold: 2.5, windowMinutes: 10 }, status: 'ACTIVE' },
  { module: 'wrongWay', params: { trackSeconds: 12, minSpeed: 5, alertOnVehicle: 'ALL' }, status: 'ACTIVE' },
  { module: 'incident', params: { stoppedSeconds: 20, confidenceMin: 0.8, alertDelayS: 10 }, status: 'ACTIVE' },
  { module: 'anpr', params: { region: 'ID', minPlateHits: 2, sensitiveLevel: 'RESTRICTED' }, status: 'ACTIVE' },
]

// =============================================================
// Envelope: resources retrievable as { status: 'success', data: }
// so a future backend can replace this file transparently.
// =============================================================
export const MOCK_DB = {
  region: REGION,
  system: SYSTEM,
  districts: DISTRICTS,
  roads: ROADS,
  cameras: CAMERAS,
  cameraTotals: CAMERA_TOTALS,
  cameraPoints: CAMERA_POINTS,
  cameraMap: CAMERA_MAP,
  visionOverlays: VISION_OVERLAYS,
  incidents: INCIDENTS,
  incidentWorkflow: INCIDENT_WORKFLOW,
  severity: SEVERITY,
  alerts: ALERTS,
  trafficSeries: TRAFFIC_SERIES,
  roadSummary: ROAD_SUMMARY,
  vehicleStats: VEHICLE_STATS,
  anprRecords: ANPR_RECORDS,
  reports: REPORTS,
  users: USERS,
  roles: ROLES,
  moduleGates: MODULE_GATES,
  currentUser: CURRENT_USER,
  aiModules: AI_MODULES,
  subscriptionTiers: SUBSCRIPTION_TIERS,
  aiConfig: AI_CONFIG,
  layerTypes: LAYER_TYPES,
  mapPoints: MAP_POINTS,
}

export const MOCK_RESPONSE = { status: 'success', data: MOCK_DB }

export function mockRequest(resource) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ status: 'success', data: MOCK_DB[resource] ?? null })
    }, 150)
  })
}