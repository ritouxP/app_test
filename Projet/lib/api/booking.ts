import axios from 'axios'

// Note: L'API Booking.com nécessite un compte affilié
// Documentation: https://developers.booking.com/

const BOOKING_API_KEY = process.env.BOOKING_API_KEY || ''
const BOOKING_AFFILIATE_ID = process.env.BOOKING_AFFILIATE_ID || ''

export interface Accommodation {
  hotel_id: number
  hotel_name: string
  city: string
  address: string
  zip: string
  cc1: string
  latitude: number
  longitude: number
  url: string
  photo_url: string
  desc: string
  currencycode: string
  minrate: number
  maxrate: number
  review_score: number
  review_nr: number
}

/**
 * Recherche d'hébergements autour d'une position
 * Note: Cette fonction nécessite une clé API Booking.com valide
 */
export async function searchAccommodations(
  lat: number,
  lon: number,
  checkIn: string, // format: YYYY-MM-DD
  checkOut: string, // format: YYYY-MM-DD
  radius: number = 10 // en km
): Promise<Accommodation[]> {
  try {
    // Cette implémentation est un exemple et nécessite une vraie clé API
    const response = await axios.get('https://api.booking.com/v1/hotels/search', {
      params: {
        latitude: lat,
        longitude: lon,
        radius,
        checkin: checkIn,
        checkout: checkOut,
        room_qty: 1,
        guest_qty: 2,
      },
      headers: {
        'Authorization': `Bearer ${BOOKING_API_KEY}`,
        'X-Booking-Affiliate-Id': BOOKING_AFFILIATE_ID,
      },
    })
    return response.data.result || []
  } catch (error) {
    console.error('Erreur Booking API:', error)
    return []
  }
}

/**
 * Génère un lien d'affiliation Booking.com
 */
export function generateAffiliateLink(
  city: string,
  checkIn: string,
  checkOut: string
): string {
  const baseUrl = 'https://www.booking.com/searchresults.html'
  const params = new URLSearchParams({
    ss: city,
    checkin: checkIn,
    checkout: checkOut,
    group_adults: '2',
    group_children: '0',
    no_rooms: '1',
    aid: BOOKING_AFFILIATE_ID,
  })
  return `${baseUrl}?${params.toString()}`
}

/**
 * Alternative: Utilisation de l'API Airbnb (via RapidAPI ou similar)
 * Note: Airbnb n'a pas d'API publique officielle pour les affiliés
 */
export function generateAirbnbSearchLink(
  city: string,
  checkIn: string,
  checkOut: string
): string {
  const baseUrl = 'https://www.airbnb.com/s'
  const params = new URLSearchParams({
    checkin: checkIn,
    checkout: checkOut,
    adults: '2',
    children: '0',
  })
  return `${baseUrl}/${encodeURIComponent(city)}?${params.toString()}`
}

