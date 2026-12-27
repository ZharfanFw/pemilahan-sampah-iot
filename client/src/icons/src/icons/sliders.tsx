import { createIcon } from "../create-icon"

/** Kalibrasi */
export const SlidersIcon = createIcon("SlidersIcon", () => (
  <>
    <rect x="3.5" y="6.4" width="17" height="2.2" rx="1.1" stroke="none" style={{ fill: "var(--sb-body, currentColor)", fillOpacity: "var(--sb-body-opacity, 0.32)" }} />
    <rect x="3.5" y="15.4" width="17" height="2.2" rx="1.1" stroke="none" style={{ fill: "var(--sb-body, currentColor)", fillOpacity: "var(--sb-body-opacity, 0.32)" }} />
    <circle cx="9" cy="7.5" r="3" stroke="none" style={{ fill: "var(--sb-detail, currentColor)", fillOpacity: "var(--sb-detail-opacity, 1)" }} />
    <circle cx="15" cy="16.5" r="3" stroke="none" style={{ fill: "var(--sb-detail, currentColor)", fillOpacity: "var(--sb-detail-opacity, 1)" }} />
  </>
))

export default SlidersIcon
