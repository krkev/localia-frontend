<script setup lang="ts">
import { ref } from 'vue';
import { useColorMode } from '@vueuse/core';
import { RouterLink } from 'vue-router';
import { Button } from '@/components/ui/button';
import { ChevronsDown, Menu, X } from 'lucide-vue-next';
import ToggleTheme from './ToggleTheme.vue';

const mode = useColorMode();
const isMenuOpen = ref(false);

const menuItems = [
  { label: 'Dashboard', href: '/dashboard', icon: '📊' },
  { label: 'Explore', href: '/search', icon: '🔍' },
  { label: 'Catalogue', href: '/catalogue', icon: '📚' },
  { label: 'Home', href: '/', icon: '🏠' },
];
</script>

<template>
  <div class="min-h-screen bg-background text-foreground">
    <!-- Header -->
    <header class="sticky top-0 z-40 border-b border-border bg-card/50 backdrop-blur-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <!-- Logo -->
        <RouterLink to="/" class="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div class="bg-gradient-to-tr from-primary via-primary/70 to-primary rounded-lg w-8 h-8 flex items-center justify-center text-white font-bold text-sm">
            L
          </div>
          <span class="font-bold text-lg hidden sm:inline">Localia</span>
        </RouterLink>

        <!-- Desktop Navigation -->
        <nav class="hidden md:flex items-center gap-1">
          <RouterLink
            v-for="item in menuItems"
            :key="item.href"
            :to="item.href"
            class="px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-muted"
          >
            {{ item.label }}
          </RouterLink>
        </nav>

        <!-- Right Side -->
        <div class="flex items-center gap-3">
          <ToggleTheme />
          <!-- Mobile Menu Button -->
          <Button
            variant="ghost"
            size="icon"
            class="md:hidden"
            @click="isMenuOpen = !isMenuOpen"
          >
            <Menu v-if="!isMenuOpen" class="w-5 h-5" />
            <X v-else class="w-5 h-5" />
          </Button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <div v-if="isMenuOpen" class="md:hidden border-t border-border bg-card">
        <nav class="px-4 py-4 space-y-2">
          <RouterLink
            v-for="item in menuItems"
            :key="item.href"
            :to="item.href"
            class="block px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-muted"
            @click="isMenuOpen = false"
          >
            {{ item.icon }} {{ item.label }}
          </RouterLink>
        </nav>
      </div>
    </header>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <slot />
    </main>
  </div>
</template>

<style scoped>
:deep(.router-link-active) {
  @apply bg-primary/10 text-primary;
}
</style>
