# Guide de Navigation et Routes

Documentation pour l'utilisation des routes Vue Router dans le projet Localia.

## Structure des Routes

Les routes sont définies dans `src/routes/index.ts` et organisées par feature/page:

```typescript
- / (Home)               // Page d'accueil - LandingPage
- /search               // Page de recherche - SearchPage  
- /search-results       // Résultats de recherche - SearchResultPage
- /catalogue            // Catalogue - CataloguePage
- /:pathMatch(.*)*      // Catch-all (404) -> redirige vers Home
```

## Utilisation dans les Composants

### 1. RouterLink (Navigation Statique)

Pour les liens simples, utilisez `RouterLink`:

```vue
<script setup lang="ts">
import { RouterLink } from 'vue-router';
</script>

<template>
  <!-- Navigation simple -->
  <RouterLink to="/">Accueil</RouterLink>
  <RouterLink to="/search">Rechercher</RouterLink>
  <RouterLink to="/catalogue">Catalogue</RouterLink>
  <RouterLink to="/search-results">Résultats</RouterLink>
  
  <!-- Avec classes CSS -->
  <RouterLink to="/search" class="btn btn-primary">Rechercher</RouterLink>
  
  <!-- Avec nom de route -->
  <RouterLink :to="{ name: 'Search' }">Rechercher</RouterLink>
  
  <!-- Avec query parameters -->
  <RouterLink :to="{ name: 'SearchResults', query: { q: 'restaurant', category: 'hotel' } }">
    Voir les résultats
  </RouterLink>
</template>
```

### 2. router.push (Navigation Programmatique)

Pour une navigation conditionnelle ou avec logique:

```vue
<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();

// Navigation simple
const goToSearch = () => {
  router.push('/search');
};

// Navigation avec nom de route
const goToHome = () => {
  router.push({ name: 'Home' });
};

// Navigation avec query parameters (exemple: après une recherche)
const handleSearch = (query: string, category: string) => {
  router.push({
    name: 'SearchResults',
    query: {
      q: query,
      category: category,
    },
  });
};

// Navigation avec état (params non affichés dans l'URL)
const navigateWithState = () => {
  router.push({
    name: 'SearchResults',
    params: { /* données internes */ },
    query: { q: 'restaurant' },
  });
};
</script>

<template>
  <button @click="goToSearch">Aller à la recherche</button>
  <button @click="handleSearch('hôtel', 'hotel')">Chercher des hôtels</button>
</template>
```

## Meta Tags pour le SEO

Chaque route inclut des meta tags pour le SEO:

```typescript
{
  path: '/search',
  component: SearchPage,
  name: 'Search',
  meta: {
    title: 'Search - Localia',
    description: 'Search for local places and experiences',
  },
}
```

Le titre est automatiquement mis à jour via le hook `afterEach`:

```typescript
router.afterEach((to) => {
  const title = (to.meta.title as string) || 'Localia';
  document.title = title;
});
```

## Exemples Pratiques

### Exemple 1: Composant Navbar

Utilisé dans [src/components/Navbar.vue](../../components/Navbar.vue):

```typescript
const routeList: RouteProps[] = [
  {
    href: "/",
    label: "Testimonials",
  },
  {
    href: "/search",
    label: "Explore",
    isInternal: true,  // Utilise RouterLink
  },
  {
    href: "#contact",
    label: "Contact",  // Lien interne de page
  },
];
```

Template:
```vue
<Button
  v-for="{ href, label, isInternal } in routeList"
  :key="label"
  as-child
  variant="ghost"
>
  <RouterLink
    v-if="isInternal"
    :to="href"
  >
    {{ label }}
  </RouterLink>
  <a
    v-else
    :href="href"
  >
    {{ label }}
  </a>
</Button>
```

### Exemple 2: Composant Hero

Utilisé dans [src/components/Hero.vue](../../components/Hero.vue):

