import { useState, useEffect, useMemo } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import AppShell from "../components/AppShell";
import { getBinStatus, getWasteStats, getWasteLatest } from "../services/api";
import {
  getDemoDashboardData,
  getDemoPreset,
  isDemoMode,
} from "../services/demoData";
import {
  AlertWarningIcon,
  BinCapacityIcon,
  CameraAiIcon,
  CheckCircleIcon,
  CpuDeviceIcon,
  OrganicLeafIcon,
  RecycleBottleIcon,
} from "../icons/src";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

export default function Dashboard() {
  const demoActive = isDemoMode();
  const [demoPreset, setDemoPresetState] = useState(getDemoPreset);

  const [binStatus, setBinStatus] = useState(null);
  const [todayStats, setTodayStats] = useState({
    total: 0,
    organik: 0,
    anorganik: 0,
  });
  const [loading, setLoading] = useState(!demoActive);
  const [error, setError] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(() => (demoActive ? new Date() : null));

  const [latestWaste, setLatestWaste] = useState(null);
  const [, setPrevTimestamp] = useState(0);
  const [isScanning, setIsScanning] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [imgTimestamp, setImgTimestamp] = useState(() => Date.now());

  const demoData = useMemo(
    () => (demoActive ? getDemoDashboardData(demoPreset) : null),
    [demoActive, demoPreset],
  );

  // Listen to demo preset switcher from AppShell
  useEffect(() => {
    if (!demoActive) return;
    const onPreset = (e) => {
      setDemoPresetState(e.detail);
      setLastUpdate(new Date());
    };
    window.addEventListener("smartbin:demo-preset", onPreset);
    return () => window.removeEventListener("smartbin:demo-preset", onPreset);
  }, [demoActive]);

  // Live API polling
  useEffect(() => {
    if (demoActive) return;
    let active = true;

    const loadDashboard = async () => {
      try {
        const [binRes, statsRes, latestRes] = await Promise.all([
          getBinStatus("bin-001"),
          getWasteStats("today", "bin-001"),
          getWasteLatest(),
        ]);
        if (!active) return;

        setError(null);

        if (binRes.success) setBinStatus(binRes.data);
        if (statsRes.success) setTodayStats(statsRes.data);

        if (latestRes.success && latestRes.data) {
          const currentWaste = latestRes.data;
          setLatestWaste(currentWaste);

          setPrevTimestamp((prev) => {
            if (prev === 0) {
              setShowResult(true);
              return currentWaste.timestamp;
            }
            if (currentWaste.timestamp > prev) {
              setIsScanning(true);
              setShowResult(false);
              setTimeout(() => {
                if (!active) return;
                setIsScanning(false);
                setShowResult(true);
              }, 800);
              return currentWaste.timestamp;
            }
            return prev;
          });
        } else if (latestRes.success && !latestRes.data) {
          setLatestWaste(null);
        }

        setLastUpdate(new Date());
        setImgTimestamp(Date.now());
      } catch (err) {
        if (!active) return;
        console.error("Gagal fetch data dashboard:", err);
        setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    };

    loadDashboard();
    const interval = setInterval(loadDashboard, 1500);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [demoActive]);

  // Derived metrics (demo takes precedence when Demo Mode is active)
  const effectiveBinStatus = demoData ? demoData.binStatus : binStatus;
  const effectiveStats = demoData ? demoData.todayStats : todayStats;
  const effectiveLatestWaste = demoData ? demoData.latestWaste : latestWaste;
  const effectiveIsScanning = demoData ? demoData.isScanning : isScanning;
  const effectiveShowResult = demoData ? !demoData.isScanning : showResult;

  const capacityOrganik = effectiveBinStatus?.status?.level_organik ?? 0;
  const capacityAnorganik = effectiveBinStatus?.status?.level_anorganik ?? 0;
  const distOrganik = effectiveBinStatus?.status?.jarak_organik ?? -1;
  const distAnorganik = effectiveBinStatus?.status?.jarak_anorganik ?? -1;
  const capacity =
    effectiveBinStatus?.status?.kapasitas_persen ??
    Math.max(capacityOrganik, capacityAnorganik);
  const isOnline = effectiveBinStatus?.status?.is_online ?? false;
  const isCameraOffline = !isOnline;
  const isBinFull = capacity >= 90;

  const organikPct =
    effectiveStats.total > 0
      ? Math.round((effectiveStats.organik / effectiveStats.total) * 100)
      : 0;
  const anorganikPct = effectiveStats.total > 0 ? 100 - organikPct : 0;

  const cameraSrc = demoData
    ? demoData.imageUrl
    : `http://${window.location.hostname}:3000/uploads/latest.jpg?t=${imgTimestamp}`;

  // Chart.js config styled to Eco-Tech palette
  const chartData = {
    labels: ["Organik", "Anorganik"],
    datasets: [
      {
        label: "Item Terpilah",
        data: [effectiveStats.organik || 0, effectiveStats.anorganik || 0],
        backgroundColor: ["#0F8A5F", "#1D6FD8"],
        hoverBackgroundColor: ["#0B6E4B", "#1759B0"],
        borderRadius: 10,
        borderSkipped: false,
        maxBarThickness: 72,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#14201A",
        titleFont: { family: "'Plus Jakarta Sans', sans-serif", size: 12, weight: "600" },
        bodyFont: { family: "'JetBrains Mono', monospace", size: 12 },
        padding: 10,
        cornerRadius: 8,
        displayColors: false,
        callbacks: {
          label: (ctx) => `${ctx.parsed.y} item`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        border: { display: false },
        ticks: {
          color: "#4D5D54",
          font: { family: "'Plus Jakarta Sans', sans-serif", size: 13, weight: "600" },
        },
      },
      y: {
        beginAtZero: true,
        border: { display: false },
        grid: { color: "#EEF1EB" },
        ticks: {
          stepSize: 5,
          color: "#78887F",
          font: { family: "'JetBrains Mono', monospace", size: 11 },
        },
      },
    },
  };

  const statusPill = (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface border border-border-subtle text-xs font-medium text-ink-secondary shadow-2xs">
      <span
        className={`w-2 h-2 rounded-full ${
          error ? "bg-danger" : isOnline ? "bg-brand" : "bg-ink-muted"
        }`}
      />
      <span className="font-mono tabular-nums">
        {loading && !effectiveBinStatus
          ? "Memuat..."
          : lastUpdate
            ? `Sinkron ${lastUpdate.toLocaleTimeString("id-ID")}`
            : "Menunggu data"}
      </span>
    </div>
  );

  return (
    <AppShell
      title="Ringkasan Pemilahan"
      subtitle="Pemantauan klasifikasi AI dan kapasitas kompartemen secara real-time."
      headerAction={statusPill}
      deviceOnline={isOnline}
    >
      {/* Error Banner */}
      {error && (
        <div className="mb-6 p-4 rounded-xl bg-warning-soft border border-warning-border flex items-start gap-3 icon-warning">
          <AlertWarningIcon size={20} className="shrink-0 mt-0.5" />
          <p className="text-sm text-ink-primary">
            <span className="font-semibold">Koneksi terganggu:</span> {error}.
            Sistem mencoba menyambung ulang secara otomatis.
          </p>
        </div>
      )}

      {/* Bin Full Critical Alert */}
      {isBinFull && (
        <div className="mb-6 p-4 rounded-xl bg-danger-soft border border-danger-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-3 icon-danger">
            <AlertWarningIcon size={22} className="shrink-0 mt-0.5 sm:mt-0" />
            <div>
              <p className="text-sm font-bold text-danger">
                Kapasitas SmartBin mencapai {capacity}% — perlu pengosongan
              </p>
              <p className="text-xs text-ink-secondary mt-0.5">
                Kompartemen{" "}
                {capacityOrganik >= capacityAnorganik ? "Organik" : "Anorganik"}{" "}
                sudah melewati ambang batas 90%. Segera lakukan pengangkutan.
              </p>
            </div>
          </div>
          <span className="self-start sm:self-center px-2.5 py-1 rounded-lg bg-danger text-white font-mono text-xs font-semibold tabular-nums shrink-0">
            KRITIS · {capacity}%
          </span>
        </div>
      )}

      {loading && !effectiveBinStatus ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-surface p-6 rounded-2xl border border-border-subtle animate-pulse h-36"
            >
              <div className="h-4 bg-sidebar rounded w-1/2 mb-4" />
              <div className="h-8 bg-sidebar rounded w-1/3" />
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          {/* KPI Row */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* 1. Status Perangkat */}
            <article className="bg-surface p-5 rounded-2xl border border-border-subtle shadow-[0_2px_10px_-4px_rgba(20,32,26,0.06)] flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-ink-secondary">
                  Status Perangkat
                </span>
                <span className={isOnline ? "icon-brand" : "icon-danger"}>
                  <CpuDeviceIcon size={20} />
                </span>
              </div>

              <div className="mt-4 flex items-center gap-2.5">
                <span className={isOnline ? "icon-brand" : "icon-danger"}>
                  {isOnline ? (
                    <CheckCircleIcon size={24} />
                  ) : (
                    <AlertWarningIcon size={24} />
                  )}
                </span>
                <span
                  className={`text-2xl font-bold tracking-tight ${
                    isOnline ? "text-brand" : "text-danger"
                  }`}
                >
                  {isOnline ? "ONLINE" : "OFFLINE"}
                </span>
              </div>

              <div className="mt-4 pt-3 border-t border-border-subtle flex items-center justify-between text-xs text-ink-muted font-mono">
                <span>ID: bin-001</span>
                <span>ESP32-CAM · MQTT</span>
              </div>
            </article>

            {/* 2. Kapasitas Kompartemen */}
            <article
              className={`p-5 rounded-2xl border shadow-[0_2px_10px_-4px_rgba(20,32,26,0.06)] flex flex-col justify-between transition-colors ${
                isBinFull
                  ? "bg-danger-soft/45 border-danger-border"
                  : "bg-surface border-border-subtle"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-ink-secondary">
                  Kapasitas Bin
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-mono font-semibold px-2 py-0.5 rounded-md tabular-nums ${
                    isBinFull
                      ? "bg-danger-soft text-danger border border-danger-border"
                      : "bg-sidebar text-ink-secondary"
                  }`}
                >
                  <BinCapacityIcon size={14} />
                  Max {capacity}%
                </span>
              </div>

              <div className="space-y-3.5">
                {/* Organik */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-semibold text-ink-primary flex items-center gap-1.5 icon-brand">
                      <OrganicLeafIcon size={15} />
                      Organik
                    </span>
                    <span className="font-mono font-semibold text-ink-primary tabular-nums">
                      {capacityOrganik}%
                      {(demoActive
                        ? distOrganik >= 0
                        : capacityOrganik > 0 &&
                          distOrganik > 0 &&
                          distOrganik <= 19.5) && (
                        <span className="text-ink-muted font-normal">
                          {" "}
                          · {distOrganik} cm
                        </span>
                      )}
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-sidebar rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        capacityOrganik >= 90 ? "bg-danger" : "bg-brand"
                      }`}
                      style={{ width: `${Math.min(100, capacityOrganik)}%` }}
                    />
                  </div>
                </div>

                {/* Anorganik */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-semibold text-ink-primary flex items-center gap-1.5 icon-inorganic">
                      <RecycleBottleIcon size={15} />
                      Anorganik
                    </span>
                    <span className="font-mono font-semibold text-ink-primary tabular-nums">
                      {capacityAnorganik}%
                      {(demoActive
                        ? distAnorganik >= 0
                        : capacityAnorganik > 0 &&
                          distAnorganik > 0 &&
                          distAnorganik <= 19.5) && (
                        <span className="text-ink-muted font-normal">
                          {" "}
                          · {distAnorganik} cm
                        </span>
                      )}
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-sidebar rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        capacityAnorganik >= 90 ? "bg-danger" : "bg-inorganic"
                      }`}
                      style={{ width: `${Math.min(100, capacityAnorganik)}%` }}
                    />
                  </div>
                </div>
              </div>
            </article>

            {/* 3. Total Pemilahan Hari Ini */}
            <article className="bg-surface p-5 rounded-2xl border border-border-subtle shadow-[0_2px_10px_-4px_rgba(20,32,26,0.06)] flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-ink-secondary">
                  Total Terpilah Hari Ini
                </span>
                <span className="text-xs font-mono text-ink-muted">24 jam</span>
              </div>

              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-3xl font-extrabold tracking-tight text-ink-primary font-mono tabular-nums">
                  {effectiveStats.total}
                </span>
                <span className="text-sm font-medium text-ink-secondary">
                  item sampah
                </span>
              </div>

              <div className="mt-4 pt-3 border-t border-border-subtle flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-brand-soft text-brand text-xs font-semibold font-mono tabular-nums icon-brand">
                  <OrganicLeafIcon size={14} />
                  {effectiveStats.organik} Organik
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-inorganic-soft text-inorganic text-xs font-semibold font-mono tabular-nums icon-inorganic">
                  <RecycleBottleIcon size={14} />
                  {effectiveStats.anorganik} Anorganik
                </span>
              </div>
            </article>
          </section>

          {/* Main Visual Row: Chart + AI Camera Feed */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Bar Chart Card */}
            <div className="lg:col-span-7 bg-surface p-6 rounded-2xl border border-border-subtle shadow-[0_2px_10px_-4px_rgba(20,32,26,0.06)] flex flex-col">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
                <div>
                  <h2 className="text-base font-bold text-ink-primary">
                    Distribusi Klasifikasi Hari Ini
                  </h2>
                  <p className="text-xs text-ink-secondary mt-0.5">
                    Perbandingan jumlah sampah organik dan anorganik yang masuk
                  </p>
                </div>
                <div className="flex items-center gap-3 text-xs font-mono tabular-nums">
                  <span className="flex items-center gap-1.5 text-brand font-semibold">
                    <span className="w-2.5 h-2.5 rounded-xs bg-brand" />
                    {organikPct}%
                  </span>
                  <span className="flex items-center gap-1.5 text-inorganic font-semibold">
                    <span className="w-2.5 h-2.5 rounded-xs bg-inorganic" />
                    {anorganikPct}%
                  </span>
                </div>
              </div>

              <div className="w-full h-72 relative flex-1">
                <Bar data={chartData} options={chartOptions} />
              </div>
            </div>

            {/* AI Camera Detection HUD */}
            <div className="lg:col-span-5 bg-surface p-6 rounded-2xl border border-border-subtle shadow-[0_2px_10px_-4px_rgba(20,32,26,0.06)] flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 icon-brand">
                  <CameraAiIcon size={20} />
                  <h2 className="text-base font-bold text-ink-primary">
                    Deteksi Kamera AI
                  </h2>
                </div>

                {isCameraOffline ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-sidebar text-ink-muted">
                    <span className="w-1.5 h-1.5 rounded-full bg-ink-muted" />
                    OFFLINE
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-brand-soft text-brand border border-brand-border">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
                    LIVE FEED
                  </span>
                )}
              </div>

              {/* Camera Viewport */}
              <div className="relative flex-1 min-h-[272px] bg-[#0E1612] rounded-xl overflow-hidden border border-[#223129]">
                <img
                  src={cameraSrc}
                  alt="Tangkapan kamera ESP32-CAM terakhir"
                  className={`w-full h-full object-cover transition-opacity duration-300 ${
                    isCameraOffline
                      ? "opacity-0 absolute pointer-events-none"
                      : "opacity-100"
                  }`}
                />

                {/* Offline Placeholder */}
                {isCameraOffline && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 text-white/60">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-3 icon-on-brand">
                      <CameraAiIcon size={24} />
                    </div>
                    <p className="text-sm font-semibold text-white/85">
                      Kamera ESP32-CAM Offline
                    </p>
                    <p className="text-xs text-white/50 mt-1">
                      Menunggu koneksi stream dari perangkat keras.
                    </p>
                  </div>
                )}

                {/* AI Scanning Laser Overlay */}
                {effectiveIsScanning && !isCameraOffline && (
                  <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute left-0 right-0 h-0.5 bg-[#34D399] shadow-[0_0_16px_2px_rgba(52,211,153,0.85)] animate-scan-beam" />
                    <div className="absolute inset-0 bg-[#0E1612]/45 backdrop-blur-[1px] flex flex-col items-center justify-center">
                      <div className="w-9 h-9 border-[3px] border-[#34D399] border-t-transparent rounded-full animate-spin mb-2.5" />
                      <span className="px-3 py-1 rounded-full bg-[#0E1612]/80 border border-[#34D399]/40 text-[#34D399] font-mono text-[11px] font-semibold tracking-wider">
                        MENGANALISIS OBJEK...
                      </span>
                    </div>
                  </div>
                )}

                {/* Bounding Box Overlay */}
                {effectiveShowResult && effectiveLatestWaste && !isCameraOffline && (
                  <div className="absolute inset-0 pointer-events-none">
                    {/* Telemetry Header */}
                    <div className="absolute top-2.5 left-3 right-3 flex items-center justify-between text-[10px] font-mono text-white/80">
                      <span className="px-1.5 py-0.5 rounded bg-black/55 backdrop-blur-xs">
                        OV2640 · 320×240
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-black/55 backdrop-blur-xs">
                        MobileNetV2
                      </span>
                    </div>

                    {/* Detection Box */}
                    <div
                      className="absolute rounded-lg border-2 transition-all duration-300"
                      style={{
                        left: "16%",
                        top: "20%",
                        width: "68%",
                        height: "54%",
                        borderColor:
                          effectiveLatestWaste.jenis === "Organik"
                            ? "#34D399"
                            : "#60A5FA",
                      }}
                    >
                      <div
                        className="absolute -top-7 -left-[2px] px-2.5 py-0.5 rounded-t-md text-[11px] font-mono font-semibold text-white flex items-center gap-1.5 shadow-sm tabular-nums"
                        style={{
                          backgroundColor:
                            effectiveLatestWaste.jenis === "Organik"
                              ? "#0F8A5F"
                              : "#1D6FD8",
                        }}
                      >
                        <span>{effectiveLatestWaste.jenis.toUpperCase()}</span>
                        <span className="opacity-90">
                          {(effectiveLatestWaste.confidence * 100).toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Bottom Metadata Bar */}
                <div className="absolute bottom-0 inset-x-0 bg-[#0E1612]/82 backdrop-blur-xs px-3.5 py-2.5 flex items-center justify-between border-t border-white/10">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white truncate">
                      {isCameraOffline
                        ? "Koneksi kamera terputus"
                        : effectiveIsScanning
                          ? "Memproses citra masuk..."
                          : effectiveShowResult && effectiveLatestWaste
                            ? `Terdeteksi: ${effectiveLatestWaste.jenis}`
                            : "Siap mendeteksi objek"}
                    </p>
                    <p className="text-[11px] font-mono text-white/60 tabular-nums">
                      {isCameraOffline
                        ? "Periksa daya & WiFi ESP32"
                        : effectiveShowResult && effectiveLatestWaste
                          ? new Date(
                              effectiveLatestWaste.timestamp,
                            ).toLocaleTimeString("id-ID")
                          : "Menunggu sensor IR..."}
                    </p>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-md font-mono text-[10px] font-semibold border shrink-0 ${
                      isCameraOffline
                        ? "bg-white/10 text-white/60 border-white/15"
                        : "bg-[#0F8A5F]/25 text-[#6EE7B7] border-[#34D399]/35"
                    }`}
                  >
                    {isCameraOffline ? "OFFLINE" : "AUTO"}
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </AppShell>
  );
}
