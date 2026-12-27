import { createIcon } from "../create-icon"

/** Menu */
export const MenuIcon = createIcon("MenuIcon", () => (
  <>
    <rect x="3.5" y="5.2" width="17" height="2.4" rx="1.2" stroke="none" style={{ fill: "var(--sb-body, currentColor)", fillOpacity: "var(--sb-body-opacity, 0.32)" }} />
    <rect x="3.5" y="10.8" width="17" height="2.4" rx="1.2" stroke="none" style={{ fill: "var(--sb-detail, currentColor)", fillOpacity: "var(--sb-detail-opacity, 1)" }} />
    <rect x="3.5" y="16.4" width="12" height="2.4" rx="1.2" stroke="none" style={{ fill: "var(--sb-detail, currentColor)", fillOpacity: "var(--sb-detail-opacity, 1)" }} />
  </>
))

export default MenuIcon
