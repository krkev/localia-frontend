<script setup lang="ts">
import { ref, computed } from 'vue';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Send, Loader2 } from 'lucide-vue-next';

interface Props {
  loading?: boolean;
  placeholder?: string;
}

interface Emit {
  (e: 'search', query: string): void;
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
  placeholder: 'Cherchez des lieux, des guides, des expériences...'
});

const emit = defineEmits<Emit>();
const query = ref('');
const isFocused = ref(false);

const suggestions = [
  '🍽️ Restaurants cosy',
  '🏞️ Balades nature',
  '☕ Cafés cachés',
  '🎨 Galeries d\'art',
];

const handleSearch = () => {
  if (query.value.trim()) {
    emit('search', query.value);
  }
};

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Enter') {
    handleSearch();
  }
};

const handleSuggestionClick = (suggestion: string) => {
  query.value = suggestion;
  handleSearch();
};
</script>

<template>
  <div class="w-full">
    <div class="flex gap-2">
      <div class="flex-1 relative">
        <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
        <Input
          v-model="query"
          :placeholder="placeholder"
          class="pl-10 h-12 text-base"
          @focus="isFocused = true"
          @blur="isFocused = false"
          @keydown="handleKeydown"
        />
      </div>
      <Button
        @click="handleSearch"
        :disabled="!query.trim() || loading"
        size="lg"
        class="gap-2"
      >
        <Loader2 v-if="loading" class="w-4 h-4 animate-spin" />
        <Send v-else class="w-4 h-4" />
        <span class="hidden sm:inline">{{ loading ? 'Recherche...' : 'Chercher' }}</span>
      </Button>
    </div>

    <!-- Suggestions -->
    <div v-if="isFocused && !query.trim()" class="mt-3 flex flex-wrap gap-2">
      <button
        v-for="(suggestion, i) in suggestions"
        :key="i"
        @click="handleSuggestionClick(suggestion)"
        class="px-3 py-1.5 text-sm rounded-full bg-muted hover:bg-primary/20 transition-colors text-foreground/70 hover:text-foreground"
      >
        {{ suggestion }}
      </button>
    </div>
  </div>
</template>
