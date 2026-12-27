import { useState, useEffect, useMemo } from "react";
import AppShell from "../components/AppShell";
import { getWasteHistory } from "../services/api";
import { getDemoHistoryData, isDemoMode } from "../services/demoData";
import {
  AlertWarningIcon,
  CalendarIcon,
  CameraAiIcon,
  MqttSignalIcon,
  OrganicLeafIcon,
  RecycleBottleIcon,
} from "../icons/src";

const CATEGORY_OPTIONS = ["Semua", "Organik", "Anorganik"];

export default function RiwayatSampah() {
  const demoActive = isDemoMode();

  const [riwayatData, setRiwayatData] = useState([]);
  const [loading, setLoading] = useState(!demoActive);
  const [error, setError] = useState(null);
  const [totalData, setTotalData] = useState(0);

  const [filterJenis, setFilterJenis] = useState("Semua");
  const [filterDate, setFilterDate] = useState(() =>
    new Date().toISOString().split("T")[0],
  );

  const demoLogs = useMemo(
    () => (demoActive ? getDemoHistoryData() : null),
    [demoActive],
  );

  useEffect(() => {
    if (demoActive) return;
    let active = true;

    const loadHistory = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await getWasteHistory(filterDate, 50);
        if (!active) return;
        if (res.success) {
          setRiwayatData(res.data || []);
          setTotalData(res.total || 0);
        }
      } catch (err) {
        if (!active) return;
        console.error("Gagal fetch riwayat:", err);
        setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    };

    loadHistory();
    return () => {
      active = false;
    };
  }, [demoActive, filterDate]);

  const activeLogs = demoLogs || riwayatData;
  const activeTotal = demoLogs ? demoLogs.length : totalData;

  const formatTimestamp = (timestamp) => {
    if (!timestamp) return "-";
    return new Date(timestamp).toLocaleString("id-ID", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  const filteredData = activeLogs.filter((item) =>
    filterJenis === "Semua" ? true : item.jenis === filterJenis,
  );

  const filterBar = (
    <div className="flex flex-wrap items-center gap-2.5">
      {/* Segmented Category Filter */}
      <div
        className="inline-flex p-1 rounded-xl bg-sidebar border border-border-subtle"
        role="group"
        aria-label="Filter kategori sampah"
      >
        {CATEGORY_OPTIONS.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilterJenis(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              filterJenis === cat
                ? "bg-surface text-brand shadow-2xs ring-1 ring-border-subtle"
                : "text-ink-secondary hover:text-ink-primary"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Date Filter */}
      <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-surface border border-border-subtle text-xs font-medium text-ink-secondary shadow-2xs">
        <CalendarIcon size={16} />
        <input
          type="date"
          aria-label="Filter tanggal riwayat"
          value={filterDate}
          onChange={(e) => setFilterDate(e.target.value)}
          className="bg-transparent text-xs font-mono text-ink-primary focus:outline-none cursor-pointer"
        />
      </label>
    </div>
  );

  return (
    <AppShell
      title="Riwayat Pemilahan"
      subtitle={
        activeTotal > 0
          ? `Log klasifikasi otomatis dari Firebase · ${filteredData.length} dari ${activeTotal} catatan ditampilkan.`
          : "Log aktivitas pemilahan sampah otomatis yang tercatat di Firebase."
      }
      headerAction={filterBar}
      deviceOnline={demoActive || !error}
    >
      {error && (
        <div className="mb-6 p-4 rounded-xl bg-warning-soft border border-warning-border flex items-start gap-3 icon-warning">
          <AlertWarningIcon size={20} className="shrink-0 mt-0.5" />
          <p className="text-sm text-ink-primary">
            <span className="font-semibold">Gagal memuat riwayat:</span> {error}
          </p>
        </div>
      )}

      {/* Desktop Table */}
      <div className="hidden md:block bg-surface rounded-2xl border border-border-subtle shadow-[0_2px_10px_-4px_rgba(20,32,26,0.06)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-sidebar/70 border-b border-border-subtle text-[11px] font-semibold text-ink-secondary uppercase tracking-wider">
                <th className="px-5 py-3.5 w-14">#</th>
                <th className="px-5 py-3.5">Waktu Masuk</th>
                <th className="px-5 py-3.5">Kategori</th>
                <th className="px-5 py-3.5">Confidence AI</th>
                <th className="px-5 py-3.5">Bin ID</th>
                <th className="px-5 py-3.5">Sumber</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle text-sm">
              {loading ? (
                [...Array(5)].map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    {[1, 2, 3, 4, 5, 6].map((c) => (
                      <td key={c} className="px-5 py-4">
                        <div className="h-4 bg-sidebar rounded w-20" />
                      </td>
                    ))}
                  </tr>
                ))
              ) : filteredData.length > 0 ? (
                filteredData.map((item, index) => {
                  const isOrganic = item.jenis === "Organik";
                  const confPct = item.confidence
                    ? Math.round(item.confidence * 1000) / 10
                    : 0;
                  const isCam = item.source === "esp32cam_http";

                  return (
                    <tr
                      key={item.id || index}
                      className="hover:bg-canvas/80 transition-colors"
                    >
                      <td className="px-5 py-3.5 font-mono text-xs text-ink-muted tabular-nums">
                        {String(index + 1).padStart(2, "0")}
                      </td>
                      <td className="px-5 py-3.5 font-mono text-xs text-ink-secondary tabular-nums">
                        {formatTimestamp(item.timestamp)}
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                            isOrganic
                              ? "bg-brand-soft text-brand border border-brand-border icon-brand"
                              : "bg-inorganic-soft text-inorganic border border-inorganic-border icon-inorganic"
                          }`}
                        >
                          {isOrganic ? (
                            <OrganicLeafIcon size={14} />
                          ) : (
                            <RecycleBottleIcon size={14} />
                          )}
                          {item.jenis}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <div className="w-20 h-1.5 bg-sidebar rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                isOrganic ? "bg-brand" : "bg-inorganic"
                              }`}
                              style={{ width: `${confPct}%` }}
                            />
                          </div>
                          <span className="font-mono text-xs font-semibold text-ink-primary tabular-nums">
                            {confPct ? `${confPct.toFixed(1)}%` : "-"}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-xs text-ink-secondary">
                        {item.binId || "-"}
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary">
                          {isCam ? (
                            <CameraAiIcon size={15} />
                          ) : (
                            <MqttSignalIcon size={15} />
                          )}
                          <span>{isCam ? "ESP32-CAM" : "MQTT"}</span>
                        </span>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="px-6 py-12 text-center text-sm text-ink-muted"
                  >
                    {activeLogs.length === 0
                      ? "Belum ada aktivitas pemilahan pada tanggal ini."
                      : "Tidak ada data yang cocok dengan kategori terpilih."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Card List (prevents cramped horizontal scrolling on phone screenshots) */}
      <div className="md:hidden space-y-3">
        {loading ? (
          [1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-surface p-4 rounded-2xl border border-border-subtle animate-pulse h-24"
            />
          ))
        ) : filteredData.length > 0 ? (
          filteredData.map((item, index) => {
            const isOrganic = item.jenis === "Organik";
            const confPct = item.confidence
              ? (item.confidence * 100).toFixed(1)
              : "-";
            const isCam = item.source === "esp32cam_http";

            return (
              <article
                key={item.id || index}
                className="bg-surface p-4 rounded-2xl border border-border-subtle shadow-2xs space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                      isOrganic
                        ? "bg-brand-soft text-brand border border-brand-border icon-brand"
                        : "bg-inorganic-soft text-inorganic border border-inorganic-border icon-inorganic"
                    }`}
                  >
                    {isOrganic ? (
                      <OrganicLeafIcon size={14} />
                    ) : (
                      <RecycleBottleIcon size={14} />
                    )}
                    {item.jenis}
                  </span>
                  <span className="font-mono text-xs font-semibold text-ink-primary tabular-nums">
                    Conf {confPct}%
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs text-ink-secondary">
                  <span className="font-mono tabular-nums">
                    {formatTimestamp(item.timestamp)}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium">
                    {isCam ? (
                      <CameraAiIcon size={14} />
                    ) : (
                      <MqttSignalIcon size={14} />
                    )}
                    {isCam ? "ESP32-CAM" : "MQTT"}
                  </span>
                </div>
              </article>
            );
          })
        ) : (
          <div className="bg-surface p-8 rounded-2xl border border-border-subtle text-center text-sm text-ink-muted">
            {riwayatData.length === 0
              ? "Belum ada aktivitas pemilahan pada tanggal ini."
              : "Tidak ada data yang cocok dengan kategori terpilih."}
          </div>
        )}
      </div>
    </AppShell>
  );
}
