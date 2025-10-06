'use client'

import { FiMapPin, FiClock, FiDollarSign, FiCloud, FiNavigation, FiRefreshCw } from 'react-icons/fi'
import dynamic from 'next/dynamic'
import { useState } from 'react'

// Import dynamique de la carte (désactive le SSR pour Leaflet)
const MapView = dynamic(() => import('./MapView'), {
  ssr: false,
  loading: () => (
    <div className="h-96 bg-gradient-to-br from-primary-100 to-adventure-100 rounded-2xl flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-2"></div>
        <p className="text-gray-600">Chargement de la carte...</p>
      </div>
    </div>
  ),
})

interface ItineraryResultProps {
  data: {
    route: {
      distance: number
      duration: number
      coordinates: number[][]
    }
    places: Array<{
      name: string
      lat: number
      lon: number
      kinds: string
    }>
    weather: {
      current?: {
        temp: number
        weather: Array<{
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
          description: string
          icon: string
        }>
      }>
    }
    budget: {
      transport: number
      accommodation: number
      food: number
      activities: number
      total: number
    }
  }
  searchParams?: {
    destination: string
    duration: number
    budget: string
    startLocation?: string
  }
}

const POI_FILTERS = [
  { id: 'mix', label: '🎯 Mix', icon: '🎯', description: 'Équilibré' },
  { id: 'culture', label: '🎭 Culture', icon: '🎭', description: 'Musées & Arts' },
  { id: 'nature', label: '🌲 Nature', icon: '🌲', description: 'Paysages' },
  { id: 'histoire', label: '🏰 Histoire', icon: '🏰', description: 'Patrimoine' },
  { id: 'architecture', label: '🏛️ Architecture', icon: '🏛️', description: 'Monuments' },
  { id: 'restauration', label: '🍽️ Restaurants', icon: '🍽️', description: 'Gastronomie' },
]

