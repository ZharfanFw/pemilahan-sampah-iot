import { createIcon } from "../create-icon"

/** Riwayat */
export const HistoryIcon = createIcon("HistoryIcon", () => (
  <>
    <circle cx="12" cy="12" r="9.2" stroke="none" style={{ fill: "var(--sb-body, currentColor)", fillOpacity: "var(--sb-body-opacity, 0.32)" }} />
    <path d="M12 7.2v5.1l3.4 2" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--sb-detail, currentColor)", strokeOpacity: "var(--sb-detail-opacity, 1)" }} />
  </>
))

export default HistoryIcon
