import { createIcon } from "../create-icon"

/** Dashboard */
export const DashboardIcon = createIcon("DashboardIcon", () => (
  <>
    <rect x="3" y="3" width="8" height="10" rx="2.2" stroke="none" style={{ fill: "var(--sb-body, currentColor)", fillOpacity: "var(--sb-body-opacity, 0.32)" }} />
    <rect x="13" y="11" width="8" height="10" rx="2.2" stroke="none" style={{ fill: "var(--sb-body, currentColor)", fillOpacity: "var(--sb-body-opacity, 0.32)" }} />
    <rect x="13" y="3" width="8" height="6" rx="2" stroke="none" style={{ fill: "var(--sb-detail, currentColor)", fillOpacity: "var(--sb-detail-opacity, 1)" }} />
    <rect x="3" y="15" width="8" height="6" rx="2" stroke="none" style={{ fill: "var(--sb-detail, currentColor)", fillOpacity: "var(--sb-detail-opacity, 1)" }} />
  </>
))

export default DashboardIcon
