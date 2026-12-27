import { createIcon } from "../create-icon"

/** Peringatan */
export const AlertWarningIcon = createIcon("AlertWarningIcon", () => (
  <>
    <path d="M10.3 4.3a2 2 0 0 1 3.4 0l7.4 13a2 2 0 0 1-1.7 3H4.6a2 2 0 0 1-1.7-3l7.4-13Z" stroke="none" style={{ fill: "var(--sb-body, currentColor)", fillOpacity: "var(--sb-body-opacity, 0.32)" }} />
    <rect x="10.9" y="8.6" width="2.2" height="5.6" rx="1.1" stroke="none" style={{ fill: "var(--sb-detail, currentColor)", fillOpacity: "var(--sb-detail-opacity, 1)" }} />
    <circle cx="12" cy="17" r="1.4" stroke="none" style={{ fill: "var(--sb-detail, currentColor)", fillOpacity: "var(--sb-detail-opacity, 1)" }} />
  </>
))

export default AlertWarningIcon
