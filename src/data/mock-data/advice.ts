import type { HealthProfile } from '../../components/shared/HealthProfileSelector'
import type { AirQualityStatus } from '../../components/shared/StatusBadge'

// Text is transcribed from the prototype advice frames; no live health advice is generated.
const good: Record<HealthProfile, string[]> = {
  General: ['Air is clean and safe for walking, running, and sports.', 'Outdoor air poses little to no health risk today.', 'Ventilate your home or room naturally throughout the day.'],
  Asthma: ['You can walk or exercise outdoors comfortably today.', 'Always carry your inhaler as a standard precaution.', 'Open windows to clear out indoor dust and stale air.'],
  Elderly: ['Clean air makes light outdoor activity safe and refreshing.', 'Enjoy time outside without respiratory strain.', 'Let fresh outdoor air circulate through living spaces.'],
  Children: ['Parks, playgrounds, and school sports are completely fine today.', 'Children can stay active outside as usual.', 'Keep classroom and bedroom windows open for natural ventilation.'],
}
const unhealthy: Record<HealthProfile, string[]> = {
  General: ['Move running, gym workouts, and heavy outdoor tasks indoors.', 'Use a well-fitted filtering mask if commuting or spending time outdoors.', 'Prevent outdoor smog and fine particles from entering your home.'],
  Asthma: ['Keep windows and doors closed to block outdoor smoke.', 'Avoid outdoor exercise, running, or prolonged walking.', 'Carry your rescue inhaler if you must go outside.'],
  Elderly: ['Stay inside where air is cleaner to avoid heart and lung strain.', 'Watch for shortness of breath, coughing, or unusual fatigue.', 'Keep windows shut and set AC or fans to recirculate mode.'],
  Children: ['Keep children inside from outdoor recess, parks, and sports practice.', 'Check for persistent coughing, wheezing, or unusual tiredness.', 'Reduce indoor smoke exposure and avoid incense or indoor smoke.'],
}
const sensitive: Record<HealthProfile, string[]> = {
  General: ['Take frequent breaks during outdoor workouts, running, or sports.', 'Move indoors if you notice throat irritation or mild coughing.', 'Limit indoor dust and smoke during busy morning and evening hours.'],
  Asthma: ['Switch outdoor running or sports to light indoor movement today.', 'Keep windows closed and run an air purifier on medium/high.', 'Keep your quick-relief inhaler within easy reach before stepping out.'],
  Elderly: ['Stick to brief, gentle walks and rest indoors if you feel tired.', 'Close outer doors and windows during hazy afternoon hours.', 'Stay away from heavy traffic exhaust and construction dust.'],
  Children: ['Limit long, high-energy outdoor sports and games today.', 'Bring children indoors promptly if breathing feels uncomfortable.', 'Reduce exposure to outdoor haze during afternoon peak pollution.'],
}
export function getAdvice(status: AirQualityStatus, profile: HealthProfile): string[] | null {
  if (status === 'Good') return good[profile]
  if (status === 'Unhealthy') return unhealthy[profile]
  if (status === 'Unhealthy for Sensitive People') return sensitive[profile]
  return null
}
