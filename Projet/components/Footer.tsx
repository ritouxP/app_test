import { FiTwitter, FiFacebook, FiInstagram, FiLinkedin } from 'react-icons/fi'
import { GiRoad } from 'react-icons/gi'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <GiRoad className="text-primary-400 text-3xl" />
              <span className="text-2xl font-bold">RoadMate</span>
            </div>
            <p className="text-gray-400 mb-6">
              Ton copilote intelligent pour tous tes road trips.
              Planifie, explore, voyage.
            </p>
            {/* Social Links */}
            <div className="flex space-x-4">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-500 transition"
              >
                <FiTwitter />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-500 transition"
              >
                <FiFacebook />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-500 transition"
              >
                <FiInstagram />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-500 transition"
              >
                <FiLinkedin />
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-bold text-lg mb-4">Produit</h3>
            <ul className="space-y-3">
              <li>
                <a href="#fonctionnalites" className="text-gray-400 hover:text-primary-400 transition">
                  Fonctionnalités
                </a>
              </li>
              <li>
                <a href="#prix" className="text-gray-400 hover:text-primary-400 transition">
                  Tarifs
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-primary-400 transition">
                  API
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-primary-400 transition">
                  Changelog
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-bold text-lg mb-4">Entreprise</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-400 hover:text-primary-400 transition">
                  À propos
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-primary-400 transition">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-primary-400 transition">
                  Carrières
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-primary-400 transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-gray-400 text-sm">
            © 2025 RoadMate. Tous droits réservés.
          </p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-gray-400 hover:text-primary-400 transition">
              Mentions légales
            </a>
            <a href="#" className="text-gray-400 hover:text-primary-400 transition">
              Politique de confidentialité
            </a>
            <a href="#" className="text-gray-400 hover:text-primary-400 transition">
              CGU
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

