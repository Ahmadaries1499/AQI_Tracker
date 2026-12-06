import type { AirQualityStatus } from './StatusBadge'
import sensitive from '../../assets/figma/advice-sensitive.svg'
import unhealthy from '../../assets/figma/advice-unhealthy.svg'
import moderate from '../../assets/figma/advice-moderate.svg'
import good from '../../assets/figma/advice-good.svg'
import './components.css'

const variants: Record<AirQualityStatus, { className: string; image: string; symbol: string; title: string; description: string }> = {
  Good: { className: 'good', image: good, symbol: ':)', title: 'Air Quality is Good', description: 'Safe for all outdoor activites' },
  Moderate: { className: 'moderate', image: moderate, symbol: '!', title: 'Acceptable Air Quality', description: 'Sensitive groups should limit prolonged excertion' },
  Unhealthy: { className: 'unhealthy', image: unhealthy, symbol: '!', title: 'Limit Outdoor activities', description: 'Sensitive groups may experience health effects' },
  'Unhealthy for Sensitive People': { className: 'sensitive', image: sensitive, symbol: '!', title: 'Limit Outdoor activities', description: 'Sensitive groups may experience health effects' },
}
export function AdviceCard({ status }: { status: AirQualityStatus }) {
  const variant = variants[status]
  return <article className={`advice-card advice-card--${variant.className}`}><div className="advice-card__icon" aria-hidden="true"><img src={variant.image} alt="" /><span>{variant.symbol}</span></div><h3>{variant.title}</h3><p>{variant.description}</p></article>
}
