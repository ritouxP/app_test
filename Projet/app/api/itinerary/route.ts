import { NextRequest, NextResponse } from 'next/server'
import { itineraryService, type ItineraryRequest } from '@/lib/services/itineraryService'

/**
 * Route POST pour générer un itinéraire
 */
export async function POST(request: NextRequest) {
  try {
    const body: ItineraryRequest = await request.json()
    const { destination, duration, budget } = body

    // Validation des paramètres requis
    if (!destination || !duration || !budget) {
      return NextResponse.json(
        { error: 'Destination, durée et budget sont requis' },
        { status: 400 }
      )
    }

    // Génération de l'itinéraire via le service
    const response = await itineraryService.generateItinerary(body)

    return NextResponse.json(response)
  } catch (error: any) {
    console.error('Erreur génération itinéraire:', error?.response?.data || error?.message)
    
    // Déterminer le type d'erreur et le code de statut approprié
    let errorMessage = 'Erreur lors de la génération de l\'itinéraire'
    let statusCode = 500
    
    // Erreurs de validation métier (géolocalisation, distance, etc.)
    if (error?.message && (
      error.message.includes('Impossible de localiser') ||
      error.message.includes('trop proches') ||
      error.message.includes('destination')
    )) {
      errorMessage = error.message
      statusCode = 400
    }
    // Erreurs API externes
    else if (error?.response?.status === 401 || error?.response?.status === 403) {
      errorMessage = 'Clé API invalide. Vérifiez vos clés API dans le fichier .env.local'
      statusCode = 500
    } else if (error?.response?.status === 429) {
      errorMessage = 'Limite de requêtes API atteinte. Réessayez dans quelques minutes.'
      statusCode = 429
    }
    // Autres erreurs avec message
    else if (error?.message) {
      errorMessage = error.message
      statusCode = 500
    }
    
    return NextResponse.json(
      { error: errorMessage },
      { status: statusCode }
    )
  }
}

