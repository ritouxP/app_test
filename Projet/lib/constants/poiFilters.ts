/**
 * Presets de catégories pour les points d'intérêt
 * 
 * IMPORTANT: Catégories de premier niveau disponibles:
 * interesting_places, architecture, cultural, natural, religion, historic, sport, amusements, tourist_facilities
 * On peut les combiner avec des virgules (ex: 'historic,religion')
 * On peut aussi utiliser des sous-catégories (ex: 'tourist_facilities-food')
 */

export interface POIPreset {
  categories: string
  minRate: number
  label: string
  description: string
}

export const POI_PRESETS: Record<string, POIPreset> = {
  mix: {
    categories: 'interesting_places,architecture,historic,cultural,natural',
    minRate: 2,
    label: '🎯 Mix équilibré',
    description: 'Tous types de lieux intéressants'
  },
  culture: {
    categories: 'cultural,architecture',
    minRate: 3,
    label: '🎭 Culture & Arts',
    description: 'Musées, théâtres, monuments culturels'
  },
  nature: {
    categories: 'natural',
    minRate: 2,
    label: '🌲 Nature & Paysages',
    description: 'Parcs, plages, réserves naturelles'
  },
  histoire: {
    categories: 'historic,religion',
    minRate: 3,
    label: '🏰 Histoire & Patrimoine',
    description: 'Sites historiques, châteaux, édifices religieux'
  },
  architecture: {
    categories: 'architecture,religion',
    minRate: 3,
    label: '🏛️ Architecture',
    description: 'Bâtiments remarquables, cathédrales'
  },
  restauration: {
    categories: 'tourist_facilities,foods',
    minRate: 1,
    label: '🍽️ Restauration',
    description: 'Restaurants et lieux gastronomiques'
  }
}

export type POIFilterType = keyof typeof POI_PRESETS

/**
 * Liste des mots-clés à filtrer (supermarchés, fast-foods, etc.)
 * Note: Cette liste est utilisée par défaut, sauf pour le filtre "restauration"
 */
export const UNWANTED_POI_KEYWORDS = [
  'supermarket', 'carrefour', 'lidl', 'auchan', 'leclerc', 'intermarché',
  'mcdonalds', 'burger', 'kebab', 'pizza', 'fast_food',
  'fuel', 'station', 'parking', 'atm', 'bank',
  'shop', 'store', 'market'
]

/**
 * Mots-clés pour identifier les restaurants (utilisé pour le filtre restauration)
 */
export const RESTAURANT_KEYWORDS = [
  'restaurant', 'café', 'cafe', 'brasserie', 'bistro', 'gastronomique',
  'cuisine', 'food', 'dining', 'eatery', 'bar', 'tavern', 'inn',
  'auberge', 'trattoria', 'osteria', 'pizzeria', 'boulangerie', 'bakery',
  'crêperie', 'tea_room', 'salon de thé', 'winery', 'vineyard', 'cave',
  'pâtisserie', 'pastry', 'delicatessen', 'deli', 'grill', 'steakhouse',
  'gastropub', 'wine_bar', 'tapas', 'cantine', 'canteen'
]

