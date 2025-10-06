# 🌍 RoadMate - Ton copilote intelligent pour tous tes road trips

RoadMate est un micro-SaaS moderne qui aide les voyageurs à planifier automatiquement leurs road trips selon la durée, le budget et les centres d'intérêt.

![RoadMate Banner](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4?style=for-the-badge&logo=tailwindcss)
![Supabase](https://img.shields.io/badge/Supabase-green?style=for-the-badge&logo=supabase)

## ✨ Fonctionnalités

- 🗺️ **Génération d'itinéraires intelligents** - Parcours optimisés selon tes préférences
- 💰 **Estimation du budget** - Coûts détaillés : essence, hébergements, activités
- ☁️ **Météo intégrée** - Prévisions pour chaque étape du voyage
- 📍 **Points d'intérêt** - Suggestions de lieux touristiques le long de la route
- 🏨 **Réservations** - Liens vers hébergements (Booking.com, Airbnb)
- 📱 **100% Responsive** - Design moderne et adapté à tous les écrans

## 🚀 Installation

### Prérequis

- Node.js 18+ 
- npm ou yarn
- Un compte Supabase (gratuit)
- Clés API pour les services externes

### 1. Clone le projet

```bash
git clone https://github.com/votre-username/roadmate.git
cd roadmate
```

### 2. Installe les dépendances

```bash
npm install
# ou
yarn install
```

### 3. Configure les variables d'environnement

Copie le fichier `env.example` vers `.env.local` et complète avec tes clés API :

```bash
cp env.example .env.local
```

Ensuite, édite `.env.local` avec tes vraies clés API :

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# OpenTripMap API
OPENTRIPMAP_API_KEY=5ae2e3f221c38a28845f05b6xxxxxxxxxx

# OpenRouteService API
OPENROUTESERVICE_API_KEY=5b3ce3597851110001cf6248xxxxxxxxxx

# OpenWeather API
OPENWEATHER_API_KEY=3a4b8f9c2d1e5f6g7h8i9j0kxxxxxxxxxx
```

### 4. Lance le serveur de développement

```bash
npm run dev
# ou
yarn dev
```

Ouvre [http://localhost:3000](http://localhost:3000) dans ton navigateur 🎉

## 🔑 Obtenir les clés API

### Supabase
1. Va sur [supabase.com](https://supabase.com)
2. Crée un nouveau projet (gratuit)
3. Récupère l'URL et la clé anon dans Settings > API

### OpenTripMap
1. Inscris-toi sur [opentripmap.io](https://opentripmap.io/product)
2. Choisis le plan gratuit (10 000 requêtes/jour)
3. Copie ta clé API

### OpenRouteService
1. Crée un compte sur [openrouteservice.org](https://openrouteservice.org/dev/#/signup)
2. Génère une clé API gratuite
3. Limite : 2 000 requêtes/jour

### OpenWeather
1. Inscris-toi sur [openweathermap.org](https://openweathermap.org/api)
2. Choisis le plan gratuit (1 000 appels/jour)
3. Récupère ta clé API

### Booking.com (Optionnel)
1. Rejoins le [programme d'affiliation](https://developers.booking.com/)
2. Obtiens ton ID affilié
3. Configure l'API

## 📁 Structure du projet

```
roadmate/
├── app/                    # Pages Next.js (App Router)
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Page d'accueil
│   └── globals.css        # Styles globaux
├── components/            # Composants React
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── HowItWorks.tsx
│   ├── Demo.tsx
│   ├── Features.tsx
│   ├── Pricing.tsx
│   ├── Testimonials.tsx
│   └── Footer.tsx
├── lib/                   # Utilitaires et configurations
│   ├── supabase.ts       # Client Supabase
│   └── api/              # Intégrations API
│       ├── opentripmap.ts
│       ├── openrouteservice.ts
│       ├── openweather.ts
│       └── booking.ts
├── public/               # Assets statiques
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## 🎨 Stack technique

- **Framework** : [Next.js 14](https://nextjs.org/) (App Router)
- **Langage** : [TypeScript](https://www.typescriptlang.org/)
- **Styling** : [Tailwind CSS](https://tailwindcss.com/)
- **Base de données** : [Supabase](https://supabase.com/)
- **Icônes** : [React Icons](https://react-icons.github.io/react-icons/)
- **HTTP Client** : [Axios](https://axios-http.com/)

## 🌐 APIs utilisées

| API | Utilisation | Limite gratuite |
|-----|-------------|-----------------|
| OpenTripMap | Lieux touristiques, POI | 10 000 req/jour |
| OpenRouteService | Calcul d'itinéraires | 2 000 req/jour |
| OpenWeather | Météo et prévisions | 1 000 req/jour |
| Booking.com | Hébergements (affiliation) | Variable |

## 🚢 Déploiement

### Vercel (Recommandé)

1. Push ton code sur GitHub
2. Va sur [vercel.com](https://vercel.com)
3. Importe ton projet
4. Ajoute tes variables d'environnement
5. Deploy 🚀

### Autres plateformes

- [Netlify](https://www.netlify.com/)
- [Railway](https://railway.app/)
- [Render](https://render.com/)

## 📝 Configuration Supabase

Crée les tables suivantes dans ton projet Supabase :

```sql
-- Table Users
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  subscription_type TEXT DEFAULT 'free',
  itineraries_count INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Table Itineraries
CREATE TABLE itineraries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  destination TEXT NOT NULL,
  duration INTEGER NOT NULL,
  budget TEXT NOT NULL,
  route_data JSONB,
  weather_data JSONB,
  places JSONB,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Index pour optimiser les requêtes
CREATE INDEX idx_user_itineraries ON itineraries(user_id);
```

## 🎯 Roadmap

- [ ] Authentification utilisateurs (Google, Email)
- [ ] Sauvegarde des itinéraires dans Supabase
- [ ] Export PDF des itinéraires
- [ ] Application mobile (React Native)
- [ ] Partage d'itinéraires
- [ ] Collaboration en temps réel
- [ ] Intégration Google Maps
- [ ] Suggestions IA personnalisées (GPT)

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésite pas à :

1. Fork le projet
2. Crée une branche (`git checkout -b feature/AmazingFeature`)
3. Commit tes changements (`git commit -m 'Add AmazingFeature'`)
4. Push (`git push origin feature/AmazingFeature`)
5. Ouvre une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 💬 Support

- 📧 Email : [support@roadmate.com](mailto:support@roadmate.com)
- 💬 Discord : [Rejoindre la communauté](https://discord.gg/roadmate)
- 🐦 Twitter : [@RoadMateApp](https://twitter.com/roadmateapp)

## ⭐ Remerciements

- Design inspiré par [Notion](https://notion.so), [Linear](https://linear.app)
- Icônes : [React Icons](https://react-icons.github.io/)
- Police : [Inter](https://fonts.google.com/specimen/Inter)

---

Fait avec ❤️ par l'équipe RoadMate

**RoadMate** - Ton copilote intelligent pour tous tes road trips 🚗💨

