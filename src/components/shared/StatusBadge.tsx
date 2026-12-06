import './StatusBadge.css'

export type AirQualityStatus = 'Good' | 'Moderate' | 'Unhealthy' | 'Unhealthy for Sensitive People'

const statusClass: Record<AirQualityStatus, string> = {
  Good: 'good',
  Moderate: 'moderate',
  Unhealthy: 'unhealthy',
  'Unhealthy for Sensitive People': 'sensitive',
}

export function StatusBadge({ status }: { status: AirQualityStatus }) {
  return <span className={`status-badge status-badge--${statusClass[status]}`}><span>{status}</span></span>
}
