import axios from 'axios'

const OPENWEATHER_API_KEY = process.env.OPENWEATHER_API_KEY || ''
const BASE_URL = 'https://api.openweathermap.org/data/2.5'

export interface WeatherData {
  lat: number
  lon: number
  timezone: string
  current: {
    temp: number
    feels_like: number
    humidity: number
    weather: Array<{
      id: number
      main: string
      description: string
      icon: string
    }>
  }
  daily?: Array<{
    dt: number
    temp: {
      day: number
      min: number
      max: number
    }
    weather: Array<{
      id: number
      main: string
      description: string
      icon: string
    }>
    pop: number // Probabilité de précipitations
  }>
}

/**
 * Récupère la météo actuelle pour une position
 */
export async function getCurrentWeather(
  lat: number,
  lon: number
): Promise<WeatherData | null> {
  try {
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        lat,
        lon,
        appid: OPENWEATHER_API_KEY,
        units: 'metric',
        lang: 'fr',
      },
    })
    return response.data
  } catch (error) {
    console.error('Erreur OpenWeather API:', error)
    return null
  }
}

/**
 * Récupère les prévisions météo pour les 7 prochains jours
 */
export async function getWeatherForecast(
  lat: number,
  lon: number
): Promise<WeatherData | null> {
  try {
    const response = await axios.get(`${BASE_URL}/onecall`, {
      params: {
        lat,
        lon,
        appid: OPENWEATHER_API_KEY,
        exclude: 'minutely,hourly',
        units: 'metric',
        lang: 'fr',
      },
    })
    return response.data
  } catch (error) {
    console.error('Erreur OpenWeather Forecast:', error)
    return null
  }
}

/**
 * Récupère la météo pour plusieurs destinations le long d'un itinéraire
 */
export async function getRouteWeather(
  coordinates: Array<{ lat: number; lon: number }>,
  days: number = 7
): Promise<WeatherData[]> {
  try {
    const weatherPromises = coordinates.map(coord =>
      getWeatherForecast(coord.lat, coord.lon)
    )
    const results = await Promise.all(weatherPromises)
    return results.filter(w => w !== null) as WeatherData[]
  } catch (error) {
    console.error('Erreur Route Weather:', error)
    return []
  }
}

