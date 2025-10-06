'use client'

import { useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import { GiRoad } from 'react-icons/gi'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <GiRoad className="text-primary-500 text-3xl" />
            <span className="text-2xl font-bold text-gray-900">RoadMate</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#fonctionnalites" className="text-gray-700 hover:text-primary-500 transition">
              Fonctionnalités
            </a>
            <a href="#prix" className="text-gray-700 hover:text-primary-500 transition">
              Tarifs
            </a>
            <a href="#temoignages" className="text-gray-700 hover:text-primary-500 transition">
              Témoignages
            </a>
            <button className="bg-primary-500 text-white px-6 py-2 rounded-full hover:bg-primary-600 transition shadow-md hover:shadow-lg">
              Commencer
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-primary-500 transition"
            >
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-4">
            <a
              href="#fonctionnalites"
              className="block text-gray-700 hover:text-primary-500 transition"
              onClick={() => setIsOpen(false)}
            >
              Fonctionnalités
            </a>
            <a
              href="#prix"
              className="block text-gray-700 hover:text-primary-500 transition"
              onClick={() => setIsOpen(false)}
            >
              Tarifs
            </a>
            <a
              href="#temoignages"
              className="block text-gray-700 hover:text-primary-500 transition"
              onClick={() => setIsOpen(false)}
            >
              Témoignages
            </a>
            <button className="w-full bg-primary-500 text-white px-6 py-2 rounded-full hover:bg-primary-600 transition">
              Commencer
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}

