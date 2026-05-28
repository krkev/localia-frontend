# API Integration Guide

Cette documentation explique comment utiliser l'API Axios configurée pour communiquer avec le backend Laravel.

## Structure du dossier API

```
src/api/
├── config.ts           # Configuration de l'API (URL de base, timeouts, headers)
├── client.ts           # Instance Axios avec intercepteurs
├── endpoints.ts        # Définition centralisée des endpoints
├── index.ts            # Export principal du module API
└── services/
    ├── searchService.ts    # Service pour les recherches
    ├── placeService.ts     # Service pour les places/lieux
    ├── authService.ts      # Service d'authentification
    └── index.ts            # Export des services
```

## Configuration

### 1. Définir l'URL de base du backend

Créez un fichier `.env.local` à la racine du projet:

```env
VITE_API_URL=http://localhost:8000/api
```

Pour la production, utilisez `.env.production`:

```env
VITE_API_URL=https://api.votre-domaine.com/api
```

## Utilisation

### 1. Utiliser dans un composant Vue avec le Composable `useApi`

```vue
<script setup lang="ts">
import { useApi } from '@/composables/useApi';
import { ref, onMounted } from 'vue';

const { places } = useApi();
const allPlaces = ref([]);

onMounted(async () => {
  try {
    const data = await places.getAllPlaces(10, 0);
    allPlaces.value = data.data;
  } catch (error) {
    console.error('Error fetching places:', error);
  }
});
</script>
```

### 2. Service de Recherche

```typescript
import { useApi } from '@/composables/useApi';

const { search } = useApi();

// Effectuer une recherche
const results = await search.search({
  q: 'restaurant',
  category: 'hotel',
  limit: 10,
  offset: 0
});

// Récupérer le catalogue
const catalogue = await search.getCatalogue();

// Obtenir les résultats de recherche
const searchResults = await search.getSearchResults('hôtel', 'plage');
```

### 3. Service de Places

```typescript
import { useApi } from '@/composables/useApi';

const { places } = useApi();

// Obtenir toutes les places
const allPlaces = await places.getAllPlaces(10, 0);

// Obtenir les détails d'une place
const placeDetail = await places.getPlace(1);

// Obtenir les places par catégorie
const hotelPlaces = await places.getPlacesByCategory('hotel', 10);

// Créer une nouvelle place (nécessite l'authentification)
const newPlace = await places.createPlace({
  name: 'Nouveau lieu',
  description: 'Description du lieu',
  category: 'hotel',
  location: 'Kinshasa',
});

// Mettre à jour une place
const updated = await places.updatePlace(1, {
  name: 'Nom mis à jour'
});

// Supprimer une place
await places.deletePlace(1);
```

### 4. Service d'Authentification

```typescript
import { useApi } from '@/composables/useApi';

const { auth } = useApi();

// Connexion
const loginResponse = await auth.login({
  email: 'user@example.com',
  password: 'password123'
});

// Inscription
const registerResponse = await auth.register({
  name: 'John Doe',
  email: 'john@example.com',
  password: 'password123',
  password_confirmation: 'password123'
});

// Obtenir le profil
const profile = await auth.getProfile();

// Mettre à jour le profil
const updated = await auth.updateProfile({
  name: 'John Updated'
});

// Vérifier l'authentification
if (auth.isAuthenticated()) {
  console.log('Utilisateur authentifié');
}

// Obtenir le token
const token = auth.getToken();

// Déconnexion
await auth.logout();
```

## Structure des Endpoints

Les endpoints sont définis dans `src/api/endpoints.ts` et peuvent être utilisés directement ou via les services:

```typescript
import { useApi } from '@/composables/useApi';

const { ENDPOINTS, client } = useApi();

// Utilisation directe avec le client
const response = await client.get(ENDPOINTS.PLACES);

// Ou via les paramètres de fonction
const placeUrl = ENDPOINTS.PLACE_DETAIL(1);
const response = await client.get(placeUrl);
```

## Intercepteurs

Les intercepteurs Axios sont configurés dans `src/api/client.ts`:

### Intercepteur de Requête
- Ajoute automatiquement le token d'authentification depuis `localStorage` avec le header `Authorization: Bearer {token}`

