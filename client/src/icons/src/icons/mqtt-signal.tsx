import { createIcon } from "../create-icon"

/** Sinyal MQTT */
export const MqttSignalIcon = createIcon("MqttSignalIcon", () => (
  <>
    <path d="M3.8 9.2a11.8 11.8 0 0 1 16.4 0" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--sb-body, currentColor)", strokeOpacity: "var(--sb-body-opacity, 0.32)" }} />
    <path d="M7.2 13a7.2 7.2 0 0 1 9.6 0" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--sb-detail, currentColor)", strokeOpacity: "var(--sb-detail-opacity, 1)" }} />
    <circle cx="12" cy="17.8" r="2.4" stroke="none" style={{ fill: "var(--sb-detail, currentColor)", fillOpacity: "var(--sb-detail-opacity, 1)" }} />
  </>
))

export default MqttSignalIcon
