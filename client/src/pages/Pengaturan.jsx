import { useState, useEffect, useMemo } from "react";
import AppShell from "../components/AppShell";
import { getBinStatus, getServerHealth } from "../services/api";
import {
  DEMO_USER,
  getDemoDashboardData,
  getDemoPreset,
  isDemoMode,
} from "../services/demoData";
import {
  AlertWarningIcon,
  CheckCircleIcon,
  CpuDeviceIcon,
  MqttSignalIcon,
  SensorWaveIcon,
  SlidersIcon,
} from "../icons/src";

export default function Pengaturan() {
  const demoActive = isDemoMode();
  const storedUser = JSON.parse(localStorage.getItem("user") || "null");
  const user = demoActive
    ? DEMO_USER
    : storedUser || { nama: "Petugas", role: "Petugas Administrasi" };

  const [binStatus, setBinStatus] = useState(null);
  const [serverOnline, setServerOnline] = useState(demoActive);
  const [loading, setLoading] = useState(!demoActive);
  const [error, setError] = useState(null);

  const [config, setConfig] = useState({
    tinggiMaks: 50,
    batasPenuh: 5,
    mqttBroker: "127.0.0.1:1883 (Aedes Local)",
    deviceId: "bin-001",
  });
  const [saving, setSaving] = useState(false);
  const [savedMessage, setSavedMessage] = useState("");

  const demoBinStatus = useMemo(
    () => (demoActive ? getDemoDashboardData(getDemoPreset()).binStatus : null),
    [demoActive],
  );

  useEffect(() => {
    if (demoActive) return;
    let active = true;

    const loadStatus = async () => {
      try {
        setError(null);
        const [binRes, healthRes] = await Promise.all([
          getBinStatus("bin-001"),
          getServerHealth(),
        ]);
        if (!active) return;
        if (binRes.success) setBinStatus(binRes.data);
        setServerOnline(healthRes.online);
      } catch (err) {
        if (!active) return;
        console.error("Gagal fetch status:", err);
        setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    };

    loadStatus();
    const interval = setInterval(loadStatus, 10000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [demoActive]);

  const effectiveBinStatus = demoBinStatus || binStatus;

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSavedMessage("");
    setError(null);

    if (demoActive) {
      setTimeout(() => {
        setSaving(false);
        setSavedMessage(
          `Kalibrasi tersimpan: Tinggi ${config.tinggiMaks} cm, batas penuh ${config.batasPenuh} cm.`,
        );
      }, 350);
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        `http://${window.location.hostname}:3000/api/bins/config`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(token && { Authorization: `Bearer ${token}` }),
          },
          body: JSON.stringify({
            binId: "bin-001",
            tinggiMaks: Number(config.tinggiMaks),
            batasPenuh: Number(config.batasPenuh),
          }),
        },
      );

      const result = await response.json();
      if (response.ok) {
        setSavedMessage("Konfigurasi kalibrasi berhasil dikirim ke perangkat.");
      } else {
        setError(result.message || "Gagal menyimpan kalibrasi.");
      }
    } catch (err) {
      console.error("Error saving config:", err);
      setError("Gagal terhubung ke server backend.");
    } finally {
      setSaving(false);
    }
  };

  const isOnline = effectiveBinStatus?.status?.is_online ?? false;
  const currentCapacity = effectiveBinStatus?.status?.kapasitas_persen ?? 0;
  const lastUpdate = effectiveBinStatus?.status?.lastUpdate
    ? new Date(effectiveBinStatus.status.lastUpdate).toLocaleString("id-ID")
    : "-";

  const effectiveRange = Math.max(
    0,
    Number(config.tinggiMaks) - Number(config.batasPenuh),
  );

  return (
    <AppShell
      title="Pengaturan Sistem"
      subtitle="Kelola kalibrasi sensor ultrasonik HC-SR04 dan pantau konektivitas perangkat."
      deviceOnline={isOnline}
    >
      {error && (
        <div className="mb-6 p-4 rounded-xl bg-warning-soft border border-warning-border flex items-start gap-3 icon-warning">
          <AlertWarningIcon size={20} className="shrink-0 mt-0.5" />
          <p className="text-sm text-ink-primary">
            <span className="font-semibold">Gagal memuat status:</span> {error}
          </p>
        </div>
      )}

      {savedMessage && (
        <div className="mb-6 p-4 rounded-xl bg-brand-soft border border-brand-border flex items-center justify-between gap-3 icon-brand">
          <div className="flex items-center gap-2.5">
            <CheckCircleIcon size={20} className="shrink-0" />
            <p className="text-sm font-medium text-ink-primary">
              {savedMessage}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSavedMessage("")}
            className="text-xs font-semibold text-brand hover:underline cursor-pointer"
          >
            Tutup
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Kalibrasi Sensor Ultrasonik */}
        <section className="lg:col-span-6 bg-surface p-6 rounded-2xl border border-border-subtle shadow-[0_2px_10px_-4px_rgba(20,32,26,0.06)]">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-brand-soft border border-brand-border flex items-center justify-center icon-brand shrink-0">
              <SlidersIcon size={20} />
            </div>
            <div>
              <h2 className="text-base font-bold text-ink-primary">
                Kalibrasi Sensor Ultrasonik
              </h2>
              <p className="text-xs text-ink-secondary">
                HC-SR04 pengukur kedalaman kompartemen Organik & Anorganik
              </p>
            </div>
          </div>

          {/* Visual Range Summary */}
          <div className="mb-5 p-3.5 rounded-xl bg-canvas border border-border-subtle flex items-center justify-between text-xs">
            <span className="flex items-center gap-2 text-ink-secondary font-medium icon-brand">
              <SensorWaveIcon size={16} />
              Rentang Ukur Efektif
            </span>
            <span className="font-mono font-semibold text-ink-primary tabular-nums">
              {effectiveRange} cm (0% – 100%)
            </span>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label
                htmlFor="tinggi-maks"
                className="block text-sm font-semibold text-ink-primary mb-1.5"
              >
                Tinggi Maksimal Tong (Kondisi Kosong)
              </label>
              <div className="relative">
                <input
                  id="tinggi-maks"
                  type="number"
                  min={10}
                  max={200}
                  value={config.tinggiMaks}
                  onChange={(e) =>
                    setConfig({ ...config, tinggiMaks: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 pr-12 rounded-xl bg-canvas/70 border border-border-strong font-mono text-sm text-ink-primary focus:bg-surface focus:border-brand focus:outline-none transition-colors tabular-nums"
                />
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-mono text-ink-muted">
                  cm
                </span>
              </div>
            </div>

            <div>
              <label
                htmlFor="batas-penuh"
                className="block text-sm font-semibold text-ink-primary mb-1.5"
              >
                Batas Jarak Penuh (100%)
              </label>
              <div className="relative">
                <input
                  id="batas-penuh"
                  type="number"
                  min={2}
                  max={50}
                  value={config.batasPenuh}
                  onChange={(e) =>
                    setConfig({ ...config, batasPenuh: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 pr-12 rounded-xl bg-canvas/70 border border-border-strong font-mono text-sm text-ink-primary focus:bg-surface focus:border-brand focus:outline-none transition-colors tabular-nums"
                />
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-mono text-ink-muted">
                  cm
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold text-white bg-brand hover:bg-brand-hover disabled:opacity-55 transition-colors shadow-xs cursor-pointer mt-2"
            >
              {saving ? "Menyimpan..." : "Simpan Kalibrasi"}
            </button>
          </form>
        </section>

        {/* Status Konektivitas & Profil */}
        <section className="lg:col-span-6 space-y-6">
          <div className="bg-surface p-6 rounded-2xl border border-border-subtle shadow-[0_2px_10px_-4px_rgba(20,32,26,0.06)]">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-inorganic-soft border border-inorganic-border flex items-center justify-center icon-inorganic shrink-0">
                <MqttSignalIcon size={20} />
              </div>
              <div>
                <h2 className="text-base font-bold text-ink-primary">
                  Status Konektivitas
                </h2>
                <p className="text-xs text-ink-secondary">
                  Kesehatan server backend, broker MQTT, dan perangkat ESP32-CAM
                </p>
              </div>
            </div>

            {loading ? (
              <div className="space-y-3 animate-pulse">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-11 bg-sidebar rounded-xl" />
                ))}
              </div>
            ) : (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between px-3.5 py-3 rounded-xl bg-canvas border border-border-subtle">
                  <span className="text-sm font-medium text-ink-primary">
                    API Server Backend
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 font-mono text-xs font-semibold ${
                      serverOnline ? "text-brand" : "text-danger"
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        serverOnline ? "bg-brand" : "bg-danger"
                      }`}
                    />
                    {serverOnline ? "CONNECTED" : "DISCONNECTED"}
                  </span>
                </div>

                <div className="flex items-center justify-between px-3.5 py-3 rounded-xl bg-canvas border border-border-subtle">
                  <span className="text-sm font-medium text-ink-primary">
                    Perangkat SmartBin ({config.deviceId})
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 font-mono text-xs font-semibold ${
                      isOnline ? "text-brand" : "text-danger"
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isOnline ? "bg-brand" : "bg-danger"
                      }`}
                    />
                    {isOnline ? "ONLINE" : "OFFLINE"}
                  </span>
                </div>

                <div className="flex items-center justify-between px-3.5 py-3 rounded-xl bg-canvas border border-border-subtle">
                  <span className="text-sm font-medium text-ink-primary">
                    MQTT Broker
                  </span>
                  <span className="font-mono text-xs text-ink-secondary">
                    {config.mqttBroker}
                  </span>
                </div>

                <div className="flex items-center justify-between px-3.5 py-3 rounded-xl bg-canvas border border-border-subtle">
                  <span className="text-sm font-medium text-ink-primary">
                    Sinkronisasi Terakhir
                  </span>
                  <span className="font-mono text-xs text-ink-secondary tabular-nums">
                    {lastUpdate}
                  </span>
                </div>

                <div className="flex items-center justify-between px-3.5 py-3 rounded-xl bg-canvas border border-border-subtle">
                  <span className="text-sm font-medium text-ink-primary">
                    Kapasitas Maksimal Saat Ini
                  </span>
                  <span className="font-mono text-xs font-bold text-inorganic tabular-nums">
                    {currentCapacity}%
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Informasi Akun */}
          <div className="bg-surface p-6 rounded-2xl border border-border-subtle shadow-[0_2px_10px_-4px_rgba(20,32,26,0.06)] flex items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-12 h-12 rounded-2xl bg-brand text-white font-bold text-lg flex items-center justify-center shrink-0">
                {(user.nama || "P").charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-base font-bold text-ink-primary truncate">
                  {user.nama}
                </p>
                <p className="text-xs font-medium text-ink-secondary truncate">
                  {user.role || "Petugas Administrasi"}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-brand-soft text-brand border border-brand-border text-xs font-mono font-semibold shrink-0 icon-brand">
              <CpuDeviceIcon size={14} />
              Aktif
            </span>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
