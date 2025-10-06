import axios from 'axios'

/**
 * Géocode une adresse pour obtenir les coordonnées
 */
export async function geocodeAddress(address: string): Promise<{ lat: number; lon: number } | null> {
  try {
    const ORS_API_KEY = process.env.OPENROUTESERVICE_API_KEY || ''
    
    if (!ORS_API_KEY) {
      console.error('❌ OPENROUTESERVICE_API_KEY manquante')
      return null
    }
    
    const response = await axios.get(
      `https://api.openrouteservice.org/geocode/search`,
      {
        params: {
          api_key: ORS_API_KEY,
          text: address,
          size: 1,
        },
      }
    )
    
    if (response.data?.features && Array.isArray(response.data.features) && response.data.features.length > 0) {
      const coords = response.data.features[0].geometry.coordinates
      return { lon: coords[0], lat: coords[1] }
    }
    
    return null
  } catch (error: any) {
    console.error('Erreur de géocodage:', error?.response?.data || error?.message)
    return null
  }
}

/**
 * Calcule le budget estimé en fonction de la durée et du niveau de confort
 */
export function calculateBudget(duration: number, budget: string) {
  const budgetMultiplier = {
    'économique': 1,
    'moyen': 1.5,
    'confort': 2.5,
  }[budget] || 1.5

  const dailyCosts = {
    transport: 30 * budgetMultiplier, // Essence par jour
    accommodation: 50 * budgetMultiplier, // Hébergement par nuit
    food: 40 * budgetMultiplier, // Nourriture par jour
    activities: 30 * budgetMultiplier, // Activités par jour
  }

  const transport = Math.round(dailyCosts.transport * duration)
  const accommodation = Math.round(dailyCosts.accommodation * duration)
  const food = Math.round(dailyCosts.food * duration)
  const activities = Math.round(dailyCosts.activities * duration)
  const total = transport + accommodation + food + activities

  return {
    transport,
    accommodation,
    food,
    activities,
    total,
  }
}

