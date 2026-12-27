import { createIcon } from "../create-icon"

/** Perangkat IoT */
export const CpuDeviceIcon = createIcon("CpuDeviceIcon", () => (
  <>
    <rect x="5.5" y="5.5" width="13" height="13" rx="2.6" stroke="none" style={{ fill: "var(--sb-body, currentColor)", fillOpacity: "var(--sb-body-opacity, 0.32)" }} />
    <rect x="9" y="9" width="6" height="6" rx="1.4" stroke="none" style={{ fill: "var(--sb-detail, currentColor)", fillOpacity: "var(--sb-detail-opacity, 1)" }} />
    <path d="M9 3v2.5M15 3v2.5M9 18.5V21M15 18.5V21M3 9h2.5M3 15h2.5M18.5 9H21M18.5 15H21" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--sb-detail, currentColor)", strokeOpacity: "var(--sb-detail-opacity, 1)" }} />
  </>
))

export default CpuDeviceIcon
