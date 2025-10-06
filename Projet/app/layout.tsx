import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import 'leaflet/dist/leaflet.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'RoadMate - Ton copilote intelligent pour tous tes road trips',
  description: 'Planifie ton road trip en quelques clics. RoadMate génère automatiquement des itinéraires selon ta durée, ton budget et tes centres d\'intérêt.',
  keywords: ['road trip', 'voyage', 'itinéraire', 'planification', 'aventure'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>{children}</body>
    </html>
  )
}

