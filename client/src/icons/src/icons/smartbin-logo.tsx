import { createIcon } from "../create-icon"

/** SmartBin Logo */
export const SmartbinLogoIcon = createIcon("SmartbinLogoIcon", () => (
  <>
    <path d="M6 8.5h12l-1 11.2a2 2 0 0 1-2 1.8H9a2 2 0 0 1-2-1.8L6 8.5Z" stroke="none" style={{ fill: "var(--sb-body, currentColor)", fillOpacity: "var(--sb-body-opacity, 0.32)" }} />
    <rect x="4.5" y="6.2" width="15" height="2.4" rx="1.2" stroke="none" style={{ fill: "var(--sb-detail, currentColor)", fillOpacity: "var(--sb-detail-opacity, 1)" }} />
    <path d="M9.5 4.2A1.7 1.7 0 0 1 11.2 2.5h1.6a1.7 1.7 0 0 1 1.7 1.7v2h-5v-2Z" stroke="none" style={{ fill: "var(--sb-detail, currentColor)", fillOpacity: "var(--sb-detail-opacity, 1)" }} />
    <path d="M12 11.8c2.2 0 3.8 1.5 3.8 3.6 0 2.3-1.9 3.8-3.8 3.8s-3.8-1.5-3.8-3.8c0-.5.1-1 .3-1.4 1.1.3 2.2.1 2.9-.8.3-.4.5-.8.6-1.4Z" stroke="none" style={{ fill: "var(--sb-detail, currentColor)", fillOpacity: "var(--sb-detail-opacity, 1)" }} />
  </>
))

export default SmartbinLogoIcon