```vue
<template>
  <!-- Bouton Get Started vers /search -->
  <RouterLink to="/search">
    <Button class="w-5/6 md:w-1/4 font-bold group/arrow">
      Get Started
      <ArrowRight class="size-5 ml-2 group-hover/arrow:translate-x-1 transition-transform" />
    </Button>
  </RouterLink>

  <!-- Bouton vers /catalogue -->
  <Button as-child variant="secondary" class="w-5/6 md:w-1/4 font-bold">
    <RouterLink to="/catalogue">Explore for more</RouterLink>
  </Button>
</template>
```

### Exemple 3: Composant SearchPage

Utilisé dans [src/views/SearchPage.vue](../../views/SearchPage.vue):

```typescript
const handleSearch = () => {
  if (searchQuery.value && selectedCategory.value) {
    router.push({
      name: 'SearchResults',
      query: {
        q: searchQuery.value,
        category: selectedCategory.value,
      },
    });
  }
};
```

## Scroll Behavior

Lors de la navigation, le scroll se positionne au top de la page:

```typescript
scrollBehavior(to, from, savedPosition) {
  if (savedPosition) {
    return savedPosition;  // Revenir à la position précédente si "back"
  } else {
    return { top: 0 };     // Sinon, aller au top
  }
}
```

## Accès à la Route Actuelle

```vue
<script setup lang="ts">
import { useRoute } from 'vue-router';

const route = useRoute();

// Nom de la route actuelle
console.log(route.name);  // 'SearchResults'

// Chemin actuel
console.log(route.path);  // '/search-results'

// Query parameters
console.log(route.query.q);        // 'restaurant'
console.log(route.query.category); // 'hotel'
</script>

<template>
  <div>
    <p>Vous êtes sur la page: {{ route.name }}</p>
    <p v-if="route.query.q">Recherche: {{ route.query.q }}</p>
  </div>
</template>
```

## Navigation avec Confirmation

```vue
<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();

const navigateWithConfirm = async (routeName: string) => {
  const confirmed = confirm('Êtes-vous sûr de vouloir naviguer ?');
  if (confirmed) {
    router.push({ name: routeName });
  }
};
</script>
```

## Bonnes Pratiques

1. **Utilisez les noms de routes** plutôt que les chemins pour une meilleure maintenabilité:
   ```typescript
   ✅ router.push({ name: 'Search' })
   ❌ router.push('/search')
   ```

2. **Utilisez RouterLink** pour les navigations statiques:
   ```typescript
   ✅ <RouterLink to="/search">Rechercher</RouterLink>
   ❌ <a href="/search" @click="router.push('/search')">Rechercher</a>
   ```

3. **Utilisez router.push** pour les navigations conditionnelles:
   ```typescript
   ✅ if (formIsValid) { router.push({ name: 'Search' }) }
   ❌ v-if="formIsValid" pour afficher/cacher des RouterLink
   ```

4. **Passez les données via query parameters** pour les filtres/recherches:
   ```typescript
   ✅ { name: 'SearchResults', query: { q: 'restaurant' } }
   ❌ Global state pour les termes de recherche
   ```

5. **Gardez les URLs propres** - n'utilisez que les query parameters nécessaires

## Intégration avec l'API

Lors de la navigation vers `/search-results`, récupérez les données de l'API:

```typescript
import { useRoute } from 'vue-router';
import { useApi } from '@/composables/useApi';

const route = useRoute();
const { search } = useApi();

onMounted(async () => {
  const q = route.query.q as string;
  const category = route.query.category as string;
  
  const results = await search.getSearchResults(q, category);
  // Afficher les résultats
});
```

## Dépannage

### RouterLink ne navigue pas
- Vérifiez que le composant est importé: `import { RouterLink } from 'vue-router'`
- Vérifiez que l'attribut `to` est correct

### router.push ne fonctionne pas
- Vérifiez que `useRouter()` est appelé dans `<script setup>`
- Assurez-vous que la route existe dans `src/routes/index.ts`

### Query parameters perdus lors de la navigation
- Utilisez l'objet complet: `{ name: 'Route', query: { param: value } }`
- Ne modifiez pas directement `window.location.href`

## Migration Futures

Pour ajouter de nouvelles routes:

1. Créez la page dans `src/views/`
2. Ajoutez la route dans `src/routes/index.ts` avec meta tags
3. Utilisez `RouterLink` ou `router.push` pour naviguer vers la route
