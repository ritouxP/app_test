'use client'

import { useEffect } from 'react'
import { MapContainer, TileLayer, Polyline, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix pour les icônes Leaflet dans Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

// Icône personnalisée pour le point de départ (vert)
const startIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
})

// Icône personnalisée pour le point d'arrivée (rouge)
const endIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
})

// Icône personnalisée pour les points d'intérêt (orange - plus visible)
const poiIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-orange.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
})

// Fonction pour créer un marqueur numéroté personnalisé
function createNumberedIcon(number: number): L.DivIcon {
  return L.divIcon({
    className: 'custom-div-icon',
    html: `
      <div style="
        background-color: #f97316;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        color: white;
        font-size: 14px;
        border: 3px solid white;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
      ">
        ${number}
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -16],
  })
}

interface MapViewProps {
  coordinates: number[][] // [longitude, latitude]
  places: Array<{
    name: string
    lat: number
    lon: number
    kinds: string
  }>
  startLocation?: string
  destination?: string
}

// Composant pour ajuster les bounds de la carte
function MapBounds({ coordinates }: { coordinates: number[][] }) {
  const map = useMap()
  
  useEffect(() => {
    if (coordinates.length > 0) {
      // Convertir [lon, lat] en [lat, lon] pour Leaflet
      const bounds = L.latLngBounds(
        coordinates.map(coord => [coord[1], coord[0]] as [number, number])
      )
      map.fitBounds(bounds, { padding: [50, 50] })
    }
  }, [coordinates, map])
  
  return null
}

export default function MapView({ coordinates, places, startLocation = 'Départ', destination = 'Arrivée' }: MapViewProps) {
  // Convertir les coordonnées [lon, lat] en [lat, lon] pour Leaflet
  const leafletCoordinates: [number, number][] = coordinates.map(coord => [coord[1], coord[0]])
  
  // Point de départ et d'arrivée
  const startPoint = leafletCoordinates[0]
  const endPoint = leafletCoordinates[leafletCoordinates.length - 1]
  
  // Centre de la carte (milieu de l'itinéraire)
  const center: [number, number] = startPoint || [46.603354, 1.888334] // Centre de la France par défaut

  return (
    <MapContainer
      center={center}
      zoom={6}
      style={{ height: '400px', width: '100%', borderRadius: '16px' }}
      className="z-0"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      
      {/* Ajuster les bounds */}
      <MapBounds coordinates={coordinates} />
      
      {/* Tracé de l'itinéraire */}
      {leafletCoordinates.length > 0 && (
        <Polyline
          positions={leafletCoordinates}
          color="#0284c7"
          weight={4}
          opacity={0.7}
        />
      )}
      
      {/* Marqueur de départ */}
      {startPoint && (
        <Marker position={startPoint} icon={startIcon}>
          <Popup>
            <div className="text-center">
              <strong className="text-green-600">🚀 Départ</strong>
              <p className="text-sm mt-1">{startLocation}</p>
            </div>
          </Popup>
        </Marker>
      )}
      
      {/* Marqueur d'arrivée */}
      {endPoint && (
        <Marker position={endPoint} icon={endIcon}>
          <Popup>
            <div className="text-center">
              <strong className="text-red-600">🏁 Arrivée</strong>
              <p className="text-sm mt-1">{destination}</p>
            </div>
          </Popup>
        </Marker>
      )}
      
      {/* Points d'intérêt avec numéros */}
      {places.map((place, index) => (
        <Marker
          key={index}
          position={[place.lat, place.lon]}
          icon={createNumberedIcon(index + 1)}
        >
          <Popup>
            <div className="text-center min-w-[200px]">
              <div className="bg-orange-500 text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-2 font-bold">
                {index + 1}
              </div>
              <strong className="text-orange-600 text-base">📍 {place.name || 'Point d\'intérêt'}</strong>
              <p className="text-xs text-gray-600 mt-2">
                {place.kinds.split(',').slice(0, 3).join(', ')}
              </p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}

