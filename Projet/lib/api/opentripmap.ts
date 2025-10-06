import axios from 'axios'

const OPENTRIPMAP_API_KEY = process.env.OPENTRIPMAP_API_KEY || ''
const BASE_URL = 'https://api.opentripmap.com/0.1/en/places'

export interface Place {
  name: string
  xid: string
  kinds: string
  rate?: number
  point: {
    lon: number
    lat: number
  }
  dist?: number
}

export interface PlaceDetails {
  xid: string
  name: string
  address: {
    city?: string
    state?: string
    country?: string
    road?: string
  }
  rate: number
  osm: string
  bbox: {
    lat_max: number
    lat_min: number
    lon_max: number
    lon_min: number
  }
  point: {
    lon: number
    lat: number
  }
  kinds: string
  sources: {
    geometry: string
    attributes: string[]
  }
  otm: string
  preview?: {
    source: string
    height: number
    width: number
  }
  wikipedia?: string
  image?: string
  wikipedia_extracts?: {
    title: string
    text: string
    html: string
  }
}

/**
 * Récupère les lieux touristiques autour d'une position
 */
export async function getPlacesAround(
  lat: number,
  lon: number,
  radius: number = 10000, // en mètres
  kinds: string = 'interesting_places',
  minRate: number = 0 // 0-7, filtrer par importance
): Promise<Place[]> {
  try {
    if (!OPENTRIPMAP_API_KEY) {
      console.error('❌ OPENTRIPMAP_API_KEY manquante')
      return []
    }

    const params: any = {
      apikey: OPENTRIPMAP_API_KEY,
      lat,
      lon,
      radius,
      kinds,
      limit: 100,
    }
    
    // Ajouter le filtre rate si spécifié
    if (minRate > 0) {
      params.rate = minRate.toString()
    }
    
    const response = await axios.get(`${BASE_URL}/radius`, { params })
    
    // L'API retourne une FeatureCollection GeoJSON
    const geoJson = response.data
    
    if (!geoJson || !geoJson.features || !Array.isArray(geoJson.features)) {
      return []
    }
    
    // Transformer les features GeoJSON en format Place
    const places: Place[] = geoJson.features.map((feature: any) => ({
      name: feature.properties?.name || '',
      xid: feature.properties?.xid || '',
      kinds: feature.properties?.kinds || '',
      rate: feature.properties?.rate || 0,
      point: {
        lon: feature.geometry?.coordinates?.[0] || 0,
        lat: feature.geometry?.coordinates?.[1] || 0,
      },
      dist: feature.properties?.dist,
    }))
    
    return places
  } catch (error: any) {
    console.error('Erreur OpenTripMap API:', error?.response?.data || error?.message)
    return []
  }
}

/**
 * Récupère les détails d'un lieu spécifique
 */
export async function getPlaceDetails(xid: string): Promise<PlaceDetails | null> {
  try {
    const response = await axios.get(`${BASE_URL}/xid/${xid}`, {
      params: {
        apikey: OPENTRIPMAP_API_KEY,
      },
    })
    return response.data
  } catch (error) {
    console.error('Erreur OpenTripMap API:', error)
    return null
  }
}