### Intercepteur de Réponse
- Gère les erreurs 401 (Unauthorized)
- Supprime le token et redirige vers la page d'accueil si non authentifié

## Gestion des Erreurs

```typescript
import { useApi } from '@/composables/useApi';

const { search } = useApi();

try {
  const results = await search.search({ q: 'restaurant' });
} catch (error: any) {
  if (error.response?.status === 404) {
    console.error('Non trouvé');
  } else if (error.response?.status === 401) {
    console.error('Non authentifié');
  } else {
    console.error('Erreur:', error.message);
  }
}
```

## Types TypeScript

Tous les services incluent des types TypeScript pour une meilleure expérience de développement:

```typescript
import type { Place, SearchQuery, SearchResult } from '@/api/services';
import type { LoginRequest, RegisterRequest, AuthResponse } from '@/api/services';

const placeData: Place = {
  id: 1,
  name: 'Hôtel Luxe',
  description: 'Un bel hôtel',
  category: 'hotel',
  location: 'Kinshasa',
  rating: 4.5
};

const searchQuery: SearchQuery = {
  q: 'restaurant',
  category: 'plage',
  limit: 10
};
```

## Exemple Complet dans un Composant

```vue
<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useApi } from '@/composables/useApi';
import type { Place } from '@/api/services';

const { places } = useApi();

const placesList = ref<Place[]>([]);
const loading = ref(false);
const error = ref<string | null>(null);

onMounted(async () => {
  loading.value = true;
  try {
    const response = await places.getAllPlaces(10, 0);
    placesList.value = response.data || response;
  } catch (err: any) {
    error.value = err.message || 'Erreur lors du chargement';
  } finally {
    loading.value = false;
  }
});

const handleDelete = async (placeId: number) => {
  try {
    await places.deletePlace(placeId);
    placesList.value = placesList.value.filter(p => p.id !== placeId);
  } catch (err: any) {
    error.value = 'Erreur lors de la suppression';
  }
};
</script>

<template>
  <div>
    <div v-if="loading">Chargement...</div>
    <div v-if="error" class="text-red-500">{{ error }}</div>
    
    <div v-for="place in placesList" :key="place.id" class="place-card">
      <h3>{{ place.name }}</h3>
      <p>{{ place.description }}</p>
      <button @click="handleDelete(place.id)">Supprimer</button>
    </div>
  </div>
</template>
```

## Laravel Backend - Endpoints à Implémenter

Assurez-vous que votre backend Laravel implémente les endpoints suivants:

### Recherche
- `GET /api/search` - Effectuer une recherche
- `GET /api/catalogue` - Obtenir le catalogue
- `GET /api/search/results` - Obtenir les résultats de recherche

### Places
- `GET /api/places` - Lister les places
- `GET /api/places/{id}` - Détails d'une place
- `GET /api/places/category/{category}` - Places par catégorie
- `POST /api/places` - Créer une place
- `PUT /api/places/{id}` - Mettre à jour une place
- `DELETE /api/places/{id}` - Supprimer une place

### Authentification
- `POST /api/auth/login` - Connexion
- `POST /api/auth/register` - Inscription
- `POST /api/auth/logout` - Déconnexion
- `GET /api/auth/profile` - Profil utilisateur
- `PUT /api/auth/profile/update` - Mettre à jour le profil

### Évaluations
- `GET /api/reviews` - Lister les évaluations
- `GET /api/places/{placeId}/reviews` - Évaluations d'une place
- `POST /api/reviews/create` - Créer une évaluation
- `PUT /api/reviews/{id}` - Mettre à jour une évaluation
- `DELETE /api/reviews/{id}` - Supprimer une évaluation

### Favoris
- `GET /api/favorites` - Lister les favoris
- `POST /api/favorites/add` - Ajouter un favori
- `DELETE /api/favorites/{id}` - Supprimer un favori

### Contact
- `POST /api/contact` - Envoyer un message de contact

## Notes de Sécurité

1. **Ne mettez jamais le token API secret dans `.env.local`** - Ce fichier n'est pas versionné
2. **Validez toujours les réponses** - Ne faites pas confiance aux données du client
3. **CORS** - Configurez correctement les CORS sur votre backend Laravel
4. **HTTPS en production** - Utilisez toujours HTTPS pour les appels API en production
