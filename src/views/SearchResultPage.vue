<script setup lang="ts">
import { ref, computed } from 'vue';
import { Search, MapPin, UtensilsCrossed, Waves, Star, MapPinIcon, Clock, DollarSign, ChevronRight } from 'lucide-vue-next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import ToggleTheme from '@/components/ToggleTheme.vue';

const searchQuery = ref('Paris');
const selectedCategory = ref<'hotel' | 'plage' | 'restaurant'>('hotel');
const isDropdownOpen = ref(false);

const categories = [
  { id: 'hotel', label: 'Hôtel', icon: MapPin, color: 'from-blue-500 to-cyan-500' },
  { id: 'plage', label: 'Plage', icon: Waves, color: 'from-cyan-500 to-teal-500' },
  { id: 'restaurant', label: 'Restaurant', icon: UtensilsCrossed, color: 'from-orange-500 to-pink-500' },
];

// Mock search results
const searchResults = [
  {
    id: 1,
    name: 'Hôtel Le Marais Boutique',
    category: 'hotel',
    description: 'Établissement 4 étoiles au cœur du Marais parisien',
    rating: 4.8,
    reviews: 245,
    price: '€€€€',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=300&fit=crop',
    address: '12 Rue de Turenne, 75004 Paris',
    amenities: ['WiFi', 'Restaurant', 'Spa'],
  },
  {
    id: 2,
    name: 'Le Champ Hotel',
    category: 'hotel',
    description: 'Luxe moderne avec vue sur la Tour Eiffel',
    rating: 4.7,
    reviews: 189,
    price: '€€€',
    image: 'https://images.unsplash.com/photo-1512453776312-33fc466f0eed?w=400&h=300&fit=crop',
    address: '15 Avenue de Suffren, 75015 Paris',
    amenities: ['Vue', 'Restaurant', 'Bar'],
  },
  {
    id: 3,
    name: 'Hôtel Verlaine',
    category: 'hotel',
    description: 'Charme classique en plein cœur de la ville',
    rating: 4.6,
    reviews: 156,
    price: '€€€',
    image: 'https://images.unsplash.com/photo-1542314503-4e69bdf58b70?w=400&h=300&fit=crop',
    address: '9 Rue des Petites Écuries, 75010 Paris',
    amenities: ['WiFi', 'Bar', 'Jardinet'],
  },
];

// Suggestions "Les gens cherchent aussi"
const relatedSearches = [
  'Hôtels pas chers à Paris',
  'Hôtels 5 étoiles Paris',
  'Hôtels près de la Tour Eiffel',
  'Hôtels avec piscine Paris',
  'Hôtels boutique Le Marais',
  'Hôtels famille Paris',
];

// Autres sites dans la base de données
const otherSites = [
  {
    id: 'site_1',
    name: 'Club du Lac Tanganyika',
    category: 'resort',
    location: 'Tanzanie',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=300&h=200&fit=crop',
    description: 'Résort de luxe en Afrique de l\'Est',
    rating: 4.9,
  },
  {
    id: 'site_2',
    name: 'Uzuri Beach Club',
    category: 'beach',
    location: 'Kenya',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=300&h=200&fit=crop',
    description: 'Plage paradisiaque avec services premium',
    rating: 4.7,
  },
  {
    id: 'site_3',
    name: 'Le Petit Bistrot Montmartre',
    category: 'restaurant',
    location: 'Paris',
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=300&h=200&fit=crop',
    description: 'Restaurant français traditionnel',
    rating: 4.6,
  },
  {
    id: 'site_4',
    name: 'Château d\'Amboise',
    category: 'attraction',
    location: 'Loire Valley',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop',
    description: 'Château historique emblématique',
    rating: 4.8,
  },
];

const selectedCategoryData = computed(() => 
  categories.find(cat => cat.id === selectedCategory.value)
);

const handleCategorySelect = (categoryId: 'hotel' | 'plage' | 'restaurant') => {
  selectedCategory.value = categoryId;
  isDropdownOpen.value = false;
};

