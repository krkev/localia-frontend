/**
 * EXEMPLE DE COMPOSANT - API + ROUTES
 * 
 * Ce fichier est un exemple complet montrant comment:
 * 1. Utiliser les routes pour la navigation
 * 2. Intégrer l'API backend Laravel avec Axios
 * 3. Gérer l'état et les données
 * 
 * À ADAPTER selon vos besoins réels
 */

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useApi } from '@/composables/useApi';
import type { Place } from '@/api/services';

// Composables
const router = useRouter();
const route = useRoute();
const { places, search } = useApi();

// États réactifs
const placesList = ref<Place[]>([]);
const loading = ref(false);
const error = ref<string | null>(null);
const searchQuery = ref('');
const selectedCategory = ref('hotel');

// Computed
const filteredPlaces = computed(() => {
  if (!searchQuery.value) return placesList.value;
  return placesList.value.filter(place =>
    place.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    place.description.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});

// Métodes
/**
 * Charger toutes les places au montage du composant
 * Peut aussi être déclenché par les query parameters de la route
 */
const loadPlaces = async () => {
  loading.value = true;
  error.value = null;
  try {
    const data = await places.getAllPlaces(10, 0);
    // Adapter selon la réponse de votre API
    placesList.value = data.data || data;
  } catch (err: any) {
    error.value = err.message || 'Erreur lors du chargement des places';
  } finally {
    loading.value = false;
  }
};

/**
 * Charger les places d'une catégorie spécifique
 */
const loadPlacesByCategory = async (category: string) => {
  loading.value = true;
  error.value = null;
  try {
    const data = await places.getPlacesByCategory(category, 10);
    placesList.value = data.data || data;
    selectedCategory.value = category;
  } catch (err: any) {
    error.value = `Erreur lors du chargement des ${category}s`;
  } finally {
    loading.value = false;
  }
};

/**
 * Effectuer une recherche et naviguer vers la page de résultats
 */
const handleSearch = async () => {
  if (!searchQuery.value || !selectedCategory.value) {
    error.value = 'Veuillez entrer un terme de recherche et sélectionner une catégorie';
    return;
  }

  // Navigation vers la page de résultats avec paramètres
  router.push({
    name: 'SearchResults',
    query: {
      q: searchQuery.value,
      category: selectedCategory.value,
    },
  });
};

/**
 * Récupérer les détails d'une place
 */
const getPlaceDetails = async (placeId: number) => {
  try {
    const placeDetail = await places.getPlace(placeId);
    // Utiliser les détails (afficher dans une modal, etc.)
    return placeDetail;
  } catch (err: any) {
    error.value = 'Erreur lors du chargement des détails';
  }
};

/**
 * Supprimer une place (nécessite l'authentification)
 */
const deletePlace = async (placeId: number) => {
  if (!confirm('Êtes-vous sûr de vouloir supprimer cette place ?')) {
    return;
  }

  try {
    await places.deletePlace(placeId);
    // Retirer la place de la liste
    placesList.value = placesList.value.filter(p => p.id !== placeId);
  } catch (err: any) {
    error.value = 'Erreur lors de la suppression';
  }
};

/**
 * Naviguer vers la page d'accueil
 */
const goHome = () => {
  router.push({ name: 'Home' });
};

/**
 * Naviguer vers la page de recherche
 */
const goToSearch = () => {
  router.push({ name: 'Search' });
};

/**
 * Naviguer vers le catalogue
 */
const goToCatalogue = () => {
  router.push({ name: 'Catalogue' });
};

// Montage du composant
onMounted(() => {
  // Charger les données selon les paramètres de route
  const q = route.query.q as string;
  const category = route.query.category as string;

  if (q && category) {
    // Si on arrive des résultats de recherche
    searchQuery.value = q;
    selectedCategory.value = category;
    loadPlacesByCategory(category);
  } else {
    // Charger toutes les places
    loadPlaces();
  }
});
</script>

<template>
  <div class="container mx-auto p-4">
    <!-- Navigation -->
    <nav class="flex gap-2 mb-6">
      <button @click="goHome" class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
        Accueil
      </button>
      <button @click="goToSearch" class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
        Recherche
      </button>
      <button @click="goToCatalogue" class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
        Catalogue
      </button>
    </nav>

    <!-- Barre de recherche -->
    <div class="mb-6 p-4 bg-gray-100 rounded-lg">
      <h2 class="text-lg font-bold mb-4">Rechercher des places</h2>
      <div class="flex gap-2 flex-wrap">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Terme de recherche..."
          class="flex-1 px-3 py-2 border rounded min-w-48"
          @keyup.enter="handleSearch"
        />
        <select
          v-model="selectedCategory"
          class="px-3 py-2 border rounded"
        >
          <option value="hotel">Hôtel</option>
          <option value="restaurant">Restaurant</option>
          <option value="plage">Plage</option>
        </select>
        <button
          @click="handleSearch"
          class="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          Rechercher
        </button>
      </div>
    </div>

    <!-- Messages d'erreur et de chargement -->
    <div v-if="loading" class="text-center py-8">
      <p class="text-lg">Chargement...</p>
    </div>

    <div v-if="error" class="mb-4 p-4 bg-red-100 text-red-700 rounded">
      {{ error }}
    </div>

    <!-- Liste des places -->
    <div v-if="!loading && filteredPlaces.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div
        v-for="place in filteredPlaces"
        :key="place.id"
        class="p-4 border rounded-lg hover:shadow-lg transition-shadow"
      >
        <!-- Image -->
        <div
          v-if="place.image"
          class="w-full h-48 bg-gray-200 rounded mb-4 overflow-hidden"
        >
          <img
            :src="place.image"
            :alt="place.name"
            class="w-full h-full object-cover"
          />
        </div>

        <!-- Contenu -->
        <h3 class="text-lg font-bold mb-2">{{ place.name }}</h3>
        <p class="text-gray-600 text-sm mb-2">{{ place.description }}</p>

        <!-- Détails -->
        <div class="text-sm mb-4">
          <p v-if="place.location">
            <strong>Localisation:</strong> {{ place.location }}
          </p>
          <p v-if="place.category">
            <strong>Catégorie:</strong> {{ place.category }}
          </p>
          <p v-if="place.rating">
            <strong>Note:</strong> {{ place.rating }} / 5
          </p>
        </div>

        <!-- Actions -->
        <div class="flex gap-2">
          <button
            @click="getPlaceDetails(place.id as number)"
            class="flex-1 px-3 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
          >
            Détails
          </button>
          <button
            @click="deletePlace(place.id as number)"
            class="flex-1 px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
          >
            Supprimer
          </button>
        </div>
      </div>
    </div>

    <!-- Aucun résultat -->
    <div v-if="!loading && filteredPlaces.length === 0" class="text-center py-8">
      <p class="text-lg text-gray-600">Aucune place trouvée</p>
      <button
        @click="loadPlaces"
        class="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Réinitialiser
      </button>
    </div>
  </div>
</template>

<style scoped>
/* Styles additionnels si nécessaire */
</style>

<!-- 
  EXEMPLE D'UTILISATION:
  
  1. ROUTES:
     - Naviguer vers SearchResults: router.push({ name: 'SearchResults', query: { q: 'restaurant', category: 'hotel' } })
     - Récupérer les paramètres: const q = route.query.q
  
  2. API:
     - Charger les places: const data = await places.getAllPlaces(10, 0)
     - Filtrer par catégorie: const data = await places.getPlacesByCategory('hotel')
     - Obtenir les détails: const place = await places.getPlace(1)
     - Supprimer: await places.deletePlace(1)
  
  3. INTÉGRATION:
     - Les query parameters passés via router.push sont récupérés avec route.query
     - Les données de l'API remplissent la liste placesList
     - La recherche utilise router.push + API pour filtrer les résultats
-->
