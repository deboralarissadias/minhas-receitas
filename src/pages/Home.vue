<script setup lang="ts">
import { onMounted, watch } from 'vue'
import { useRecipeStore } from '@/stores/recipeStore'
import RecipeCard from '@/components/RecipeCard.vue'
import SearchBar from '@/components/SearchBar.vue'
import CategoryFilter from '@/components/CategoryFilter.vue'
import SkeletonLoader from '@/components/SkeletonLoader.vue'

const recipeStore = useRecipeStore()

onMounted(() => {
  if (recipeStore.recipes.length === 0) {
    recipeStore.fetchRecipes()
  }
})

watch(
  () => recipeStore.recipes.length,
  () => {
    if (recipeStore.recipes.length === 0) {
      recipeStore.fetchRecipes()
    }
  },
)
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-8 sm:px-6">
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-gray-800 sm:text-3xl">Descubra receitas incríveis</h1>
      <p class="mt-1 text-gray-500">Encontre a receita perfeita para qualquer ocasião.</p>
    </div>

    <div class="mb-8 flex flex-col gap-4 sm:flex-row">
      <div class="sm:w-72">
        <SearchBar v-model="recipeStore.searchQuery" />
      </div>
      <div class="flex-1">
        <CategoryFilter
          :categories="recipeStore.categories"
          :selected="recipeStore.selectedCategory"
          @select="recipeStore.setSelectedCategory"
        />
      </div>
    </div>

    <SkeletonLoader v-if="recipeStore.loading && recipeStore.recipes.length === 0" />

    <div
      v-else-if="recipeStore.filteredRecipes.length === 0"
      class="flex flex-col items-center justify-center py-20 text-gray-400"
    >
      <svg class="mb-3 h-16 w-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
      <p class="text-lg font-medium">Nenhuma receita encontrada</p>
      <p class="text-sm">Tente alterar os filtros ou busque por outro nome.</p>
    </div>

    <div
      v-else
      class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      <RecipeCard
        v-for="recipe in recipeStore.filteredRecipes"
        :key="recipe.id"
        :recipe="recipe"
      />
    </div>
  </div>
</template>
