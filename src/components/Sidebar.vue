<script setup lang="ts">
import { ref } from 'vue';
import { RouterLink } from 'vue-router';
import { 
  BookOpen, 
  Inbox, 
  Map, 
  DollarSign, 
  Settings, 
  Menu,
  X,
  Hotel,
  Waves,
  UtensilsCrossed
} from 'lucide-vue-next';

const isOpen = ref(true);

const menuItems = [
  { label: 'Jbournal', icon: BookOpen, href: '/dashboard', badge: null },
  { label: 'Inbox', icon: Inbox, href: '/inbox', badge: 33 },
  { label: 'Guides', icon: Map, href: '/guides', badge: null },
  { label: 'Earnings', icon: DollarSign, href: '/earnings', badge: null },
  { label: 'Settings', icon: Settings, href: '/settings', badge: null },
];

const sites = [
  { title: 'Hotels', icon: Hotel },
  { title: 'Beach', icon: Waves },
  { title: 'Restaurants', icon: UtensilsCrossed },
];

function toggleSidebar() {
  isOpen.value = !isOpen.value;
}
</script>

<template>
  <aside
    :class="[
      'bg-card border-r border-border h-screen transition-all duration-300 flex flex-col overflow-hidden',
      isOpen ? 'w-64' : 'w-20'
    ]"
  >
    <!-- Header with Logo and Toggle -->
    <div class="flex items-center justify-between p-4 border-b border-border">
      <RouterLink 
        v-if="isOpen" 
        to="/" 
        class="flex items-center gap-2 hover:opacity-80 transition-opacity"
      >
        <div class="bg-gradient-to-tr from-primary via-primary/70 to-primary rounded-lg w-8 h-8 flex items-center justify-center text-white font-bold text-sm">
          L
        </div>
      </RouterLink>
      <button 
        @click="toggleSidebar" 
        class="text-muted-foreground hover:text-foreground transition-all duration-300 p-2 hover:bg-muted rounded-lg hover:rotate-90"
      >
        <Menu v-if="!isOpen" class="h-5 w-5 transition-transform duration-300" />
        <X v-else class="h-5 w-5 transition-transform duration-300" />
      </button>
    </div>

    <!-- Navigation Menu -->
    <nav class="flex-1 px-3 py-4 overflow-y-auto">
      <ul class="space-y-1">
        <li v-for="item in menuItems" :key="item.href">
          <RouterLink
            :to="item.href"
            class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-all group"
          >
            <component :is="item.icon" class="h-5 w-5 flex-shrink-0" />
            <span v-if="isOpen" class="flex-1 transition-opacity duration-300">{{ item.label }}</span>
            <span 
              v-if="isOpen && item.badge" 
              class="bg-muted text-muted-foreground text-xs px-2 py-0.5 rounded-full transition-opacity duration-300"
            >
              {{ item.badge }}
            </span>
          </RouterLink>
        </li>
      </ul>

      <!-- Recent Articles Section -->
      <div v-if="isOpen" class="mt-8 transition-opacity duration-300">
        <h3 class="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Recent Articles
        </h3>
        <ul class="space-y-2">
          <li v-for="(site, idx) in sites" :key="idx">
            <a 
              href="#" 
              class="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted transition-colors group"
            >
              <div class="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                <component :is="site.icon" class="h-4 w-4 text-primary" />
              </div>
              <span class="text-sm text-muted-foreground group-hover:text-foreground truncate">
                {{ site.title }}
              </span>
            </a>
          </li>
        </ul>
      </div>
    </nav>
  </aside>
</template>

<style scoped>
:deep(.router-link-active) {
  @apply bg-primary/10 text-primary;
}
</style>