const handleRelatedSearch = (query: string) => {
  searchQuery.value = query;
};

const getCategoryColor = (category: string) => {
  const colors: Record<string, string> = {
    hotel: 'from-blue-500 to-cyan-500',
    plage: 'from-cyan-500 to-teal-500',
    restaurant: 'from-orange-500 to-pink-500',
    resort: 'from-purple-500 to-pink-500',
    beach: 'from-blue-400 to-cyan-300',
    attraction: 'from-amber-500 to-orange-500',
  };
  return colors[category] || 'from-primary to-primary';
};
</script>

<template>
  <section class="relative min-h-screen bg-gradient-to-b from-background to-background/80">
    <!-- Gradient background -->
    <div class="absolute top-0 right-0 w-96 h-96 bg-gradient-to-r from-[#D247BF]/15 to-primary/15 rounded-full blur-3xl"></div>
    <div class="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-r from-primary/15 to-[#D247BF]/15 rounded-full blur-3xl"></div>

    <!-- Dark mode toggle -->
    <div class="absolute top-5 right-5 z-50">
      <ToggleTheme />
    </div>

    <div class="container relative z-10">
      <!-- Header with search bar -->
      <div class="pt-8 pb-12">
        <div class="max-w-4xl mx-auto">
          <!-- Back to search -->
          <div class="mb-6">
            <router-link
              to="/search"
              class="inline-flex items-center text-sm text-primary hover:text-primary/80 transition-colors"
            >
              ← Nouvelle recherche
            </router-link>
          </div>

          <!-- Search bar sticky -->
          <div class="space-y-4 mb-12">
            <div class="relative group">
              <Input
                v-model="searchQuery"
                placeholder="Chercher une destination..."
                class="h-14 px-6 bg-gradient-to-r from-[#D247BF]/5 to-primary/5 border-2 border-primary/30 rounded-2xl text-base focus-visible:ring-0 focus-visible:border-primary/60"
              />
              <div class="absolute inset-0 bg-gradient-to-r from-[#D247BF] to-primary rounded-2xl opacity-0 group-focus-within:opacity-100 pointer-events-none transition-opacity blur-md -z-10 group-focus-within:blur-sm"></div>
            </div>

            <div class="flex gap-3 flex-wrap">
              <Badge
                v-for="category in categories"
                :key="category.id"
                @click="handleCategorySelect(category.id as 'hotel' | 'plage' | 'restaurant')"
                :class="[
                  'cursor-pointer px-4 py-2 transition-all',
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r ' + category.color + ' text-white'
                    : 'bg-primary/10 text-foreground hover:bg-primary/20'
                ]"
              >
                <component :is="category.icon" class="size-4 mr-2" />
                {{ category.label }}
              </Badge>
            </div>
          </div>

          <!-- Results count -->
          <div class="mb-6">
            <p class="text-sm text-muted-foreground">
              {{ searchResults.length }} résultats trouvés pour "<span class="text-foreground font-semibold">{{ searchQuery }}</span>"
            </p>
          </div>
        </div>
      </div>

      <!-- Main content -->
      <div class="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Search Results -->
        <div class="lg:col-span-2 space-y-6">
          <!-- Results List -->
          <div class="space-y-4">
            <div
              v-for="result in searchResults"
              :key="result.id"
              class="group bg-card border border-primary/20 rounded-2xl overflow-hidden hover:border-primary/40 transition-all hover:shadow-lg"
            >
              <div class="flex flex-col md:flex-row">
                <!-- Image -->
                <div class="md:w-40 h-48 md:h-40 overflow-hidden bg-muted flex-shrink-0">
                  <img
                    :src="result.image"
                    :alt="result.name"
                    class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>

                <!-- Content -->
                <div class="flex-1 p-5 flex flex-col justify-between">
                  <div>
                    <div class="flex items-start justify-between mb-3">
                      <div>
                        <h3 class="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                          {{ result.name }}
                        </h3>
                        <p class="text-sm text-muted-foreground mt-1">{{ result.description }}</p>
                      </div>
                      <div class="flex items-center gap-1 bg-primary/10 px-3 py-1 rounded-lg flex-shrink-0">
                        <Star class="size-4 fill-yellow-500 text-yellow-500" />
                        <span class="text-sm font-semibold">{{ result.rating }}</span>
                      </div>
                    </div>

                    <div class="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      <div class="flex items-center gap-1">
                        <MapPinIcon class="size-4" />
                        {{ result.address }}
                      </div>
                    </div>

                    <!-- Amenities -->
                    <div class="flex gap-2 flex-wrap mb-3">
                      <Badge
                        v-for="amenity in result.amenities"
                        :key="amenity"
                        variant="secondary"
                        class="text-xs"
                      >
                        {{ amenity }}
                      </Badge>
                    </div>
                  </div>

                  <div class="flex items-center justify-between pt-3 border-t border-primary/10">
                    <span class="text-lg font-bold text-primary">{{ result.price }}</span>
                    <span class="text-xs text-muted-foreground">{{ result.reviews }} avis</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Pagination -->
          <div class="flex justify-center gap-2 py-6">
            <Button variant="outline" size="sm" disabled>← Précédent</Button>
            <Button size="sm" class="bg-gradient-to-r from-[#D247BF] to-primary text-white">1</Button>
            <Button variant="outline" size="sm">2</Button>
            <Button variant="outline" size="sm">3</Button>
            <Button variant="outline" size="sm">Suivant →</Button>
          </div>
        </div>

        <!-- Sidebar -->
        <div class="space-y-8">
          <!-- Les gens cherchent aussi -->
          <div class="bg-card border border-primary/20 rounded-2xl p-6">
            <h3 class="font-bold text-lg mb-4 flex items-center gap-2">
              <Search class="size-5 text-primary" />
              Les gens cherchent aussi
            </h3>
            <div class="space-y-3">
              <button
                v-for="(search, idx) in relatedSearches"
                :key="idx"
                @click="handleRelatedSearch(search)"
                class="w-full text-left px-4 py-3 rounded-lg bg-primary/5 hover:bg-primary/20 transition-colors text-sm text-foreground hover:text-primary font-medium group flex items-center justify-between"
              >
                <span>{{ search }}</span>
                <ChevronRight class="size-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </div>
          </div>

          <!-- D'autres sites -->
          <div class="bg-card border border-primary/20 rounded-2xl p-6">
            <h3 class="font-bold text-lg mb-4">D'autres sites découverts</h3>
            <div class="space-y-4">
              <router-link
                v-for="site in otherSites"
                :key="site.id"
                to="#"
                class="group block rounded-xl overflow-hidden border border-primary/10 hover:border-primary/40 hover:shadow-md transition-all"
              >
                <!-- Image -->
                <div class="relative h-32 overflow-hidden bg-muted">
                  <img
                    :src="site.image"
                    :alt="site.name"
                    class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                </div>

                <!-- Content -->
                <div class="p-4 bg-card">
                  <div class="flex items-start justify-between gap-2 mb-2">
                    <h4 class="font-bold text-sm text-foreground group-hover:text-primary transition-colors line-clamp-2">
                      {{ site.name }}
                    </h4>
                    <div class="flex items-center gap-1 bg-yellow-500/10 px-2 py-1 rounded-lg flex-shrink-0">
                      <Star class="size-3 fill-yellow-500 text-yellow-500" />
                      <span class="text-xs font-semibold">{{ site.rating }}</span>
                    </div>
                  </div>
                  <p class="text-xs text-muted-foreground mb-2 line-clamp-2">
                    {{ site.description }}
                  </p>
                  <div class="flex items-center gap-2 text-xs text-muted-foreground">
                    <MapPinIcon class="size-3" />
                    {{ site.location }}
                  </div>
                </div>
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
</style>