export default function ItineraryResult({ data, searchParams }: ItineraryResultProps) {
  const { route, places: initialPlaces, weather, budget } = data
  const [selectedFilter, setSelectedFilter] = useState('mix')
  const [places, setPlaces] = useState(initialPlaces)
  const [isLoadingPlaces, setIsLoadingPlaces] = useState(false)

  const handleFilterChange = async (filterId: string) => {
    if (filterId === selectedFilter || isLoadingPlaces) return
    
    setSelectedFilter(filterId)
    setIsLoadingPlaces(true)

    try {
      // Utiliser les paramètres de recherche originaux
      if (!searchParams) {
        console.error('Paramètres de recherche manquants')
        return
      }
      
      // Appeler l'API avec le nouveau filtre ET les paramètres originaux
      const response = await fetch('/api/itinerary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...searchParams, // Utiliser les paramètres de recherche originaux
          poiFilter: filterId, // Avec le nouveau filtre
        }),
      })

      if (response.ok) {
        const newData = await response.json()
        setPlaces(newData.places)
      }
    } catch (error) {
      console.error('Erreur lors du changement de filtre:', error)
    } finally {
      setIsLoadingPlaces(false)
    }
  }

  return (
    <div className="mt-8 space-y-6 animate-fadeIn">
      {/* Résumé du trajet */}
      <div className="bg-gradient-to-r from-primary-500 to-adventure-500 rounded-3xl shadow-xl p-6 text-white">
        <h3 className="text-2xl font-bold mb-4">🎉 Ton itinéraire est prêt !</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
            <FiNavigation className="text-3xl mb-2" />
            <p className="text-sm opacity-90">Distance</p>
            <p className="text-2xl font-bold">{route.distance} km</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
            <FiClock className="text-3xl mb-2" />
            <p className="text-sm opacity-90">Durée</p>
            <p className="text-2xl font-bold">{route.duration}h</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
            <FiMapPin className="text-3xl mb-2" />
            <p className="text-sm opacity-90">Lieux</p>
            <p className="text-2xl font-bold">{places.length}</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
            <FiDollarSign className="text-3xl mb-2" />
            <p className="text-sm opacity-90">Budget</p>
            <p className="text-2xl font-bold">{budget.total}€</p>
          </div>
        </div>
      </div>

      {/* Filtres POI */}
      <div className="bg-white rounded-2xl shadow-lg p-4 border border-gray-100">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-semibold text-gray-700 flex items-center">
            <FiMapPin className="mr-2" />
            Type de points d'intérêt
          </h4>
          {isLoadingPlaces && (
            <div className="flex items-center text-primary-500 text-sm">
              <FiRefreshCw className="animate-spin mr-2" />
              Chargement...
            </div>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {POI_FILTERS.map((filter) => (
            <button
              key={filter.id}
              onClick={() => handleFilterChange(filter.id)}
              disabled={isLoadingPlaces}
              className={`
                px-4 py-2 rounded-xl font-medium text-sm transition-all
                ${selectedFilter === filter.id
                  ? 'bg-gradient-to-r from-primary-500 to-adventure-500 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }
                ${isLoadingPlaces ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
              `}
            >
              <span className="mr-1">{filter.icon}</span>
              {filter.description}
            </button>
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-2">
          💡 Changez le type de lieux pour découvrir d'autres points d'intérêt le long de votre route
        </p>
      </div>

      {/* Carte du trajet */}
      <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-xl font-bold text-gray-900 flex items-center">
            <FiMapPin className="mr-2" />
            Carte de l'itinéraire interactive
          </h4>
          <span className="text-sm text-gray-600 bg-orange-100 px-3 py-1 rounded-full">
            {places.length} lieux trouvés
          </span>
        </div>
        <div className="rounded-2xl overflow-hidden">
          <MapView
            coordinates={route.coordinates}
            places={places}
            startLocation="Point de départ"
            destination="Destination"
          />
        </div>
        <p className="text-xs text-gray-500 mt-3 text-center">
          🗺️ Carte interactive OpenStreetMap • Clique sur les marqueurs pour plus d'infos
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Points d'intérêt */}
        <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100">
          <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <FiMapPin className="mr-2 text-orange-500" />
            Points d'intérêt ({places.length})
          </h4>
          <p className="text-xs text-gray-500 mb-4">
            📍 Les numéros correspondent aux marqueurs sur la carte
          </p>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {places.map((place, index) => (
              <div
                key={index}
                className="p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-xl hover:shadow-md transition border border-orange-200 hover:border-orange-400 cursor-pointer"
              >
                <div className="flex items-start">
                  <div className="bg-orange-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm mr-3 flex-shrink-0 shadow-md">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <h5 className="font-semibold text-gray-900">{place.name || 'Lieu intéressant'}</h5>
                    <p className="text-sm text-gray-600 mt-1">
                      {place.kinds.split(',').slice(0, 3).join(', ')}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Météo & Budget */}
        <div className="space-y-6">
          {/* Météo */}
          {weather && weather.daily && (
            <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100">
              <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <FiCloud className="mr-2 text-adventure-500" />
                Prévisions météo
              </h4>
              <div className="grid grid-cols-3 gap-3">
                {weather.daily.slice(0, 6).map((day, index) => (
                  <div
                    key={index}
                    className="text-center p-3 bg-gradient-to-b from-sky-50 to-blue-50 rounded-xl border border-sky-100"
                  >
                    <p className="text-xs text-gray-600 font-medium mb-1">
                      J+{index + 1}
                    </p>
                    {day.weather[0] && (
                      <img
                        src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
                        alt={day.weather[0].description}
                        className="w-12 h-12 mx-auto"
                      />
                    )}
                    <p className="text-lg font-bold text-gray-900">
                      {Math.round(day.temp.day)}°C
                    </p>
                    <p className="text-xs text-gray-500">
                      {Math.round(day.temp.min)}° / {Math.round(day.temp.max)}°
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Budget détaillé */}
          <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100">
            <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <FiDollarSign className="mr-2 text-green-500" />
              Budget estimé
            </h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                <span className="text-gray-700">🚗 Transport</span>
                <span className="font-semibold text-gray-900">{budget.transport}€</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                <span className="text-gray-700">🏨 Hébergement</span>
                <span className="font-semibold text-gray-900">{budget.accommodation}€</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                <span className="text-gray-700">🍽️ Restauration</span>
                <span className="font-semibold text-gray-900">{budget.food}€</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                <span className="text-gray-700">🎯 Activités</span>
                <span className="font-semibold text-gray-900">{budget.activities}€</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-gradient-to-r from-primary-500 to-adventure-500 text-white rounded-xl mt-4">
                <span className="font-bold text-lg">Total</span>
                <span className="font-bold text-2xl">{budget.total}€</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-4 justify-center">
        <button className="px-6 py-3 bg-primary-500 text-white rounded-xl font-semibold hover:bg-primary-600 transition shadow-lg hover:shadow-xl">
          💾 Sauvegarder l'itinéraire
        </button>
        <button className="px-6 py-3 bg-white text-gray-700 rounded-xl font-semibold border-2 border-gray-200 hover:border-primary-500 transition">
          📄 Exporter en PDF
        </button>
        <button className="px-6 py-3 bg-white text-gray-700 rounded-xl font-semibold border-2 border-gray-200 hover:border-primary-500 transition">
          🔗 Partager
        </button>
      </div>
    </div>
  )
}

