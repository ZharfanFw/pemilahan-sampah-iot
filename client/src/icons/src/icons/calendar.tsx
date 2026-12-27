import { createIcon } from "../create-icon"

/** Tanggal */
export const CalendarIcon = createIcon("CalendarIcon", () => (
  <>
    <rect x="3.5" y="5.5" width="17" height="15" rx="2.8" stroke="none" style={{ fill: "var(--sb-body, currentColor)", fillOpacity: "var(--sb-body-opacity, 0.32)" }} />
    <path d="M3.5 8.3a2.8 2.8 0 0 1 2.8-2.8h11.4a2.8 2.8 0 0 1 2.8 2.8V10h-17V8.3Z" stroke="none" style={{ fill: "var(--sb-detail, currentColor)", fillOpacity: "var(--sb-detail-opacity, 1)" }} />
    <rect x="7.4" y="3" width="2.2" height="4.2" rx="1.1" stroke="none" style={{ fill: "var(--sb-detail, currentColor)", fillOpacity: "var(--sb-detail-opacity, 1)" }} />
    <rect x="14.4" y="3" width="2.2" height="4.2" rx="1.1" stroke="none" style={{ fill: "var(--sb-detail, currentColor)", fillOpacity: "var(--sb-detail-opacity, 1)" }} />
  </>
))

export default CalendarIcon
