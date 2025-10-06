import axios from 'axios'

const ORS_API_KEY = process.env.OPENROUTESERVICE_API_KEY || ''
const BASE_URL = 'https://api.openrouteservice.org/v2'

export interface Coordinates {
  lat: number
  lon: number
}

export interface Route {
  summary: {
    distance: number // en mètres
    duration: number // en secondes
  }
  geometry: {
    coordinates: number[][]
    type: string
  }
  segments: Array<{
    distance: number
    duration: number
    steps: Array<{
      distance: number
      duration: number
      instruction: string
      name: string
      type: number
    }>
  }>
}

/**
 * Calcule un itinéraire entre plusieurs points
 */
export async function getDirections(
  coordinates: Coordinates[],
  profile: 'driving-car' | 'cycling-regular' | 'foot-walking' = 'driving-car'
): Promise<Route | null> {
  try {
    if (!ORS_API_KEY) {
      console.error('❌ OPENROUTESERVICE_API_KEY manquante')
      return null
    }

    console.log('🚗 Appel OpenRouteService API...')
    console.log('Coordonnées:', coordinates)
    
    const response = await axios.post(
      `${BASE_URL}/directions/${profile}/geojson`,  // ← Ajout de /geojson
      {
        coordinates: coordinates.map(c => [c.lon, c.lat]),
        instructions: true,
      },
      {
        headers: {
          'Authorization': ORS_API_KEY,
          'Content-Type': 'application/json',
          'Accept': 'application/json, application/geo+json',
        },
      }
    )
    
    console.log('✅ Réponse OpenRouteService reçue')
    
    // Avec GeoJSON, la structure est différente
    if (!response.data || !response.data.features || response.data.features.length === 0) {
      console.error('❌ Aucune route retournée dans la réponse')
      return null
    }
    
    // Extraire la route du format GeoJSON
    const feature = response.data.features[0]
    const route = {
      summary: feature.properties.summary,
      segments: feature.properties.segments,
      geometry: feature.geometry,  // GeoJSON format
    }
    console.log('✅ Route extraite:', {
      hasGeometry: !!route.geometry,
      hasCoordinates: !!(route.geometry?.coordinates),
      coordinatesLength: route.geometry?.coordinates?.length,
      hasSummary: !!route.summary
    })
    
    return route
  } catch (error: any) {
    console.error('❌ Erreur OpenRouteService API:')
    console.error('Status:', error?.response?.status)
    console.error('Data:', error?.response?.data)
    console.error('Message:', error?.message)
    return null
  }
}

/**
 * Optimise l'ordre des points pour le trajet le plus court
 */
export async function optimizeRoute(
  coordinates: Coordinates[]
): Promise<number[] | null> {
  try {
    const response = await axios.post(
      `${BASE_URL}/optimization`,
      {
        jobs: coordinates.slice(1).map((c, i) => ({
          id: i + 1,
          location: [c.lon, c.lat],
        })),
        vehicles: [{
          id: 1,
          start: [coordinates[0].lon, coordinates[0].lat],
          end: [coordinates[0].lon, coordinates[0].lat],
        }],
      },
      {
        headers: {
          'Authorization': ORS_API_KEY,
          'Content-Type': 'application/json',
        },
      }
    )
    return response.data.routes[0].steps.map((s: any) => s.job)
  } catch (error) {
    console.error('Erreur OpenRouteService Optimization:', error)
    return null
  }
}

