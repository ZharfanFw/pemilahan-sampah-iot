import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginService } from "../services/authService";
import { setDemoMode } from "../services/demoData";
import {
  SmartbinLogoIcon,
  CameraAiIcon,
  SensorWaveIcon,
  MqttSignalIcon,
  AlertWarningIcon,
} from "../icons/src";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      setDemoMode(false);
      await loginService(username, password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDemoEntry = () => {
    setDemoMode(true);
    navigate("/dashboard?demo=true");
  };

  return (
    <div className="min-h-screen bg-canvas text-ink-primary flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 bg-surface rounded-2xl border border-border-subtle shadow-[0_12px_40px_-16px_rgba(20,32,26,0.12)] overflow-hidden">
        {/* Left Panel — Product Context */}
        <section className="lg:col-span-6 bg-sidebar p-7 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-border-subtle">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-brand flex items-center justify-center icon-on-brand shadow-xs">
                <SmartbinLogoIcon size={24} />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-ink-primary">
                  SmartBin
                </h1>
                <p className="text-xs font-medium text-ink-secondary">
                  Pemilahan Sampah Otomatis IoT
                </p>
              </div>
            </div>

            <h2 className="mt-8 text-2xl sm:text-[1.65rem] font-bold tracking-tight text-ink-primary leading-snug">
              Pantau klasifikasi AI dan kapasitas bin secara real-time.
            </h2>
            <p className="mt-3 text-sm text-ink-secondary leading-relaxed">
              Terintegrasi dengan kamera ESP32-CAM, inferensi MobileNetV2, dan
              sensor ultrasonik HC-SR04 untuk pemilahan organik dan anorganik
              otomatis.
            </p>

            <div className="mt-7 space-y-3">
              <div className="flex items-start gap-3 p-3 rounded-xl bg-surface/80 border border-border-subtle">
                <div className="mt-0.5 icon-brand shrink-0">
                  <CameraAiIcon size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink-primary">
                    Computer Vision MobileNetV2
                  </p>
                  <p className="text-xs text-ink-secondary mt-0.5">
                    Akurasi uji <span className="font-mono font-semibold text-ink-primary">88.4%</span> · inferensi ~300 ms
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-surface/80 border border-border-subtle">
                <div className="mt-0.5 icon-inorganic shrink-0">
                  <SensorWaveIcon size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink-primary">
                    Sensor Kapasitas Dual-Kompartemen
                  </p>
                  <p className="text-xs text-ink-secondary mt-0.5">
                    Pemantauan tinggi sampah Organik & Anorganik real-time
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-border-subtle flex items-center justify-between text-xs text-ink-muted">
            <span className="flex items-center gap-1.5 icon-brand">
              <MqttSignalIcon size={16} />
              <span className="font-mono">MQTT + Firebase RTDB</span>
            </span>
            <span className="font-mono">v2.0</span>
          </div>
        </section>

        {/* Right Panel — Sign In Form */}
        <section className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center">
          <div className="mb-7">
            <h2 className="text-2xl font-bold tracking-tight text-ink-primary">
              Masuk ke Dashboard
            </h2>
            <p className="text-sm text-ink-secondary mt-1">
              Gunakan akun petugas untuk mengelola perangkat SmartBin.
            </p>
          </div>

          {error && (
            <div className="mb-5 p-3.5 rounded-xl bg-danger-soft border border-danger-border flex items-start gap-2.5 icon-danger">
              <AlertWarningIcon size={18} className="shrink-0 mt-0.5" />
              <p className="text-sm text-danger font-medium">{error}</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="username"
                className="block text-sm font-semibold text-ink-primary mb-1.5"
              >
                Username
              </label>
              <input
                id="username"
                type="text"
                autoComplete="username"
                placeholder="Masukkan username petugas"
                className="w-full px-3.5 py-2.5 rounded-xl bg-canvas/70 border border-border-strong text-sm text-ink-primary placeholder:text-ink-muted focus:bg-surface focus:border-brand focus:outline-none transition-colors"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-semibold text-ink-primary mb-1.5"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 rounded-xl bg-canvas/70 border border-border-strong text-sm text-ink-primary placeholder:text-ink-muted focus:bg-surface focus:border-brand focus:outline-none transition-colors"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold text-white bg-brand hover:bg-brand-hover disabled:opacity-55 transition-colors shadow-xs cursor-pointer mt-2"
            >
              {loading ? "Memverifikasi..." : "Masuk"}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-border-subtle">
            <button
              type="button"
              onClick={handleDemoEntry}
              className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold text-brand bg-brand-soft border border-brand-border hover:bg-brand-soft/80 transition-colors cursor-pointer"
            >
              Buka Mode Demo (Tanpa Perangkat)
            </button>
            <p className="text-xs text-ink-muted text-center mt-2">
              Menampilkan simulasi sensor, riwayat, dan deteksi kamera AI.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
