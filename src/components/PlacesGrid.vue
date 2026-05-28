<script setup lang="ts">
import { computed } from 'vue';
import GuideCard from './GuideCard.vue';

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

interface Props {
  guides: Guide[];
  loading?: boolean;
  emptyText?: string;
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
  emptyText: 'Aucun guide trouvé. Essayez une autre recherche.',
});

const isEmpty = computed(() => props.guides.length === 0 && !props.loading);
</script>

<template>
  <div>
    <!-- Loading State -->
    <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
      <div v-for="i in 6" :key="i" class="aspect-video bg-muted animate-pulse rounded-lg" />
    </div>

    <!-- Empty State -->
    <div v-else-if="isEmpty" class="text-center py-12">
      <div class="text-5xl mb-4">🔍</div>
      <h3 class="text-lg font-semibold mb-2">{{ emptyText }}</h3>
      <p class="text-muted-foreground">Explorez les catégories ou utilisez la barre de recherche.</p>
    </div>

    <!-- Guides Grid -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 auto-rows-max">
      <GuideCard
        v-for="guide in guides"
        :key="guide.id"
        :guide="guide"
      />
    </div>
  </div>
</template>
