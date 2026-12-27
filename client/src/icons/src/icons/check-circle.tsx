import { createIcon } from "../create-icon"

/** Online / Sukses */
export const CheckCircleIcon = createIcon("CheckCircleIcon", () => (
  <>
    <circle cx="12" cy="12" r="9.2" stroke="none" style={{ fill: "var(--sb-body, currentColor)", fillOpacity: "var(--sb-body-opacity, 0.32)" }} />
    <path d="M8.2 12.3l2.6 2.6 5.2-5.4" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--sb-detail, currentColor)", strokeOpacity: "var(--sb-detail-opacity, 1)" }} />
  </>
))

export default CheckCircleIcon
