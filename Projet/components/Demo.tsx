'use client'

import { useState } from 'react'
import { FiMapPin, FiClock, FiDollarSign } from 'react-icons/fi'
import ItineraryResult from './ItineraryResult'

export default function Demo() {
  const [startLocation, setStartLocation] = useState('Paris, France')
  const [destination, setDestination] = useState('')
  const [duration, setDuration] = useState('5')
  const [budget, setBudget] = useState('moyen')
  const [loading, setLoading] = useState(false)
  const [itinerary, setItinerary] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)
  const [searchParams, setSearchParams] = useState<any>(null)

  const suggestions = [
    { name: 'Côte d\'Azur', distance: '300 km', time: '4h', spots: 12 },
    { name: 'Provence', distance: '250 km', time: '3h30', spots: 8 },
    { name: 'Alsace', distance: '180 km', time: '2h45', spots: 10 },
  ]

  const handleGenerateItinerary = async () => {
    if (!destination.trim()) {
      setError('Veuillez entrer une destination')
      return
    }

    setLoading(true)
    setError(null)
    setItinerary(null)

    try {
      const params = {
        destination,
        duration: parseInt(duration),
        budget,
        startLocation,
      }
      
      const response = await fetch('/api/itinerary', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(params),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Erreur lors de la génération')
      }

      const data = await response.json()
      setItinerary(data)
      setSearchParams(params) // Sauvegarder les paramètres de recherche
      
      // Scroll vers les résultats
      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        })
      }, 100)
    } catch (err: any) {
      setError(err.message || 'Une erreur est survenue')
      console.error('Erreur:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleSuggestionClick = (suggestionName: string) => {
    setDestination(suggestionName)
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Essaie maintenant
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Configure ton road trip et découvre la magie de RoadMate
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Form */}
          <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Planifie ton voyage</h3>
            
            <div className="space-y-6">
              {/* Point de départ */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <FiMapPin className="inline mr-2 text-green-500" />
                  Point de départ
                </label>
                <input
                  type="text"
                  value={startLocation}
                  onChange={(e) => setStartLocation(e.target.value)}
                  placeholder="Ex: Paris, France"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary-500 focus:outline-none transition"
                />
              </div>

              {/* Destination */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <FiMapPin className="inline mr-2 text-red-500" />
                  Destination
                </label>
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Ex: Nice, Lyon, Marseille..."
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary-500 focus:outline-none transition"
                />
              </div>

              {/* Duration */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <FiClock className="inline mr-2" />
                  Durée (jours)
                </label>
                <input
                  type="range"
                  min="1"
                  max="30"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full"
                />
                <div className="text-center text-2xl font-bold text-primary-500 mt-2">
                  {duration} jours
                </div>
              </div>

              {/* Budget */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <FiDollarSign className="inline mr-2" />
                  Budget
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {['économique', 'moyen', 'confort'].map((option) => (
                    <button
                      key={option}
                      onClick={() => setBudget(option)}
                      className={`py-3 px-4 rounded-xl font-medium transition ${
                        budget === option
                          ? 'bg-primary-500 text-white shadow-lg'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {option.charAt(0).toUpperCase() + option.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              {/* CTA Button */}
              <button 
                onClick={handleGenerateItinerary}
                disabled={loading}
                className="w-full bg-gradient-to-r from-primary-500 to-adventure-500 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-xl transition transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Génération en cours...
                  </span>
                ) : (
                  'Générer mon itinéraire 🚀'
                )}
              </button>

              {/* Message d'erreur */}
              {error && (
                <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
                  ⚠️ {error}
                </div>
              )}
            </div>
          </div>

          {/* Right: Map Preview & Suggestions */}
          <div>
            {/* Mock Map */}
            <div className="bg-gradient-to-br from-primary-100 to-adventure-100 rounded-3xl shadow-xl h-64 flex items-center justify-center mb-6 relative overflow-hidden">
              <div className="absolute inset-0 opacity-20">
                <svg className="w-full h-full" viewBox="0 0 400 300">
                  <path
                    d="M50,150 Q100,100 150,130 T250,120 T350,150"
                    stroke="#0284c7"
                    strokeWidth="4"
                    fill="none"
                    strokeDasharray="10,5"
                  />
                  <circle cx="50" cy="150" r="8" fill="#22c55e" />
                  <circle cx="150" cy="130" r="6" fill="#0284c7" />
                  <circle cx="250" cy="120" r="6" fill="#0284c7" />
                  <circle cx="350" cy="150" r="8" fill="#ef4444" />
                </svg>
              </div>
              <div className="relative z-10 text-center text-gray-600">
                <svg className="w-24 h-24 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                <p className="font-semibold">Carte interactive</p>
              </div>
            </div>

            {/* Suggestions */}
            <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100">
              <h4 className="text-lg font-bold text-gray-900 mb-4">Destinations populaires</h4>
              <div className="space-y-3">
                {suggestions.map((suggestion, index) => (
                  <div
                    key={index}
                    onClick={() => handleSuggestionClick(suggestion.name)}
                    className="p-4 bg-gray-50 rounded-xl hover:bg-primary-50 transition cursor-pointer border border-transparent hover:border-primary-200"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <h5 className="font-semibold text-gray-900">{suggestion.name}</h5>
                        <p className="text-sm text-gray-600">
                          {suggestion.distance} • {suggestion.time}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-primary-500 font-semibold">{suggestion.spots}</span>
                        <p className="text-xs text-gray-600">lieux</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Résultats de l'itinéraire */}
        {itinerary && (
          <div id="results" className="mt-12">
            <ItineraryResult data={itinerary} searchParams={searchParams} />
          </div>
        )}
      </div>
    </section>
  )
}

