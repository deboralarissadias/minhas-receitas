import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Recipe, RecipeFormData } from '@/types'
import * as recipeService from '@/services/recipeService'

export const useRecipeStore = defineStore('recipe', () => {
  const recipes = ref<Recipe[]>([])
  const selectedRecipe = ref<Recipe | null>(null)
  const loading = ref(false)
  const searchQuery = ref('')
  const selectedCategory = ref('')

  const categories = computed(() => {
    const set = new Set(recipes.value.map((r) => r.categoria).filter(Boolean))
    return Array.from(set).sort()
  })

  const filteredRecipes = computed(() => {
    return recipes.value.filter((recipe) => {
      const matchName = recipe.nome
        .toLowerCase()
        .includes(searchQuery.value.toLowerCase())
      const matchCategory =
        !selectedCategory.value || recipe.categoria === selectedCategory.value
      return matchName && matchCategory
    })
  })

  async function fetchRecipes() {
    loading.value = true
    try {
      recipes.value = await recipeService.getRecipes()
    } finally {
      loading.value = false
    }
  }

  async function fetchRecipeById(id: string) {
    loading.value = true
    try {
      selectedRecipe.value = await recipeService.getRecipeById(id)
    } finally {
      loading.value = false
    }
  }

  async function addRecipe(data: RecipeFormData) {
    await recipeService.createRecipe(data)
    await fetchRecipes()
  }

  async function editRecipe(id: string, data: RecipeFormData) {
    await recipeService.updateRecipe(id, data)
    await fetchRecipes()
  }

  async function removeRecipe(id: string) {
    await recipeService.deleteRecipe(id)
    await fetchRecipes()
  }

  function setSearchQuery(query: string) {
    searchQuery.value = query
  }

  function setSelectedCategory(category: string) {
    selectedCategory.value = category
  }

  return {
    recipes,
    selectedRecipe,
    loading,
    searchQuery,
    selectedCategory,
    categories,
    filteredRecipes,
    fetchRecipes,
    fetchRecipeById,
    addRecipe,
    editRecipe,
    removeRecipe,
    setSearchQuery,
    setSelectedCategory,
  }
})
