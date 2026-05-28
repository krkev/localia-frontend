<script setup lang="ts">
import { ref, onMounted } from 'vue';
import Sidebar from '@/components/Sidebar.vue';
import StatCard from '@/components/StatCard.vue';
import GuideCard from '@/components/GuideCard.vue';
import ToggleTheme from '@/components/ToggleTheme.vue';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Bell, User } from 'lucide-vue-next';

interface Guide {
  id: string;
  title: string;
  description: string;
  image?: string;
  location: string;
  category: string;
  rating?: number;
  duration?: string;
  difficulty?: 'easy' | 'medium' | 'hard';
}

const guides = ref<Guide[]>([]);
const isSearching = ref(false);
const searchQuery = ref('');


// Demo guides data
const demoGuides: Guide[] = [
  {
    id: '1',
    title: 'A full day walking tour in San Francisco',
    description: 'Discover the iconic Golden Gate Bridge and explore the vibrant neighborhoods.',
    image: '/image_1.jpg',
    location: 'San Francisco',
    category: 'Walking',
    rating: 4.8,
    duration: '8 hours',
    difficulty: 'medium',
  },
  {
    id: '2',
    title: 'Explore the beauty of Paris on a guided walking tour',
    description: 'Experience the romance of Paris with visits to the Eiffel Tower and Louvre.',
    image: '/image_2.jpg',
    location: 'Paris',
    category: 'Walking',
    rating: 4.9,
    duration: '6 hours',
    difficulty: 'easy',
  },
  {
    id: '3',
    title: 'A scenic bike tour through Palma de Mallorca\'s coast',
    description: 'Cycle along the beautiful Mediterranean coastline with stunning views.',
    image: '/image_3.jpg',
    location: 'Palma de Mallorca',
    category: 'Biking',
    rating: 4.7,
    duration: '4 hours',
    difficulty: 'medium',
  },
  {
    id: '4',
    title: 'A guided walk through the heart and history of Rome',
    description: 'Explore ancient ruins, the Colosseum, and Vatican City.',
    image: '/image_4.jpg',
    location: 'Rome',
    category: 'Walking',
    rating: 4.9,
    duration: '7 hours',
    difficulty: 'medium',
  },
];

const handleSearch = (query: string) => {
  isSearching.value = true;
  try {
    // Filter guides based on search
    const filtered = demoGuides.filter(
      g =>
        g.title.toLowerCase().includes(query.toLowerCase()) ||
        g.category.toLowerCase().includes(query.toLowerCase()) ||
        g.location.toLowerCase().includes(query.toLowerCase())
    );

    guides.value = filtered.length > 0 ? filtered : demoGuides;
  } catch (error) {
    console.error('Search error:', error);
    guides.value = demoGuides;
  } finally {
    isSearching.value = false;
  }
};

onMounted(() => {
  guides.value = demoGuides;
});
</script>

<template>
  <div class="flex min-h-screen bg-background">
    <!-- Sidebar -->
    <Sidebar />

    <!-- Main Content -->
    <div class="flex-1 flex flex-col">
      <!-- Top Header Bar -->
      <header class="bg-card border-b border-border px-6 py-4 flex items-center justify-between">
        <div class="flex items-center gap-2 text-sm text-muted-foreground">
          <RouterLink to="/" class="hover:text-foreground transition-colors">Home</RouterLink>
          <span>/</span>
          <span class="text-foreground font-medium">Sites Guides</span>
        </div>

        <div class="relative flex">
                <Input
                  v-model="searchQuery"
                  type="text"
                  placeholder="Let's write your next travel guide..."
                  class="pr-12 py-6 text-base"
                  @keyup.enter="handleSearch(searchQuery)"
                />
                <button 
                  class="absolute right-3 top-1/2 -translate-y-1/2 p-2 hover:bg-muted rounded-lg transition-colors"
                  @click="handleSearch(searchQuery)"
                >
                  <Search class="h-5 w-5 text-muted-foreground" />
                </button>
              </div>

        <div class="flex items-center gap-3">
          <button class="p-2 hover:bg-muted rounded-lg transition-colors">
            <Bell class="h-5 w-5 text-muted-foreground" />
          </button>
          <ToggleTheme />
          <button class="p-2 hover:bg-muted rounded-lg transition-colors">
            <User class="h-5 w-5 text-muted-foreground" />
          </button>
        </div>
      </header>

      <!-- Page Content -->
      <main class="flex-1 overflow-y-auto">
        <div class="max-w-7xl mx-auto px-6 py-8">
          <!-- Page Title -->
          <div class="mb-8">
            <h1 class="text-3xl font-bold text-foreground mb-2">Site Guides</h1>
            <p class="text-muted-foreground">Explore and pick your site.</p>
          </div>

          <!-- Stats Grid -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard 
              title="Readers" 
              value="2,340" 
              :change="16" 
              subtitle="compared to last month"
            />
            <StatCard 
              title="Guide completions" 
              value="88" 
              :change="4" 
              subtitle="compared to last month"
            />
            <StatCard 
              title="Avg reading time" 
              value="7m 42s" 
              :change="9" 
              subtitle="compared to last month"
            />
            <StatCard 
              title="Returning visitors" 
              value="25" 
              :change="9" 
              subtitle="compared to last month"
            />
          </div>

          <!-- Recent Guides Section -->
          <div class="mb-6">
            <div class="flex items-center justify-between mb-6">
              <h2 class="text-xl font-semibold text-foreground">Recent Guides</h2>
              <Button variant="ghost" size="sm" class="text-primary hover:text-primary/80">
                View All
              </Button>
            </div>

            <!-- Guides Grid -->
            <div
              v-if="!isSearching && guides.length > 0"
              class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              <GuideCard v-for="guide in guides" :key="guide.id" :guide="guide" />
            </div>

            <!-- Loading State -->
            <div v-if="isSearching" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div v-for="i in 4" :key="i" class="aspect-[3/4] bg-muted animate-pulse rounded-xl" />
            </div>

            <!-- Empty State -->
            <div v-if="!isSearching && guides.length === 0" class="text-center py-16">
              <div class="text-5xl mb-4">🔍</div>
              <h3 class="text-lg font-semibold text-foreground mb-2">No guides found</h3>
              <p class="text-muted-foreground">Try a different search</p>
            </div>
          </div>

          <!-- Search Input Section -->
          <div class="mt-12 max-w-2xl mx-auto">
            <div class="bg-card border border-border rounded-xl p-6 shadow-sm">
              
              <p class="text-xs text-muted-foreground text-center mt-4">
                Our chatbots is still beta and can make mistakes. Trust answers with caution.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>
