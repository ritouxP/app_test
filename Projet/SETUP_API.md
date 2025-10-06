# 🔧 Guide de Configuration des APIs

## Configuration rapide pour tester la fonctionnalité de génération d'itinéraires

### 📋 Clés API nécessaires

Pour que la fonctionnalité de génération d'itinéraires fonctionne, vous devez configurer les clés API suivantes dans votre fichier `.env.local` :

```env
# OpenRouteService API (OBLIGATOIRE)
OPENROUTESERVICE_API_KEY=votre_clé_openrouteservice

# OpenTripMap API (OBLIGATOIRE)
OPENTRIPMAP_API_KEY=votre_clé_opentripmap

# OpenWeather API (OBLIGATOIRE)
OPENWEATHER_API_KEY=votre_clé_openweather

# Supabase (Optionnel pour l'instant)
NEXT_PUBLIC_SUPABASE_URL=votre_url_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=votre_clé_supabase
```

---

## 🔑 Obtenir les clés API (Gratuit)

### 1. OpenRouteService (Calcul d'itinéraires)

**Important :** Cette API est essentielle pour calculer les routes.

1. Créez un compte sur [https://openrouteservice.org/dev/#/signup](https://openrouteservice.org/dev/#/signup)
2. Allez dans votre dashboard
3. Cliquez sur "Request a Token"
4. Copiez votre clé API
5. Ajoutez-la dans `.env.local` : `OPENROUTESERVICE_API_KEY=votre_clé`

**Limites gratuites :** 2 000 requêtes/jour

---

### 2. OpenTripMap (Points d'intérêt)

**Important :** Cette API fournit les lieux touristiques.

1. Inscrivez-vous sur [https://opentripmap.io/product](https://opentripmap.io/product)
2. Choisissez le plan gratuit
3. Copiez votre clé API
4. Ajoutez-la dans `.env.local` : `OPENTRIPMAP_API_KEY=votre_clé`

**Limites gratuites :** 10 000 requêtes/jour

---

### 3. OpenWeather (Météo)

**Important :** Cette API fournit les prévisions météo.

1. Créez un compte sur [https://openweathermap.org/api](https://openweathermap.org/api)
2. Allez dans "API keys"
3. Copiez votre clé par défaut (ou créez-en une nouvelle)
4. Ajoutez-la dans `.env.local` : `OPENWEATHER_API_KEY=votre_clé`

**Note :** La clé peut prendre quelques heures pour être activée.

**Limites gratuites :** 1 000 appels/jour

---

## ✅ Vérification de la configuration

Après avoir configuré vos clés API :

1. Redémarrez le serveur de développement :
   ```bash
   npm run dev
   # ou
   yarn dev
   ```

2. Ouvrez [http://localhost:3000](http://localhost:3000)

3. Allez dans la section "Essaie maintenant"

4. Testez avec une destination comme :
   - "Nice, France"
   - "Lyon, France"
   - "Bordeaux, France"

5. Cliquez sur "Générer mon itinéraire 🚀"

---

## 🐛 Dépannage

### Erreur : "Impossible de calculer l'itinéraire"

**Causes possibles :**
- ❌ Clé API OpenRouteService manquante ou invalide
- ❌ Limite de requêtes atteinte
- ❌ La destination est introuvable

**Solutions :**
1. Vérifiez que votre clé est correctement configurée dans `.env.local`
2. Vérifiez que vous n'avez pas atteint la limite de requêtes
3. Essayez avec une destination plus connue (ex: "Paris, France")

---

### Erreur : "Impossible de localiser la destination"

**Causes possibles :**
- ❌ Le nom de la destination est trop vague
- ❌ Faute d'orthographe dans le nom

**Solutions :**
1. Utilisez le format "Ville, Pays" (ex: "Marseille, France")
2. Vérifiez l'orthographe
3. Essayez avec une ville plus grande

---

### Les lieux d'intérêt ne s'affichent pas

**Causes possibles :**
- ❌ Clé API OpenTripMap manquante ou invalide
- ❌ Aucun lieu intéressant trouvé sur le trajet

**Solutions :**
1. Vérifiez votre clé OpenTripMap dans `.env.local`
2. Choisissez une destination touristique populaire

---

### La météo ne s'affiche pas

**Causes possibles :**
- ❌ Clé API OpenWeather manquante ou invalide
- ❌ La clé n'est pas encore activée (peut prendre jusqu'à 2h)

**Solutions :**
1. Vérifiez votre clé OpenWeather dans `.env.local`
2. Attendez quelques heures après la création de la clé
3. Vérifiez que vous utilisez la bonne URL API

---

## 📊 Vérifier l'utilisation de vos APIs

### OpenRouteService
- Dashboard : [https://openrouteservice.org/dev/#/home](https://openrouteservice.org/dev/#/home)
- Voir le nombre de requêtes utilisées

### OpenTripMap
- Dashboard : [https://opentripmap.io/dashboard](https://opentripmap.io/dashboard)
- Statistiques d'utilisation

### OpenWeather
- Dashboard : [https://home.openweathermap.org/api_keys](https://home.openweathermap.org/api_keys)
- Voir l'activité de vos clés

---

## 🚀 Prochaines étapes

Une fois que la génération d'itinéraires fonctionne, vous pourrez :

1. ✅ Sauvegarder les itinéraires (nécessite Supabase)
2. ✅ Export en PDF
3. ✅ Intégration Google Maps interactive
4. ✅ Authentification utilisateurs
5. ✅ Système d'abonnement avec Stripe

---

## 💡 Conseils

- **Développement local** : Utilisez les plans gratuits des APIs
- **Production** : Surveillez votre usage et passez aux plans payants si nécessaire
- **Optimisation** : Mettez en place un système de cache pour réduire le nombre d'appels API

---

Besoin d'aide ? Ouvrez une issue sur GitHub ! 🙋‍♂️

