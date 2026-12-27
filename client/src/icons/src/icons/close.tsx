import { createIcon } from "../create-icon"

/** Close */
export const CloseIcon = createIcon("CloseIcon", () => (
  <>
    <circle cx="12" cy="12" r="9.2" stroke="none" style={{ fill: "var(--sb-body, currentColor)", fillOpacity: "var(--sb-body-opacity, 0.32)" }} />
    <path d="M8.8 8.8 15.2 15.2" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--sb-detail, currentColor)", strokeOpacity: "var(--sb-detail-opacity, 1)" }} />
    <path d="M15.2 8.8 8.8 15.2" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--sb-detail, currentColor)", strokeOpacity: "var(--sb-detail-opacity, 1)" }} />
  </>
))

export default CloseIcon
