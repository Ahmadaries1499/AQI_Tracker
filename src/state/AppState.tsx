import { createContext, useContext, useEffect, useReducer, type ReactNode } from 'react'
import { cities, type City } from '../data/mock-data/airQuality'
import type { HealthProfile } from '../components/shared/HealthProfileSelector'

type State = { profile: HealthProfile; favourites: City[]; currentCity: City; comparedCities: City[]; textSize: number; highContrast: boolean }
type Action = { type: 'profile'; value: HealthProfile } | { type: 'toggleFavourite'; value: City } | { type: 'favourites'; value: City[] } | { type: 'city'; value: City } | { type: 'comparison'; value: City[] } | { type: 'textSize'; value: number } | { type: 'contrast'; value: boolean }
const initial: State = { profile: 'General', favourites: [], currentCity: 'Faisalabad', comparedCities: ['Lahore'], textSize: 0, highContrast: false }
const profiles: HealthProfile[] = ['General', 'Asthma', 'Elderly', 'Children']
const isCity = (x: unknown): x is City => typeof x === 'string' && Object.hasOwn(cities, x)
function loadState(): State {
  try {
    const saved = JSON.parse(localStorage.getItem('aqi-preferences-v1') || '{}')
    return { profile: profiles.includes(saved.profile) ? saved.profile : initial.profile, favourites: Array.isArray(saved.favourites) ? [...new Set<City>(saved.favourites.filter(isCity))] : [], currentCity: isCity(saved.currentCity) ? saved.currentCity : initial.currentCity, comparedCities: Array.isArray(saved.comparedCities) ? [...new Set<City>(saved.comparedCities.filter(isCity))].slice(0, 2) : initial.comparedCities, textSize: [0, 1, 2].includes(saved.textSize) ? saved.textSize : 0, highContrast: saved.highContrast === true }
  } catch { return initial }
}
function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'profile': return { ...state, profile: action.value }
    case 'toggleFavourite': return { ...state, favourites: state.favourites.includes(action.value) ? state.favourites.filter(x => x !== action.value) : [...state.favourites, action.value] }
    case 'favourites': return { ...state, favourites: action.value }
    case 'city': return { ...state, currentCity: action.value }
    case 'comparison': return { ...state, comparedCities: action.value.slice(0, 2) }
    case 'textSize': return { ...state, textSize: action.value }
    case 'contrast': return { ...state, highContrast: action.value }
  }
}
const Context = createContext<{ state: State; dispatch: React.Dispatch<Action> } | null>(null)
export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initial, loadState)
  useEffect(() => { try { localStorage.setItem('aqi-preferences-v1', JSON.stringify(state)) } catch { /* storage is optional */ } }, [state])
  return <Context.Provider value={{ state, dispatch }}><div className="app-preferences" data-text-size={state.textSize} data-high-contrast={state.highContrast}>{children}</div></Context.Provider>
}
export function useAppState() { const value = useContext(Context); if (!value) throw new Error('AppStateProvider is missing'); return value }
