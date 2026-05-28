<script setup lang="ts">
import { computed } from 'vue';
import { TrendingUp, TrendingDown } from 'lucide-vue-next';

interface Props {
  title: string;
  value: string | number;
  change?: number; // Percentage change (positive or negative)
  subtitle?: string;
}

const props = defineProps<Props>();

const isPositive = computed(() => (props.change ?? 0) >= 0);
const changeText = computed(() => {
  if (!props.change) return '';
  const sign = isPositive.value ? '+' : '';
  return `${sign}${props.change}%`;
});
</script>

<template>
  <div class="bg-card border border-border rounded-xl p-6 hover:shadow-md transition-shadow">
    <!-- Title -->
    <h3 class="text-sm font-medium text-muted-foreground mb-2">
      {{ title }}
    </h3>

    <!-- Value and Change -->
    <div class="flex items-end justify-between">
      <div class="flex-1">
        <div class="text-3xl font-bold text-foreground mb-1">
          {{ value }}
        </div>
        <p v-if="subtitle" class="text-xs text-muted-foreground">
          {{ subtitle }}
        </p>
      </div>

      <!-- Percentage Change Indicator -->
      <div 
        v-if="change !== undefined"
        :class="[
          'flex items-center gap-1 px-2 py-1 rounded-md text-xs font-semibold',
          isPositive 
            ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
            : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
        ]"
      >
        <TrendingUp v-if="isPositive" class="h-3 w-3" />
        <TrendingDown v-else class="h-3 w-3" />
        <span>{{ changeText }}</span>
      </div>
    </div>
  </div>
</template>
