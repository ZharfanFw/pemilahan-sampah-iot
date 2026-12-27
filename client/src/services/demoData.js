// Portfolio Showcase / Demo Mode helpers & realistic IoT datasets.
// Activates only via ?demo=true URL parameter or explicit Demo Mode toggle.

const DEMO_STORAGE_KEY = "smartbin_demo_mode";
const DEMO_PRESET_KEY = "smartbin_demo_preset";

export const DEMO_PRESETS = [
  { id: "normal-organik", label: "Organik" },
  { id: "normal-anorganik", label: "Anorganik" },
  { id: "scanning", label: "Scanning" },
  { id: "bin-full", label: "Bin Penuh" },
];

export const DEMO_USER = {
  nama: "Maulana",
  username: "admin",
  role: "Admin Sistem IoT",
};

export function isDemoMode() {
  if (typeof window === "undefined") return false;
  const params = new URLSearchParams(window.location.search);
  if (params.get("demo") === "true") {
    sessionStorage.setItem(DEMO_STORAGE_KEY, "true");
    return true;
  }
  if (params.get("demo") === "false") {
    sessionStorage.removeItem(DEMO_STORAGE_KEY);
    return false;
  }
  return sessionStorage.getItem(DEMO_STORAGE_KEY) === "true";
}

export function setDemoMode(enabled) {
  if (enabled) {
    sessionStorage.setItem(DEMO_STORAGE_KEY, "true");
  } else {
    sessionStorage.removeItem(DEMO_STORAGE_KEY);
    sessionStorage.removeItem(DEMO_PRESET_KEY);
  }
}

export function getDemoPreset() {
  return sessionStorage.getItem(DEMO_PRESET_KEY) || "normal-organik";
}

export function setDemoPreset(presetId) {
  sessionStorage.setItem(DEMO_PRESET_KEY, presetId);
  window.dispatchEvent(
    new CustomEvent("smartbin:demo-preset", { detail: presetId }),
  );
}

export function getDemoDashboardData(preset = "normal-organik") {
  const now = Date.now();
  const isFull = preset === "bin-full";
  const isAnorganik = preset === "normal-anorganik";
  const isScanning = preset === "scanning";

  const levelOrganik = isFull ? 94 : 62;
  const levelAnorganik = isFull ? 71 : 44;
  const jarakOrganik = isFull ? 3 : 19;
  const jarakAnorganik = isFull ? 14 : 28;

  return {
    binStatus: {
      binId: "bin-001",
      status: {
        is_online: true,
        level_organik: levelOrganik,
        level_anorganik: levelAnorganik,
        jarak_organik: jarakOrganik,
        jarak_anorganik: jarakAnorganik,
        kapasitas_persen: Math.max(levelOrganik, levelAnorganik),
        lastUpdate: now - 4000,
      },
    },
    todayStats: {
      total: isFull ? 68 : 47,
      organik: isFull ? 44 : 29,
      anorganik: isFull ? 24 : 18,
    },
    latestWaste: {
      id: "demo-latest",
      jenis: isAnorganik ? "Anorganik" : "Organik",
      confidence: isAnorganik ? 0.968 : 0.942,
      binId: "bin-001",
      source: "esp32cam_http",
      timestamp: now - 12000,
    },
    imageUrl: isAnorganik
      ? "/demo/sample-inorganic.jpg"
      : "/demo/sample-organic.jpg",
    isScanning,
  };
}

export function getDemoHistoryData() {
  const base = new Date();
  base.setMinutes(base.getMinutes() - 3);
  const offsetMin = (mins) => base.getTime() - mins * 60 * 1000;

  return [
    { id: "log-10", timestamp: offsetMin(0), jenis: "Organik", confidence: 0.942, binId: "bin-001", source: "esp32cam_http" },
    { id: "log-09", timestamp: offsetMin(8), jenis: "Anorganik", confidence: 0.968, binId: "bin-001", source: "esp32cam_http" },
    { id: "log-08", timestamp: offsetMin(19), jenis: "Organik", confidence: 0.915, binId: "bin-001", source: "esp32cam_http" },
    { id: "log-07", timestamp: offsetMin(34), jenis: "Anorganik", confidence: 0.954, binId: "bin-001", source: "mqtt" },
    { id: "log-06", timestamp: offsetMin(51), jenis: "Organik", confidence: 0.897, binId: "bin-001", source: "esp32cam_http" },
    { id: "log-05", timestamp: offsetMin(74), jenis: "Organik", confidence: 0.931, binId: "bin-001", source: "esp32cam_http" },
    { id: "log-04", timestamp: offsetMin(96), jenis: "Anorganik", confidence: 0.976, binId: "bin-001", source: "esp32cam_http" },
    { id: "log-03", timestamp: offsetMin(122), jenis: "Organik", confidence: 0.884, binId: "bin-001", source: "mqtt" },
    { id: "log-02", timestamp: offsetMin(148), jenis: "Anorganik", confidence: 0.962, binId: "bin-001", source: "esp32cam_http" },
    { id: "log-01", timestamp: offsetMin(185), jenis: "Organik", confidence: 0.923, binId: "bin-001", source: "esp32cam_http" },
  ];
}
