<script setup>
import { ref, computed, onMounted } from "vue";
import Navbar from "@/components/Navbar.vue";
import Footer from "@/components/Footer.vue";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Star, MapPin, Users } from "lucide-vue-next";

import useApi from "@/composables/useApi";

const { places: placeService } = useApi();

const places = ref([]);
const selectedCategory = ref("Tous");
const loading = ref(false);
const error = ref(null);

const categories = [
  "Tous",
  "Restaurant",
  "Café",
  "Boutique",
  "Hôtel",
  "Attraction",
  "Service",
];

// Fetch places from API
onMounted(async () => {
  loading.value = true;
  try {
    const response = await placeService.getAllPlaces();
    places.value = response.data || response;
  } catch (err) {
    console.error("Erreur lors du chargement des places:", err);
    error.value = "Impossible de charger les places";
  } finally {
    loading.value = false;
  }
});

const filteredSites = computed(() => {
  if (selectedCategory.value === "Tous") {
    return places.value;
  }
  return places.value.filter((site) => site.category === selectedCategory.value);
});
</script>

<template>
  <Navbar />

  <!-- Hero Section -->
  <section class="container py-16 sm:py-24">
    <div class="text-center mb-12">
      <Badge
          variant="outline"
          class="text-sm py-2 text-primary border-primary my-2 rounded-sm"
        >
          <span>Catalogue</span>
        </Badge>
      <h1 class="text-3xl md:text-5xl text-center font-bold mb-4">
        Découvrez Les Meilleurs Sites
      </h1>
      <p class="md:w-2/3 mx-auto text-xl text-center text-muted-foreground">
        Explorez notre sélection curatée de restaurants, boutiques, hôtels et
        attractions locales. Trouvez exactement ce que vous cherchez.
      </p>
    </div>
  </section>

  <!-- Filter Section -->
  <section class="container mb-12">
    <div class="flex flex-wrap gap-2 justify-center">
      <Button
        v-for="category in categories"
        :key="category"
        @click="selectedCategory = category"
        :variant="selectedCategory === category ? 'default' : 'outline'"
        class="rou           ded-full"
      >
        {{ category }}
      </Button>
    </div>
  </section>

  <!-- Catalogue Grid -->
  <section class="container pb-24 sm:pb-32">
    <!-- Loading State -->
    <div v-if="loading" class="text-center py-12">
      <p class="text-lg text-muted-foreground">Chargement des places...</p>
    </div>

    <!-- Error State -->
    <div v-if="error && !loading" class="text-center py-12">
      <p class="text-lg text-red-500">{{ error }}</p>
      <Button @click="$router.go(0)" class="mt-4">Réessayer</Button>
    </div>

    <!-- Featured Sites -->
    <div v-if="!loading && !error && selectedCategory === 'Tous'" class="mb-16">
      <h3 class="text-2xl font-bold mb-6">En Vedette</h3>
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="site in places.filter((s) => s.featured)"
          :key="site.id"
        >
          <Card class="overflow-hidden hover:shadow-lg transition-shadow h-full">
            <div class="relative">
              <img
                :src="site.image"
                :alt="site.name"
                class="w-full h-48 object-cover"
              />
              <Badge
                class="absolute top-3 right-3 bg-primary"
                v-if="site.featured"
              >
                En Vedette
              </Badge>
            </div>

            <CardHeader class="pb-3">
              <div class="flex items-start justify-between gap-3">
                <div>
                  <CardTitle class="text-lg">{{ site.name }}</CardTitle>
                  <div class="flex items-center gap-1 mt-1 text-sm text-muted-foreground">
                    <MapPin class="w-4 h-4" />
                    {{ site.location }}
                  </div>
                </div>
                <span class="text-2xl">{{ site.avatar }}</span>
              </div>
            </CardHeader>

            <CardContent class="pb-4">
              <CardDescription class="mb-4">
                {{ site.description }}
              </CardDescription>

              <!-- Rating -->
              <div class="flex items-center gap-2 mb-4">
                <div class="flex items-center">
                  <Star class="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span class="ml-1 font-semibold">{{ site.rating }}</span>
                </div>
                <span class="text-sm text-muted-foreground">
                  ({{ site.reviews }} avis)
                </span>
              </div>

              <!-- Stats -->
              <div class="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                <div class="flex items-center gap-1">
                  <Users class="w-4 h-4" />
                  {{ site.visitors.toLocaleString() }} visites
                </div>
              </div>

              <!-- Tags -->
              <div class="flex flex-wrap gap-2 mb-4">
                <Badge
                  v-for="tag in site.tags"
                  :key="tag"
                  variant="secondary"
                  class="text-xs"
                >
                  {{ tag }}
                </Badge>
              </div>

              <!-- CTA -->
              <Button class="w-full">Voir Plus</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>

    <!-- All Sites -->
    <div v-if="!loading && !error">
      <h3 v-if="selectedCategory === 'Tous'" class="text-2xl font-bold mb-6">
        Tous Les Sites
      </h3>
      <div
        v-if="filteredSites.length > 0"
        class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <div
          v-for="site in filteredSites"
          :key="site.id"
        >
          <Card class="overflow-hidden hover:shadow-lg transition-shadow h-full">
            <div class="relative">
              <img
                :src="site.image"
                :alt="site.name"
                class="w-full h-48 object-cover"
              />
              <Badge class="absolute top-3 right-3 bg-primary/80 backdrop-blur">
                {{ site.category }}
              </Badge>
            </div>

            <CardHeader class="pb-3">
              <div class="flex items-start justify-between gap-3">
                <div>
                  <CardTitle class="text-lg">{{ site.name }}</CardTitle>
                  <div class="flex items-center gap-1 mt-1 text-sm text-muted-foreground">
                    <MapPin class="w-4 h-4" />
                    {{ site.location }}
                  </div>
                </div>
                <span class="text-2xl">{{ site.avatar }}</span>
              </div>
            </CardHeader>

            <CardContent class="pb-4">
              <CardDescription class="mb-4 line-clamp-2">
                {{ site.description }}
              </CardDescription>

              <!-- Rating -->
              <div class="flex items-center gap-2 mb-4">
                <div class="flex items-center">
                  <Star class="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span class="ml-1 font-semibold">{{ site.rating }}</span>
                </div>
                <span class="text-sm text-muted-foreground">
                  ({{ site.reviews }} avis)
                </span>
              </div>

              <!-- Stats -->
              <div class="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                <div class="flex items-center gap-1">
                  <Users class="w-4 h-4" />
                  {{ (site.visitors / 1000).toFixed(1) }}k visites
                </div>
              </div>

              <!-- Tags -->
              <div class="flex flex-wrap gap-2 mb-4">
                <Badge
                  v-for="tag in site.tags.slice(0, 2)"
                  :key="tag"
                  variant="secondary"
                  class="text-xs"
                >
                  {{ tag }}
                </Badge>
                <Badge
                  v-if="site.tags.length > 2"
                  variant="secondary"
                  class="text-xs"
                >
                  +{{ site.tags.length - 2 }}
                </Badge>
              </div>

              <!-- CTA -->
              <Button class="w-full">Voir Plus</Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <!-- Empty State -->
      <div
        v-else
        class="text-center py-12"
      >
        <p class="text-lg text-muted-foreground">
          Aucun site trouvé dans cette catégorie.
        </p>
      </div>
    </div>
  </section>

  <Footer />
</template>

<style scoped></style>

