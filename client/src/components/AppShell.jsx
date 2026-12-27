import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  SmartbinLogoIcon,
  DashboardIcon,
  HistoryIcon,
  SettingsIcon,
  SignOutIcon,
  MenuIcon,
  CloseIcon,
} from "../icons/src";
import {
  DEMO_PRESETS,
  DEMO_USER,
  getDemoPreset,
  isDemoMode,
  setDemoMode,
  setDemoPreset,
} from "../services/demoData";

const NAV_ITEMS = [
  { to: "/dashboard", label: "Dashboard Utama", Icon: DashboardIcon },
  { to: "/riwayat", label: "Riwayat Sampah", Icon: HistoryIcon },
  { to: "/pengaturan", label: "Pengaturan", Icon: SettingsIcon },
];

export default function AppShell({
  title,
  subtitle,
  headerAction,
  deviceOnline = false,
  children,
}) {
  const navigate = useNavigate();
  const demoActive = isDemoMode();
  const storedUser = JSON.parse(localStorage.getItem("user") || "null");
  const user = demoActive
    ? DEMO_USER
    : storedUser || { nama: "Petugas", role: "Operator SmartBin" };

  const [mobileOpen, setMobileOpen] = useState(false);
  const [preset, setPreset] = useState(getDemoPreset);
  const [hideDemoBar, setHideDemoBar] = useState(false);

  // Restore hidden demo toolbar with keyboard shortcut "D"
  useEffect(() => {
    if (!demoActive) return;
    const onKeyDown = (e) => {
      if (
        e.key.toLowerCase() === "d" &&
        !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)
      ) {
        setHideDemoBar((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [demoActive]);

  const handlePresetChange = (id) => {
    setPreset(id);
    setDemoPreset(id);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setDemoMode(false);
    navigate("/login");
  };

  const renderSidebarBody = (onNavigate) => (
    <div className="flex flex-col h-full">
      {/* Brand */}
      <div className="px-5 pt-6 pb-5 border-b border-border-subtle">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand flex items-center justify-center shadow-xs icon-on-brand shrink-0">
            <SmartbinLogoIcon size={22} />
          </div>
          <div className="min-w-0">
            <div className="text-lg font-bold tracking-tight text-ink-primary leading-tight">
              SmartBin
            </div>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  deviceOnline ? "bg-brand" : "bg-ink-muted"
                }`}
              />
              <span className="text-xs font-medium text-ink-secondary font-mono">
                bin-001 · {deviceOnline ? "online" : "offline"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4" aria-label="Navigasi utama">
        <ul className="space-y-1">
          {NAV_ITEMS.map(({ to, label, Icon }) => (
            <li key={to}>
              <NavLink
                to={to}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-surface text-brand shadow-xs ring-1 ring-border-subtle"
                      : "text-ink-secondary hover:bg-surface/65 hover:text-ink-primary"
                  }`
                }
              >
                <Icon size={20} />
                <span>{label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* User & Sign Out */}
      <div className="p-4 border-t border-border-subtle space-y-3">
        <div className="flex items-center gap-3 px-2">
          <div className="w-9 h-9 rounded-full bg-brand-soft border border-brand-border text-brand font-bold text-sm flex items-center justify-center shrink-0">
            {(user.nama || "P").charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-ink-primary truncate">
              {user.nama}
            </p>
            <p className="text-xs text-ink-muted truncate">
              {user.role || "Petugas Administrasi"}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-sm font-semibold text-danger bg-danger-soft/80 border border-danger-border/70 hover:bg-danger-soft transition-colors cursor-pointer icon-danger"
        >
          <SignOutIcon size={18} />
          <span>{demoActive ? "Keluar Demo" : "Sign Out"}</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-canvas text-ink-primary flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-sidebar border-r border-border-subtle z-20">
        {renderSidebarBody(undefined)}
      </aside>

      {/* Mobile Header */}
      <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 h-14 bg-surface/95 backdrop-blur-xs border-b border-border-subtle">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-brand flex items-center justify-center icon-on-brand">
            <SmartbinLogoIcon size={18} />
          </div>
          <span className="font-bold text-base tracking-tight text-ink-primary">
            SmartBin
          </span>
        </div>
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Buka menu navigasi"
          className="p-2 rounded-lg text-ink-secondary hover:bg-sidebar transition-colors cursor-pointer"
        >
          <MenuIcon size={22} />
        </button>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-ink-primary/35 backdrop-blur-[1px]"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative w-72 max-w-[82vw] bg-sidebar border-r border-border-subtle shadow-xl flex flex-col z-10">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Tutup menu navigasi"
              className="absolute top-4 right-4 p-1.5 rounded-lg text-ink-secondary hover:bg-surface transition-colors cursor-pointer"
            >
              <CloseIcon size={20} />
            </button>
            {renderSidebarBody(() => setMobileOpen(false))}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 lg:pl-64 min-w-0">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          <header className="mb-6 lg:mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-[1.75rem] font-bold tracking-tight text-ink-primary leading-tight">
                {title}
              </h1>
              {subtitle && (
                <p className="text-sm text-ink-secondary mt-1.5">{subtitle}</p>
              )}
            </div>
            {headerAction && <div className="shrink-0">{headerAction}</div>}
          </header>

          {children}
        </div>
      </main>

      {/* Floating Demo Scenario Switcher (hidden cleanly for portfolio screenshots) */}
      {demoActive && !hideDemoBar && (
        <div className="fixed bottom-4 right-4 z-40 flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-ink-primary/92 text-white shadow-lg border border-white/10 backdrop-blur-xs max-w-[calc(100vw-2rem)]">
          <span className="px-2.5 text-[11px] font-mono font-semibold text-brand-border uppercase tracking-wider">
            Demo
          </span>
          {DEMO_PRESETS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handlePresetChange(item.id)}
              className={`px-2.5 py-1 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                preset === item.id
                  ? "bg-brand text-white"
                  : "text-white/75 hover:text-white hover:bg-white/10"
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setHideDemoBar(true)}
            title="Sembunyikan toolbar untuk screenshot (tekan D untuk tampilkan lagi)"
            className="ml-1 px-2.5 py-1 rounded-xl text-xs font-medium text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            Sembunyikan
          </button>
        </div>
      )}
    </div>
  );
}
