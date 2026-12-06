import map from '../../assets/figma/map.png'
import mapActive from '../../assets/figma/map-active.png'
import star from '../../assets/figma/star.png'
import starActive from '../../assets/figma/star-active.png'
import book from '../../assets/figma/book.png'
import bookActive from '../../assets/figma/book-active.png'
import settings from '../../assets/figma/settings.png'
import settingsActive from '../../assets/figma/settings-active.png'
import './components.css'

export type NavigationTab = 'Map' | 'Favourite' | 'AQI Guide' | 'Settings'
const tabs: { value: NavigationTab; label: string; icon: string; activeIcon: string }[] = [
  { value: 'Map', label: 'Map', icon: map, activeIcon: mapActive },
  { value: 'Favourite', label: 'Favourites', icon: star, activeIcon: starActive },
  { value: 'AQI Guide', label: 'AQI Guide', icon: book, activeIcon: bookActive },
  { value: 'Settings', label: 'Settings', icon: settings, activeIcon: settingsActive },
]
export function BottomNavigation({ activeTab, onChange }: { activeTab: NavigationTab; onChange?: (tab: NavigationTab) => void }) {
  return <nav className="bottom-navigation" aria-label="Main navigation">{tabs.map((tab) => <button key={tab.value} type="button" aria-current={activeTab === tab.value ? 'page' : undefined} onClick={() => onChange?.(tab.value)}><img src={activeTab === tab.value ? tab.activeIcon : tab.icon} alt="" /><span>{tab.label}</span></button>)}</nav>
}
