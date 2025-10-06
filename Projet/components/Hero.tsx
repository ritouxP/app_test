'use client'

import { FiMapPin } from 'react-icons/fi'

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-adventure-100 text-adventure-700 px-4 py-2 rounded-full mb-6 animate-bounce">
            <FiMapPin />
            <span className="text-sm font-medium">Ton copilote intelligent pour tous tes road trips</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Planifie ton road trip
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-adventure-500">
              en quelques clics 🌍
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto">
            RoadMate génère automatiquement des itinéraires personnalisés selon ta durée, 
            ton budget et tes centres d'intérêt. Fini le stress de la planification !
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-primary-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-primary-600 transition shadow-xl hover:shadow-2xl hover:scale-105 transform">
              Créer mon itinéraire gratuitement
            </button>
            <button className="bg-white text-primary-500 px-8 py-4 rounded-full text-lg font-semibold border-2 border-primary-500 hover:bg-primary-50 transition">
              Voir la démo
            </button>
          </div>

          {/* Social Proof */}
          <div className="mt-16 flex flex-wrap justify-center items-center gap-8 text-gray-600">
            <div className="flex items-center space-x-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-adventure-400 border-2 border-white"
                  />
                ))}
              </div>
              <span className="font-medium">+2,500 voyageurs</span>
            </div>
            <div className="text-yellow-500 flex items-center space-x-1">
              <span className="text-2xl">⭐⭐⭐⭐⭐</span>
              <span className="text-gray-600 font-medium">4.9/5</span>
            </div>
          </div>
        </div>

        {/* Hero Image/Illustration */}
        <div className="mt-20 relative">
          <div className="bg-gradient-to-r from-primary-500 to-adventure-500 rounded-3xl shadow-2xl overflow-hidden h-96 flex items-center justify-center">
            <div className="text-white text-center">
              <svg
                className="w-48 h-48 mx-auto mb-4 opacity-90"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                />
              </svg>
              <p className="text-2xl font-semibold">Carte interactive du road trip</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

