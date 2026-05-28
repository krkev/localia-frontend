<script setup lang="ts">
import { Badge } from '@/components/ui/badge';
import { MapPin, Clock } from 'lucide-vue-next';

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
  guide: Guide;
}

const props = defineProps<Props>();
</script>

<template>
  <div class="group relative bg-card border border-border rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
    <!-- Image Container -->
    <div class="relative h-64 overflow-hidden">
      <img
        v-if="guide.image"
        :src="guide.image"
        :alt="guide.title"
        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />
      <div v-else class="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
        <div class="text-center">
          <div class="text-5xl mb-2">🏞️</div>
          <p class="text-sm text-muted-foreground">{{ guide.category }}</p>
        </div>
      </div>

      <!-- Gradient Overlay -->
      <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

      <!-- Category Badge -->
      <div class="absolute top-3 right-3">
        <Badge class="bg-primary/90 text-primary-foreground backdrop-blur-sm">
          {{ guide.category }}
        </Badge>
      </div>

      <!-- Content Overlay -->
      <div class="absolute bottom-0 left-0 right-0 p-4 text-white">
        <h3 class="font-semibold text-lg mb-2 line-clamp-2 drop-shadow-lg">
          {{ guide.title }}
        </h3>
        
        <div class="flex items-center gap-4 text-sm">
          <div class="flex items-center gap-1">
            <MapPin class="w-4 h-4" />
            <span class="drop-shadow">{{ guide.location }}</span>
          </div>
          <div v-if="guide.duration" class="flex items-center gap-1">
            <Clock class="w-4 h-4" />
            <span class="drop-shadow">{{ guide.duration }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
