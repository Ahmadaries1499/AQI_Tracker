import chevron from '../../assets/figma/chevron.svg'
import './components.css'

export type HealthProfile = 'General' | 'Asthma' | 'Elderly' | 'Children'
export function HealthProfileSelector({ value, onChange }: { value: HealthProfile; onChange?: (profile: HealthProfile) => void }) {
  return <label className="health-profile"><span>Health Profile: {value}</span><img src={chevron} alt="" /><select aria-label="Health profile" value={value} onChange={event => onChange?.(event.target.value as HealthProfile)}>{(['General', 'Asthma', 'Elderly', 'Children'] as const).map(profile => <option key={profile} value={profile}>{profile}</option>)}</select></label>
}
