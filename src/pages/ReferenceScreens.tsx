import { useState, type ReactNode } from 'react'
import { BottomNavigation, type NavigationTab } from '../components/shared/BottomNavigation'
import chevron from '../assets/figma/guide-chevron.svg'
import backIcon from '../assets/figma/back-original.svg'
import { useAppState } from '../state/AppState'
import { cities, type City } from '../data/mock-data/airQuality'

type Props = { navigate: (path: string) => void }
const links: Partial<Record<NavigationTab, string>> = { Map: '/map', Favourite: '/favourites', 'AQI Guide': '/guide', Settings: '/settings' }
function Shell({ title, tab, navigate, children }: Props & { title: string; tab?: NavigationTab; children: ReactNode }) {
  return <main className="phone-screen"><header className="screen-header">{!tab && <button className="screen-back" onClick={() => navigate('/settings')} aria-label="Back"><img className="back-icon" src={backIcon} alt="" /></button>}<h1>{title}</h1></header><div className="screen-content">{children}</div>{tab && <div className="screen-nav"><BottomNavigation activeTab={tab} onChange={next => { const path = links[next]; if (path) navigate(path) }} /></div>}</main>
}
const levels = [
  { name: 'Good', range: '0–50', letter: 'G', color: '#1b7f46', width: 55, text: 'Air quality is satisfactory and poses little or no risk. Enjoy outdoor activity.' },
  { name: 'Moderate', range: '51–100', letter: 'M', color: '#f5c400', width: 110, text: 'Air quality is acceptable. Unusually sensitive people should consider shorter or lighter outdoor exertion.' },
  { name: 'Unhealthy for sensitive groups', range: '101–150', letter: 'S', color: '#f08a24', width: 165, text: 'Children, older adults and people with heart or lung disease should reduce long or heavy outdoor exertion.' },
  { name: 'Unhealthy', range: '151–200', letter: 'U', color: '#c9302c', width: 220, text: 'Everyone may begin to feel effects. Limit time outdoors, and sensitive groups should stay inside.' },
]
export function GuideScreen({ navigate }: Props) {
  const [open, setOpen] = useState<string | null>(null)
  return <Shell title="AQI Guide" tab="AQI Guide" navigate={navigate}><p className="screen-intro">Tap a level to see what it means for your health and what to do.</p><div className="guide-list">{levels.map(level => <div className="guide-card" key={level.name}><button className="guide-card__button" type="button" onClick={() => level.text && setOpen(open === level.name ? null : level.name)} aria-expanded={level.text ? open === level.name : undefined}><span className="guide-card__badge" style={{ background: level.color, color: level.letter === 'M' || level.letter === 'S' ? '#1a1a1a' : '#fff' }}>{level.letter}</span><span className="guide-card__labels"><strong>{level.name}</strong><small>AQI {level.range}</small></span><img className={open === level.name ? 'guide-chevron is-open' : 'guide-chevron'} src={chevron} alt="" /></button><div className="guide-track"><span style={{ width: level.width, background: level.color }} /></div>{open === level.name && level.text && <div className="guide-expanded"><strong>WHAT TO DO</strong><p>{level.text}</p></div>}</div>)}</div></Shell>
}
export function FavouritesScreen({ navigate }: Props) {
  const { state, dispatch } = useAppState(); const saved = state.favourites
  const restore = () => dispatch({ type: 'favourites', value: [...new Set<City>([...saved, 'Lahore', 'Islamabad'])] })
  return <Shell title="Favourites" tab="Favourite" navigate={navigate}><p className="screen-intro">Your saved cities. Sample readings shown for this prototype.</p>{saved.length === 0 ? <div className="favourites-empty"><strong>No saved cities yet</strong><strong>Add the sample cities to get started.</strong></div> : <div className="saved-list">{saved.map(city => <div className="saved-city" key={city}><span className={cities[city].status === 'Good' ? 'reading green' : cities[city].status === 'Unhealthy' ? 'reading red' : 'reading orange'}>{cities[city].aqi}<small>AQI</small></span><span><strong>{city}</strong><small>{cities[city].status}</small></span><button aria-label={`Remove ${city} from favourites`} onClick={() => dispatch({ type: 'toggleFavourite', value: city })}>Remove</button></div>)}</div>}<div className="favourite-actions">{saved.length === 0 && <button onClick={restore}>Add sample cities</button>}{saved.length === 1 && <button onClick={restore}>Restore sample cities</button>}<button onClick={() => { dispatch({ type: 'comparison', value: saved.slice(0, 2) }); navigate('/compare') }}>Compare cities</button></div></Shell>
}
export function SettingsScreen({ navigate }: Props) {
  const { state, dispatch } = useAppState()
  return <Shell title="Settings" tab="Settings" navigate={navigate}><div className="settings-card"><strong>Text size</strong><div className="text-slider"><span>A</span><input aria-label="Text size" type="range" min="0" max="2" value={state.textSize} onChange={event => dispatch({ type: 'textSize', value: Number(event.target.value) })} /><b>A</b></div><div className="settings-preview"><small>PREVIEW</small><p>Islamabad · AQI 92 · Moderate</p></div></div><div className="settings-card setting-row"><strong>High contrast</strong><button className={state.highContrast ? 'contrast-toggle active' : 'contrast-toggle'} aria-label="High contrast" aria-pressed={state.highContrast} onClick={() => dispatch({ type: 'contrast', value: !state.highContrast })}><span /></button></div><button className="sources-link" onClick={() => navigate('/sources')}>Data sources &amp; disclaimer <span>›</span></button></Shell>
}
export function SourcesScreen({ navigate }: Props) {
  return <Shell title="Data Sources" navigate={navigate}><section className="sources-card"><h2>Where the numbers come from</h2><p>The app shows an Air Quality Index from 0 to 500, grouped into six health levels: Good, Moderate, Unhealthy for sensitive groups, Unhealthy, Very unhealthy and Hazardous.</p><p>Readings in this prototype are sample values for layout and testing. They are not live measurements.</p></section><section className="sources-card"><h2>Disclaimer</h2><p>Air quality can change quickly and differs from street to street. Use the guide as general information, not medical advice. If you have heart or lung disease, ask your doctor what level is safe for you.</p></section></Shell>
}
