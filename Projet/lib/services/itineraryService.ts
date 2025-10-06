import { getDirections } from '@/lib/api/openrouteservice'
import { getPlacesAround } from '@/lib/api/opentripmap'
import { getWeatherForecast, type WeatherData } from '@/lib/api/openweather'
import { geocodeAddress, calculateBudget } from '@/lib/utils'
import { POI_PRESETS, UNWANTED_POI_KEYWORDS, RESTAURANT_KEYWORDS } from '@/lib/constants'

// Types
export interface ItineraryRequest {
  destination: string
  duration: number
  budget: 'économique' | 'moyen' | 'confort'
  startLocation?: string
  poiFilter?: 'mix' | 'culture' | 'nature' | 'histoire' | 'architecture' | 'restauration'
}

export interface RouteData {
  distance: number // en km
  duration: number // en heures
  coordinates: number[][]
  steps: any[]
}

export interface Place {
  name: string
  lat: number
  lon: number
  kinds: string
  distance?: number
}

export interface Budget {
  transport: number
  accommodation: number
  food: number
  activities: number
  total: number
}

export interface ItineraryResponse {
  route: RouteData
  places: Place[]
  weather: any
  budget: Budget
  estimatedCost: string
}

interface Coordinates {
  lat: number
  lon: number
}

/**
 * Service pour générer des itinéraires de voyage
 */
export class ItineraryService {
  /**
   * Valide et géocode les coordonnées de départ et d'arrivée
   */
  async validateAndGeocodeLocations(
    startLocation: string,
    destination: string
  ): Promise<{ startCoords: Coordinates; destCoords: Coordinates }> {
    const startCoords = await geocodeAddress(startLocation)
    const destCoords = await geocodeAddress(destination)

    if (!startCoords || !destCoords) {
      throw new Error('Impossible de localiser la destination. Essayez avec le format "Ville, Pays" (ex: Nice, France)')
    }

    // Vérifier que départ et destination ne sont pas identiques
    const distance = this.calculateDistance(startCoords, destCoords)
    
    if (distance < 0.1) { // Environ 11 km
      throw new Error('Le point de départ et la destination sont trop proches. Essayez une destination plus éloignée (ex: Nice, Lyon, Marseille).')
    }

    return { startCoords, destCoords }
  }

  /**
   * Calcule la distance euclidienne entre deux coordonnées
   */
  private calculateDistance(coord1: Coordinates, coord2: Coordinates): number {
    return Math.sqrt(
      Math.pow(coord2.lat - coord1.lat, 2) + 
      Math.pow(coord2.lon - coord1.lon, 2)
    )
  }

  /**
   * Calcule l'itinéraire entre deux points
   */
  async calculateRoute(startCoords: Coordinates, destCoords: Coordinates) {
    const route = await getDirections([startCoords, destCoords])

    if (!route) {
      throw new Error('Impossible de calculer l\'itinéraire. Vérifiez votre clé API OpenRouteService.')
    }

    // Vérifier la structure de la route
    if (!route.geometry || !route.geometry.coordinates || !Array.isArray(route.geometry.coordinates)) {
      throw new Error('Structure de données invalide reçue de l\'API OpenRouteService')
    }

    return route
  }

  /**
   * Détermine les points de recherche le long du parcours
   */
  private calculateSearchPoints(
    routeCoords: number[][],
    routeDistanceKm: number,
    destCoords: Coordinates
  ): Coordinates[] {
    // Limiter à 5 requêtes max pour éviter le rate limiting
    const numSearchPoints = Math.min(4, Math.max(2, Math.floor(routeDistanceKm / 150)))
    
    // Créer des points intermédiaires uniformément espacés
    const searchPoints: Coordinates[] = [destCoords]
    
    const step = Math.floor(routeCoords.length / (numSearchPoints + 1))
    for (let i = 1; i <= numSearchPoints; i++) {
      const index = step * i
      if (routeCoords[index]) {
        searchPoints.push({
          lon: routeCoords[index][0],
          lat: routeCoords[index][1],
        })
      }
    }

    return searchPoints
  }

  /**
   * Calcule le rayon de recherche adaptatif
   */
  private calculateSearchRadius(routeDistanceKm: number): number {
    return Math.min(50000, Math.max(25000, routeDistanceKm * 50))
  }

  /**
   * Récupère les catégories et le rate minimum selon le filtre
   */
  private getPoiPreset(poiFilter: string) {
    const preset = POI_PRESETS[poiFilter as keyof typeof POI_PRESETS] || POI_PRESETS.mix
    return {
      categories: preset.categories,
      minRate: preset.minRate
    }
  }

  /**
   * Filtre les lieux selon le type de filtre sélectionné
   */
  private filterPlaces(places: any[], poiFilter: string): any[] {
    return places.filter(place => {
      if (!place || !place.xid || !place.name || place.name.trim() === '') {
        return false
      }
      
      const nameLower = place.name.toLowerCase()
      const kindsLower = place.kinds.toLowerCase()
      
      // Filtre spécial pour la restauration
      if (poiFilter === 'restauration') {
        // Garder seulement les lieux avec des mots-clés de restaurants
        const isRestaurant = RESTAURANT_KEYWORDS.some(keyword => 
          nameLower.includes(keyword) || kindsLower.includes(keyword)
        )
        
        // Exclure quand même les fast-foods
        const isFastFood = ['mcdonalds', 'burger king', 'kfc', 'fast_food', 'kebab'].some(keyword =>
          nameLower.includes(keyword) || kindsLower.includes(keyword)
        )
        
        return isRestaurant && !isFastFood
      }
      
      // Pour les autres filtres, exclure les lieux indésirables classiques
      if (UNWANTED_POI_KEYWORDS.some(keyword => 
        nameLower.includes(keyword) || kindsLower.includes(keyword)
      )) {
        return false
      }
      
      return true
    })
  }

