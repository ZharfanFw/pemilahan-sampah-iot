import { createIcon } from "../create-icon"

/** Pengaturan */
export const SettingsIcon = createIcon("SettingsIcon", () => (
  <>
    <path d="M10.4 3.2h3.2l.8 2.2c.6.2 1.2.5 1.7.9l2.2-.8 1.6 2.8-1.5 1.8c.1.6.1 1.2 0 1.8l1.5 1.8-1.6 2.8-2.2-.8c-.5.4-1.1.7-1.7.9l-.8 2.2h-3.2l-.8-2.2c-.6-.2-1.2-.5-1.7-.9l-2.2.8-1.6-2.8 1.5-1.8a6.8 6.8 0 0 1 0-1.8L4.1 8.3l1.6-2.8 2.2.8c.5-.4 1.1-.7 1.7-.9l.8-2.2Z" stroke="none" style={{ fill: "var(--sb-body, currentColor)", fillOpacity: "var(--sb-body-opacity, 0.32)" }} />
    <circle cx="12" cy="12" r="3.4" stroke="none" style={{ fill: "var(--sb-detail, currentColor)", fillOpacity: "var(--sb-detail-opacity, 1)" }} />
  </>
))

export default SettingsIcon
