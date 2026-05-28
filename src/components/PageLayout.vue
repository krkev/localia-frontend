<script setup lang="ts">
import { ref } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import { ChevronsDown, Menu, X } from 'lucide-vue-next';
import { Button } from '@/components/ui/button';
import ToggleTheme from './ToggleTheme.vue';

const route = useRoute();
const isMenuOpen = ref(false);

const navLinks = [
  { label: 'Explore', href: '/search' },
  { label: 'Catalogue', href: '/catalogue' },
  { label: 'Dashboard', href: '/dashboard' },
];

const isActive = (href: string) => route.path.startsWith(href);
</script>

<template>
  <div class="min-h-screen bg-[#F5F5F7] text-foreground">
    <!-- Minimalist Navigation -->
    <nav class="sticky top-0 z-30 bg-[#F5F5F7]/80 backdrop-blur-md border-b border-border/20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <!-- Logo & Brand -->
        <RouterLink to="/" class="flex items-center gap-2 hover:opacity-70 transition-opacity">
          <div class="bg-gradient-to-tr from-primary via-primary/70 to-primary rounded-lg w-8 h-8 flex items-center justify-center text-white font-bold text-sm">
            L
          </div>
          <span class="font-semibold text-lg hidden sm:inline">Localia</span>
        </RouterLink>

        <!-- Desktop Navigation Links -->
        <div class="hidden md:flex items-center gap-8">
          <RouterLink
            v-for="link in navLinks"
            :key="link.href"
            :to="link.href"
            class="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative group"
          >
            {{ link.label }}
            <span
              :class="{
                'absolute bottom-0 left-0 w-full h-0.5 bg-primary transition-opacity': true,
                'opacity-0 group-hover:opacity-100': !isActive(link.href),
                'opacity-100': isActive(link.href),
              }"
            />
          </RouterLink>
        </div>

        <!-- Right Side -->
        <div class="flex items-center gap-3">
          <ToggleTheme />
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
      <div v-if="isMenuOpen" class="md:hidden border-t border-border/20 bg-background/50 backdrop-blur-sm">
        <div class="px-4 py-4 space-y-2">
          <RouterLink
            v-for="link in navLinks"
            :key="link.href"
            :to="link.href"
            class="block px-4 py-2 rounded-lg text-sm font-medium hover:bg-muted transition-colors"
            @click="isMenuOpen = false"
          >
            {{ link.label }}
          </RouterLink>
        </div>
      </div>
    </nav>

    <!-- Main Content Area -->
    <main class="min-h-[calc(100vh-64px)] py-8 px-4 sm:px-6">
      <div class="max-w-7xl mx-auto">
        <!-- Main Container Card -->
        <div class="bg-card border border-border/30 rounded-2xl shadow-sm overflow-hidden">
          <!-- Content Slot -->
          <slot />
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
:deep(.router-link-active) {
  @apply text-primary;
}
</style>
