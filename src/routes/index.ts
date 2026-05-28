import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router';
import LandingPage from '@/views/LandingPage.vue';
import DashboardPage from '@/views/DashboardPage.vue';
// import SearchPage from '@/views/SearchPage.vue';
import SearchResultPage from '@/views/SearchResultPage.vue';

/**
 * Application Routes
 * Define all routes for the Vue application
 * Organized by feature/view for maintainability
 */

const routes: RouteRecordRaw[] = [
  // Main Pages
  {
    path: '/',
    component: LandingPage,
    name: 'Home',
    meta: {
      title: 'Localia - Discover Local Adventures',
      description: 'Your local gateway to unforgettable experiences',
    },
  },

  // Dashboard
  {
    path: '/dashboard',
    component: DashboardPage,
    name: 'Dashboard',
    meta: {
      title: 'Dashboard - Localia',
      description: 'Your personalized travel dashboard',
    },
  },

  // Refactored Dashboard (Modern Layout)
  {
    path: '/discover',
    component: DashboardPage,
    name: 'Discover',
    meta: {
      title: 'Discover - Localia',
      description: 'Discover amazing places and experiences',
    },
  },

  // Search Pages
  // {
  //   path: '/search',
  //   component: SearchPage,
  //   name: 'Search',
  //   meta: {
  //     title: 'Search - Localia',
  //     description: 'Search for local places and experiences',
  //   },
  // },
  {
    path: '/search-results',
    component: SearchResultPage,
    name: 'SearchResults',
    meta: {
      title: 'Search Results - Localia',
      description: 'Your search results',
    },
  },

  

  // Catch-all for 404
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    } else {
      return { top: 0 };
    }
  },
});

// Update document title based on route meta
router.afterEach((to) => {
  const title = (to.meta.title as string) || 'Localia';
  document.title = title;
});

export default router;