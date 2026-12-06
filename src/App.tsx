import { useEffect, useState } from 'react'
import Showcase from './Showcase'
import { GuideScreen, FavouritesScreen, SettingsScreen, SourcesScreen } from './pages/ReferenceScreens'
import { Welcome, Onboarding, MapScreen, SearchScreen, CityScreen, AdviceScreen, TrendScreen, DayScreen, CompareScreen } from './pages/AppScreens'
import { cities, type City } from './data/mock-data/airQuality'
import './styles/screens.css'
import { useAppState } from './state/AppState'

export default function App() {
  const [route, setRoute] = useState(window.location.hash || '#/showcase')
  useEffect(() => { const update = () => setRoute(window.location.hash || '#/showcase'); window.addEventListener('hashchange', update); return () => window.removeEventListener('hashchange', update) }, [])
  const navigate = (path: string) => { window.location.hash = path }
  const parts = route.slice(2).split('/')
  const validCity = (value: string | undefined): City => value && Object.hasOwn(cities, value) ? value as City : 'Lahore'
  const { dispatch } = useAppState()
  useEffect(() => { if (['city', 'advice', 'trend'].includes(parts[0]) && parts[1] && Object.hasOwn(cities, parts[1])) dispatch({ type: 'city', value: parts[1] as City }) }, [route, dispatch])
  if (route === '#/welcome') return <Welcome navigate={navigate} />
  if (parts[0] === 'onboarding' && (parts[1] === 'track' || parts[1] === 'plan' || parts[1] === 'air')) return <Onboarding step={parts[1]} navigate={navigate} />
  if (route === '#/map') return <MapScreen navigate={navigate} />
  if (route === '#/search') return <SearchScreen navigate={navigate} />
  if (parts[0] === 'city') return <CityScreen city={validCity(parts[1])} navigate={navigate} />
  if (parts[0] === 'advice') return <AdviceScreen city={validCity(parts[1])} navigate={navigate} />
  if (parts[0] === 'trend') return <TrendScreen city={validCity(parts[1])} navigate={navigate} />
  if (parts[0] === 'day') return <DayScreen index={Number.isInteger(Number(parts[1])) ? Math.min(6, Math.max(0, Number(parts[1]))) : 0} city={validCity(parts[2])} navigate={navigate} />
  if (parts[0] === 'compare') return <CompareScreen picker={parts[1] === 'choose'} navigate={navigate} />
  if (route === '#/guide') return <GuideScreen navigate={navigate} />
  if (route === '#/favourites') return <FavouritesScreen navigate={navigate} />
  if (route === '#/settings') return <SettingsScreen navigate={navigate} />
  if (route === '#/sources') return <SourcesScreen navigate={navigate} />
  return <Showcase />
}
