# 🚀 Démarrage Rapide - RoadMate

## ⚡ Tester immédiatement (sans configuration)

Vous pouvez tester l'interface même sans clés API configurées, mais la génération d'itinéraires nécessitera les clés API.

## 🔑 Configuration Minimale (5 minutes)

### 1. Installez les dépendances (si pas encore fait)
```bash
npm install
# ou
yarn install
```

### 2. Configurez vos clés API dans `.env.local`

Copiez ce modèle dans votre fichier `.env.local` :

```env
# OpenRouteService (OBLIGATOIRE pour les itinéraires)
OPENROUTESERVICE_API_KEY=votre_clé_ici

# OpenTripMap (OBLIGATOIRE pour les lieux)
OPENTRIPMAP_API_KEY=votre_clé_ici

# OpenWeather (OBLIGATOIRE pour la météo)
OPENWEATHER_API_KEY=votre_clé_ici
```

**📌 Comment obtenir les clés ?** Voir le fichier `SETUP_API.md`

### 3. Lancez le serveur
```bash
npm run dev
# ou
yarn dev
```

### 4. Ouvrez votre navigateur
👉 [http://localhost:3000](http://localhost:3000)

---

## 🗺️ Exemples de destinations qui fonctionnent

### ✅ Depuis Paris :
- **Nice, France** → Road trip sur la Côte d'Azur
- **Lyon, France** → Gastronomie et culture
- **Bordeaux, France** → Vignobles et architecture
- **Strasbourg, France** → Alsace et marchés de Noël
- **Marseille, France** → Calanques et Méditerranée
- **Mont-Saint-Michel, France** → Merveille architecturale
- **Annecy, France** → Lac et montagnes
- **Biarritz, France** → Surf et côte basque

### ✅ Depuis Lyon :
- **Aix-en-Provence, France**
- **Genève, Suisse**
- **Chamonix, France**
- **Annecy, France**

### ✅ Depuis Marseille :
- **Nice, France**
- **Montpellier, France**
- **Avignon, France**

### ✅ International (nécessite plus de temps) :
- **Barcelone, Espagne**
- **Rome, Italie**
- **Amsterdam, Pays-Bas**
- **Bruxelles, Belgique**

---

## 🎯 Comment utiliser l'application

### Étape 1 : Remplir le formulaire
1. **Point de départ** : Ex: "Paris, France"
2. **Destination** : Ex: "Nice, France"
3. **Durée** : Ajustez avec le slider (1-30 jours)
4. **Budget** : Choisissez économique, moyen ou confort

### Étape 2 : Générer
Cliquez sur **"Générer mon itinéraire 🚀"**

### Étape 3 : Explorer les résultats
Vous verrez :
- 📏 Distance et durée du trajet
- 🗺️ Carte de l'itinéraire
- 📍 Points d'intérêt le long du parcours
- ☁️ Prévisions météo
- 💰 Budget détaillé

---

## ⚠️ Erreurs courantes et solutions

### Erreur : "Le point de départ et la destination sont trop proches"
**Problème** : Vous essayez de faire Paris → Paris ou destinations trop proches.

**Solution** : Choisissez une destination à plus de 50 km minimum.

---

### Erreur : "Impossible de localiser la destination"
**Problème** : Le nom de la ville n'est pas reconnu.

**Solutions** :
- ✅ Utilisez le format "Ville, Pays" (ex: "Nice, France")
- ✅ Vérifiez l'orthographe
- ✅ Essayez une ville plus connue

---

### Erreur : "Clé API invalide"
**Problème** : Les clés API ne sont pas configurées ou sont incorrectes.

**Solutions** :
1. Vérifiez que `.env.local` existe à la racine du projet
2. Vérifiez que les noms des variables sont corrects :
   - `OPENROUTESERVICE_API_KEY`
   - `OPENTRIPMAP_API_KEY`
   - `OPENWEATHER_API_KEY`
3. Pas d'espaces, pas de guillemets autour des clés
4. Redémarrez le serveur après avoir modifié `.env.local`

---

### Erreur : "Limite de requêtes API atteinte"
**Problème** : Vous avez dépassé la limite gratuite de l'une des APIs.

**Solutions** :
- Attendez quelques heures (les limites se réinitialisent)
- Vérifiez votre usage sur les dashboards des APIs

**Limites gratuites :**
- OpenRouteService : 2 000 req/jour
- OpenTripMap : 10 000 req/jour
- OpenWeather : 1 000 req/jour

---

## 🐛 Mode Debug

Si vous rencontrez des problèmes, regardez les logs du serveur dans votre terminal :

```bash
# Vous verrez des messages comme :
📍 Départ: Paris, France { lat: 48.8566, lon: 2.3522 }
📍 Destination: Nice, France { lat: 43.7102, lon: 7.2620 }
```

Les erreurs seront affichées avec ❌ et des détails.

---

## 💡 Astuces pour de meilleurs résultats

### 1. Format des destinations
- ✅ **BON** : "Nice, France", "Lyon, France"
- ❌ **ÉVITER** : "Nice", "lyon" (minuscule)

### 2. Durée du voyage
- 1-3 jours : Destinations proches (< 300 km)
- 4-7 jours : Destinations moyennes (300-800 km)
- 8+ jours : Road trips longs ou internationaux

### 3. Budget
- **Économique** : Auberges, restaurants simples, activités gratuites
- **Moyen** : Hôtels 3★, restaurants locaux, quelques activités payantes
- **Confort** : Hôtels 4★+, bons restaurants, toutes les activités

---

## 📊 Que faire avec votre itinéraire ?

Une fois généré, vous pouvez :
- 📱 **Consulter** : Voir tous les détails (lieux, météo, budget)
- 💾 **Sauvegarder** : (Prochainement avec authentification)
- 📄 **Exporter PDF** : (Prochainement)
- 🔗 **Partager** : (Prochainement)

---

## 🆘 Besoin d'aide ?

1. Consultez `SETUP_API.md` pour la configuration détaillée
2. Consultez `README.md` pour la documentation complète
3. Vérifiez les logs dans le terminal
4. Ouvrez une issue sur GitHub

---

## 🎉 Prêt à partir ?

Configurez vos clés API, lancez le serveur et bon voyage ! 🚗💨

**RoadMate** - Ton copilote intelligent pour tous tes road trips

