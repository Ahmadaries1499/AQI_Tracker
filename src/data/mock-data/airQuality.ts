import type { AirQualityStatus } from '../../components/shared/StatusBadge'

export type City = 'Islamabad' | 'Faisalabad' | 'Lahore'
export const cities: Record<City, { aqi: number; status: AirQualityStatus; pollutant: string }> = {
  Islamabad: { aqi: 41, status: 'Good', pollutant: 'PM₂.₅' },
  Faisalabad: { aqi: 142, status: 'Unhealthy for Sensitive People', pollutant: 'PM₂.₅' },
  Lahore: { aqi: 168, status: 'Unhealthy', pollutant: 'PM₂.₅' },
}
export const days = [
  { name: 'Mon', date: 'Mon 17 Nov', aqi: 42, status: 'Good' },
  { name: 'Tue', date: 'Tue 18 Nov', aqi: 105, status: 'Unhealthy for Sensitive People' },
  { name: 'Wed', date: 'Wed 19 Nov', aqi: 168, status: 'Unhealthy' },
  { name: 'Thu', date: 'Thu 20 Nov', aqi: 75, status: 'Moderate' },
  { name: 'Fri', date: 'Fri 21 Nov', aqi: 100, status: 'Moderate' },
  { name: 'Sat', date: 'Sat 22 Nov', aqi: 142, status: 'Unhealthy for Sensitive People' },
  { name: 'Sun', date: 'Sun 23 Nov', aqi: 48, status: 'Good' },
] satisfies { name: string; date: string; aqi: number; status: AirQualityStatus }[]

// The three prototype trend frames use the same sample readings in different orders.
const trendValues: Record<City, number[]> = {
  Islamabad: [42, 105, 168, 75, 100, 142, 48],
  Lahore: [168, 42, 75, 105, 48, 142, 100],
  Faisalabad: [105, 42, 75, 168, 48, 142, 100],
}
export function getCityDays(city: City) {
  return days.map((day, index) => {
    const aqi = trendValues[city][index]
    const status: AirQualityStatus = aqi <= 50 ? 'Good' : aqi <= 100 ? 'Moderate' : aqi <= 150 ? 'Unhealthy for Sensitive People' : 'Unhealthy'
    return { ...day, aqi, status }
  })
}
