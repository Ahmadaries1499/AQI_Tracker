import { useState } from 'react'
import { BottomNavigation, type NavigationTab } from './components/shared/BottomNavigation'
import { HealthProfileSelector, type HealthProfile } from './components/shared/HealthProfileSelector'
import { StatusBadge, type AirQualityStatus } from './components/shared/StatusBadge'
import { AdviceCard } from './components/shared/AdviceCard'
import './styles/showcase.css'

const tabs: NavigationTab[] = ['Map', 'Favourite', 'AQI Guide', 'Settings']
const profiles: HealthProfile[] = ['General', 'Asthma', 'Elderly', 'Children']
const statuses: AirQualityStatus[] = ['Good', 'Moderate', 'Unhealthy', 'Unhealthy for Sensitive People']

function ProfileExample({ initial }: { initial: HealthProfile }) {
  const [value, setValue] = useState(initial)
  return <HealthProfileSelector value={value} onChange={setValue} />
}

function NavigationExample({ initial }: { initial: NavigationTab }) {
  const [activeTab, setActiveTab] = useState(initial)
  return <BottomNavigation activeTab={activeTab} onChange={setActiveTab} />
}

export default function Showcase() {
  return <main className="showcase"><h1>Component showcase</h1><a href="#/welcome">Open AQI Tracker</a><section><h2>Bottom navigation</h2>{tabs.map(tab => <NavigationExample key={tab} initial={tab} />)}</section><section><h2>Health profile</h2>{profiles.map(profile => <ProfileExample key={profile} initial={profile} />)}</section><section><h2>Status badges</h2>{statuses.map(status => <div key={status}><StatusBadge status={status} /></div>)}</section><section><h2>Advice cards</h2>{statuses.map(status => <AdviceCard key={status} status={status} />)}</section></main>
}
