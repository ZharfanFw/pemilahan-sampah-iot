import { createIcon } from "../create-icon"

/** Sensor Ultrasonik */
export const SensorWaveIcon = createIcon("SensorWaveIcon", () => (
  <>
    <rect x="4" y="3.2" width="16" height="6.2" rx="2" stroke="none" style={{ fill: "var(--sb-body, currentColor)", fillOpacity: "var(--sb-body-opacity, 0.32)" }} />
    <circle cx="8.5" cy="6.3" r="1.7" stroke="none" style={{ fill: "var(--sb-detail, currentColor)", fillOpacity: "var(--sb-detail-opacity, 1)" }} />
    <circle cx="15.5" cy="6.3" r="1.7" stroke="none" style={{ fill: "var(--sb-detail, currentColor)", fillOpacity: "var(--sb-detail-opacity, 1)" }} />
    <path d="M8.2 13.2a5.5 5.5 0 0 0 7.6 0" fill="none" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--sb-detail, currentColor)", strokeOpacity: "var(--sb-detail-opacity, 1)" }} />
    <path d="M5.5 17a9.2 9.2 0 0 0 13 0" fill="none" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--sb-detail, currentColor)", strokeOpacity: "var(--sb-detail-opacity, 1)" }} />
  </>
))

export default SensorWaveIcon
