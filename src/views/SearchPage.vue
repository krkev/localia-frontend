<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { Search, MapPin, UtensilsCrossed, Waves } from 'lucide-vue-next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import ToggleTheme from '@/components/ToggleTheme.vue';

const router = useRouter();
const searchQuery = ref('');
const selectedCategory = ref<'hotel' | 'plage' | 'restaurant' | null>(null);
const isDropdownOpen = ref(false);

const categories = [
  { id: 'hotel', label: 'Hôtel', icon: MapPin, color: 'from-blue-500 to-cyan-500' },
  { id: 'plage', label: 'Plage', icon: Waves, color: 'from-cyan-500 to-teal-500' },
  { id: 'restaurant', label: 'Restaurant', icon: UtensilsCrossed, color: 'from-orange-500 to-pink-500' },
];

const quickSuggestion = [
    { id:'site_1', site_name: 'Hôtel Club du Lac Tanganyika' }, 
    { id:'site_2', site_name: 'Uzuri Beach' }, 
];

const selectedCategoryData = computed(() => 
  categories.find(cat => cat.id === selectedCategory.value)
);

const handleSearch = () => {
  if (searchQuery.value && selectedCategory.value) {
    router.push({
      name: 'SearchResults',
      query: {
        q: searchQuery.value,
        category: selectedCategory.value,
      },
    });
  }
};

const handleCategorySelect = (categoryId: 'hotel' | 'plage' | 'restaurant') => {
  selectedCategory.value = categoryId;
  isDropdownOpen.value = false;
};


</script>

<template>
  <section class="relative min-h-screen bg-gradient-to-b from-background to-background/80 overflow-hidden">
    <!-- Gradient background elements -->
    <div class="absolute top-0 right-0 w-96 h-96 bg-gradient-to-r from-[#D247BF]/20 to-primary/20 rounded-full blur-3xl"></div>
    <div class="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-r from-primary/20 to-[#D247BF]/20 rounded-full blur-3xl"></div>

    <!-- Dark mode toggle -->
    <div class="absolute top-5 right-5 z-50">
      <ToggleTheme />
    </div>

    <div class="container relative z-10">
      <!-- Header section -->
      <div class="pt-20 pb-32 text-center">
        <h1 class="text-4xl md:text-5xl font-bold mb-4">
          Découvrez
          <span class="text-transparent bg-gradient-to-r from-[#D247BF] to-primary bg-clip-text">
            
            {" {{ selectedCategory }} "}Localia
          </span>
        </h1>
        <p class="text-muted-foreground text-lg mb-12">
          Trouvez les meilleures expériences locales près de chez vous
        </p>

        <!-- Main Chat-like Search Container -->
        <div class="max-w-2xl mx-auto">
          <!-- Animated conversation bubble -->
          <div class="mb-8 text-left">
            <div class="inline-block bg-gradient-to-r from-[#D247BF]/10 to-primary/10 border border-primary/30 rounded-3xl px-6 py-4 max-w-md">
              <p class="text-foreground text-sm md:text-base">
                 Bonjour! Que souhaitez-vous découvrir aujourd'hui?
              </p>
            </div>
          </div>

          <!-- Search Container -->
          <div class="space-y-4">
            <!-- Category Dropdown -->
            <div class="relative">
              <button
                @click="isDropdownOpen = !isDropdownOpen"
                class="w-full h-16 px-6 bg-gradient-to-r from-[#D247BF]/5 to-primary/5 border-2 border-primary/30 rounded-2xl flex items-center justify-between hover:border-primary/60 transition-colors"
              >
                <div class="flex items-center gap-3">
                  <Search class="size-5 text-primary" />
                  <span class="text-left">
                    <p class="text-xs text-muted-foreground">Catégorie</p>
                    <p class="font-semibold">
                      {{ selectedCategoryData?.label || 'Choisir une catégorie' }}
                    </p>
                  </span>
                </div>
                <div :class="['transition-transform', isDropdownOpen && 'rotate-180']">
                  <svg class="size-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>
              </button>

              <!-- Dropdown Menu -->
              <div
                v-if="isDropdownOpen"
                class="absolute top-20 left-0 right-0 bg-card border border-primary/30 rounded-2xl shadow-xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2"
              >
                <button
                  v-for="category in categories"
                  :key="category.id"
                  @click="handleCategorySelect(category.id as 'hotel' | 'plage' | 'restaurant')"
                  class="w-full px-6 py-4 flex items-center gap-4 hover:bg-primary/10 transition-colors text-left border-b border-primary/10 last:border-b-0"
                >
                  <div :class="`bg-gradient-to-r ${category.color} p-2 rounded-lg`">
                    <component :is="category.icon" class="size-5 text-white" />
                  </div>
                  <div>
                    <p class="font-semibold">{{ category.label }}</p>
                    <p class="text-xs text-muted-foreground">
                      {{ category.id === 'hotel' ? 'Séjours et hôtels' : category.id === 'plage' ? 'Plages et côtes' : 'Restaurants et bars' }}
                    </p>
                  </div>
                </button>
              </div>
            </div>

            <!-- Search Input -->
            <div class="relative group">
              <Input
                v-model="searchQuery"
                @keyup.enter="handleSearch"
                placeholder="Entrez une region..."
                class="h-16 px-6 mb-4 bg-gradient-to-r from-[#D247BF]/5 to-primary/5 border-2 border-primary/30 rounded-2xl text-base placeholder:text-muted-foreground/60 focus-visible:ring-0 focus-visible:border-primary/60 transition-colors"
              />
              <div class="absolute inset-0 bg-gradient-to-r from-[#D247BF] to-primary rounded-2xl opacity-0 group-focus-within:opacity-100 pointer-events-none transition-opacity duration-300 -inset-1 blur-md -z-10 group-focus-within:blur-sm"></div>
            </div>

            <!-- Search Button -->
            <Button
              :disabled="!searchQuery || !selectedCategory"
              @click="handleSearch"
              class="w-full h-16 text-base font-bold bg-gradient-to-r from-[#D247BF] to-primary hover:shadow-lg hover:shadow-primary/50 transition-all disabled:opacity-50"
            >
              <Search class="mr-2 size-5" />
              Rechercher
            </Button>

          </div>

          <!-- Quick suggestions -->
          <div class="mt-12 text-center">
            <p class="text-sm text-muted-foreground mb-4">Suggestions rapides:</p>
            <div class="flex flex-wrap justify-center gap-2">
              <button v-for="suggestion in quickSuggestion" class="px-4 py-2 bg-primary/10 hover:bg-primary/20 rounded-full text-sm transition-colors border border-primary/30">
                {{ suggestion.site_name }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes slide-in-from-top-2 {
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-in {
  animation: slide-in-from-top-2 0.2s ease-out;
}

.fade-in {
  animation: fade-in 0.2s ease-out;
}

@keyframes fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
</style>