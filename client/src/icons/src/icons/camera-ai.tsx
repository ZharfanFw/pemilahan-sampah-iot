import { createIcon } from "../create-icon"

/** Kamera AI */
export const CameraAiIcon = createIcon("CameraAiIcon", () => (
  <>
    <rect x="3" y="6.5" width="18" height="13.5" rx="3" stroke="none" style={{ fill: "var(--sb-body, currentColor)", fillOpacity: "var(--sb-body-opacity, 0.32)" }} />
    <path d="M8.2 4.2h7.6l1.2 2.3H7l1.2-2.3Z" stroke="none" style={{ fill: "var(--sb-detail, currentColor)", fillOpacity: "var(--sb-detail-opacity, 1)" }} />
    <circle cx="12" cy="13.2" r="3.8" stroke="none" style={{ fill: "var(--sb-detail, currentColor)", fillOpacity: "var(--sb-detail-opacity, 1)" }} />
  </>
))

export default CameraAiIcon
