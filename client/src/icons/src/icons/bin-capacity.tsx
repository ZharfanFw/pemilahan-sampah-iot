import { createIcon } from "../create-icon"

/** Kapasitas Bin */
export const BinCapacityIcon = createIcon("BinCapacityIcon", () => (
  <>
    <path d="M5.5 7.5h13l-1.1 12a2 2 0 0 1-2 1.8H8.6a2 2 0 0 1-2-1.8l-1.1-12Z" stroke="none" style={{ fill: "var(--sb-body, currentColor)", fillOpacity: "var(--sb-body-opacity, 0.32)" }} />
    <rect x="4" y="4.8" width="16" height="2.4" rx="1.2" stroke="none" style={{ fill: "var(--sb-detail, currentColor)", fillOpacity: "var(--sb-detail-opacity, 1)" }} />
    <rect x="8.5" y="11.5" width="7" height="2.2" rx="1.1" stroke="none" style={{ fill: "var(--sb-detail, currentColor)", fillOpacity: "var(--sb-detail-opacity, 1)" }} />
    <rect x="9.2" y="15.5" width="5.6" height="2.2" rx="1.1" stroke="none" style={{ fill: "var(--sb-detail, currentColor)", fillOpacity: "var(--sb-detail-opacity, 1)" }} />
  </>
))

export default BinCapacityIcon
