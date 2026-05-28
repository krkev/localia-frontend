<script setup lang="ts">
import { ref } from 'vue';
import { Mic, Send } from 'lucide-vue-next';

interface Props {
  placeholder?: string;
  loading?: boolean;
}

interface Emit {
  (e: 'search', query: string): void;
  (e: 'voice-search'): void;
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: "Où voulez-vous aller? (ex: 'je cherche un resto ici à bujumbura au nord de la ville')",
  loading: false,
});

const emit = defineEmits<Emit>();
const input = ref('');

const handleSearch = () => {
  if (input.value.trim()) {
    emit('search', input.value);
    input.value = '';
  }
};

const handleVoiceSearch = () => {
  emit('voice-search');
};

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    handleSearch();
  }
};
</script>

<template>
  <div class="fixed bottom-0 left-0 right-0 z-40 bg-gradient-to-t from-background to-transparent pt-8 pb-6">
    <div class="max-w-4xl mx-auto px-4 sm:px-6">
      <!-- Chat Input -->
      <div class="flex items-center gap-3 bg-card border border-border rounded-full px-5 py-3.5 shadow-lg hover:shadow-xl transition-shadow">
        <!-- Microphone Icon -->
        <button
          @click="handleVoiceSearch"
          :disabled="loading"
          class="flex-shrink-0 p-2 rounded-full hover:bg-muted transition-colors text-muted-foreground hover:text-foreground disabled:opacity-50"
          aria-label="Voice search"
        >
          <Mic class="w-5 h-5" />
        </button>

        <!-- Input -->
        <input
          v-model="input"
          :placeholder="placeholder"
          @keydown="handleKeydown"
          :disabled="loading"
          class="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground text-foreground"
        />

        <!-- Send Icon -->
        <button
          @click="handleSearch"
          :disabled="!input.trim() || loading"
          class="flex-shrink-0 p-2 rounded-full hover:bg-primary/10 transition-colors text-muted-foreground hover:text-primary disabled:opacity-50 disabled:hover:bg-transparent"
          aria-label="Send message"
        >
          <Send class="w-5 h-5" />
        </button>
      </div>

      <!-- Subtext -->
      <p class="text-center text-xs text-muted-foreground mt-3">
        Notre assistant IA peut vous aider à trouver des sites de loisirs instantanément. Version bêta.
      </p>
      <a class="text-center text-xs text-muted-foreground mt-3">
        l'expérience est plus fluide quand vous êtes connecté
      </a>
    </div>
  </div>
</template>

<style scoped>
input::placeholder {
  opacity: 0.6;
}
</style>