  /**
   * Trie les lieux par pertinence (rate) puis par distance
   */
  private sortPlacesByRelevance(places: any[]): any[] {
    return places.sort((a, b) => {
      const rateA = a.rate || 0
      const rateB = b.rate || 0
      
      // Si les rates sont différents, priorité au rate le plus élevé
      if (rateB !== rateA) {
        return rateB - rateA
      }
      
      // Si rates égaux, trier par distance (plus proche d'abord)
      const distA = a.dist || Infinity
      const distB = b.dist || Infinity
      return distA - distB
    })
  }

  /**
   * Recherche des points d'intérêt le long du parcours
   */
  async findPointsOfInterest(
    route: any,
    destCoords: Coordinates,
    poiFilter: string
  ): Promise<Place[]> {
    const routeCoords = route.geometry.coordinates
    const routeDistanceKm = route.summary.distance / 1000
    
    // Déterminer les points de recherche
    const searchPoints = this.calculateSearchPoints(routeCoords, routeDistanceKm, destCoords)
    
    // Rayon de recherche adaptatif (en mètres)
    const searchRadius = this.calculateSearchRadius(routeDistanceKm)
    
    // Récupérer le preset de catégories selon le filtre choisi
    const { categories, minRate } = this.getPoiPreset(poiFilter)

    // Chercher avec délai entre les requêtes pour éviter le rate limiting
    const allPlaces = []
    for (let i = 0; i < searchPoints.length; i++) {
      const coord = searchPoints[i]
      const places = await getPlacesAround(coord.lat, coord.lon, searchRadius, categories, minRate)
      
      if (Array.isArray(places) && places.length > 0) {
        // Log des distances pour debug
        const distances = places.map(p => p.dist).filter(d => d !== undefined)
        if (distances.length > 0) {
          const minDist = Math.min(...distances)
          const maxDist = Math.max(...distances)
          console.log(`📏 POI distances: ${Math.round(minDist)}m à ${Math.round(maxDist)}m (${places.length} lieux)`)
        }
        allPlaces.push(...places)
      }
      
      // Délai entre les requêtes
      if (i < searchPoints.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 300))
      }
    }
    
    // Filtrer les lieux selon le filtre sélectionné
    const filteredPlaces = this.filterPlaces(allPlaces, poiFilter)
    
    // Éliminer les doublons
    const uniquePlacesMap = new Map(filteredPlaces.map(place => [place.xid, place]))
    const allUniquePlaces = Array.from(uniquePlacesMap.values())
    console.log('nombre de lieux uniques trouvés pour le filtre:', poiFilter, allUniquePlaces.length)
    
    // Trier par pertinence (rate) puis par distance
    const sortedPlaces = this.sortPlacesByRelevance(allUniquePlaces)
    
    // Garder les 15 lieux les plus pertinents
    const topPlaces = sortedPlaces.slice(0, 15)
    
    console.log(`📊 Top 3 POI: ${topPlaces.slice(0, 3).map(p => `${p.name} (rate: ${p.rate})`).join(', ')}`)
    console.log(`✅ ${topPlaces.length} lieux trouvés`)

    // Mapper vers le format de sortie
    return topPlaces.map(place => ({
      name: place.name,
      lat: place.point.lat,
      lon: place.point.lon,
      kinds: place.kinds,
      distance: place.dist,
    }))
  }

  /**
   * Génère un itinéraire complet
   */
  async generateItinerary(request: ItineraryRequest): Promise<ItineraryResponse> {
    const { 
      destination, 
      duration, 
      budget, 
      startLocation = 'Paris, France', 
      poiFilter = 'mix' 
    } = request

    // 1. Géocoder la destination et le point de départ
    const { startCoords, destCoords } = await this.validateAndGeocodeLocations(
      startLocation,
      destination
    )

    // 2. Calculer l'itinéraire
    const route = await this.calculateRoute(startCoords, destCoords)

    // 3. Trouver des points d'intérêt le long du parcours
    const places = await this.findPointsOfInterest(route, destCoords, poiFilter)

    // 4. Récupérer la météo pour la destination
    // TEMPORAIREMENT DÉSACTIVÉ - Token OpenWeather pas encore actif
    // const weather = await getWeatherForecast(destCoords.lat, destCoords.lon)

    // 5. Calculer le budget estimé
    const budgetEstimation = calculateBudget(duration, budget)

    // 6. Construire la réponse
    return {
      route: {
        distance: Math.round(route.summary.distance / 1000), // Conversion en km
        duration: Math.round(route.summary.duration / 3600), // Conversion en heures
        coordinates: route.geometry.coordinates,
        steps: route.segments[0]?.steps || [],
      },
      places,
      weather: null, // Météo temporairement désactivée
      budget: budgetEstimation,
      estimatedCost: `${budgetEstimation.total}€`,
    }
  }
}

// Export d'une instance singleton
export const itineraryService = new ItineraryService()

