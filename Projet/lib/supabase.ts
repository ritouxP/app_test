import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types (à générer avec Supabase CLI)
export interface Itinerary {
  id: string
  user_id: string
  destination: string
  duration: number
  budget: string
  created_at: string
  updated_at: string
  route_data: any
  weather_data: any
  places: any[]
}

export interface User {
  id: string
  email: string
  subscription_type: 'free' | 'premium'
  itineraries_count: number
  created_at: string
}

