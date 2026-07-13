<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useRecipeStore } from '@/stores/recipeStore'
import { useToast } from '@/composables/useToast'
import RecipeForm from '@/components/RecipeForm.vue'
import Loading from '@/components/Loading.vue'
import type { RecipeFormData } from '@/types'

const route = useRoute()
const router = useRouter()
const recipeStore = useRecipeStore()
const toast = useToast()

const isEditing = ref(false)
const loadingData = ref(false)

onMounted(async () => {
  if (route.params.id) {
    isEditing.value = true
    loadingData.value = true
    await recipeStore.fetchRecipeById(route.params.id as string)
    loadingData.value = false
  }
})

function getInitialData(): RecipeFormData | null {
  if (!isEditing.value || !recipeStore.selectedRecipe) return null
  const r = recipeStore.selectedRecipe
  return {
    nome: r.nome,
    categoria: r.categoria,
    descricao: r.descricao,
    ingredientes: r.ingredientes,
    modoPreparo: r.modoPreparo,
    tempoPreparo: r.tempoPreparo,
    porcoes: r.porcoes,
    imagemUrl: r.imagemUrl,
    videoUrl: r.videoUrl,
  }
}

async function handleSubmit(data: RecipeFormData) {
  try {
    if (isEditing.value && route.params.id) {
      await recipeStore.editRecipe(route.params.id as string, data)
      toast.success('Receita atualizada com sucesso!')
    } else {
      await recipeStore.addRecipe(data)
      toast.success('Receita criada com sucesso!')
    }
    router.push({ name: 'admin-dashboard' })
  } catch {
    toast.error('Erro ao salvar receita.')
  }
}
</script>

<template>
  <div class="mx-auto max-w-3xl px-4 py-8 sm:px-6">
    <div class="mb-6">
      <router-link
        :to="{ name: 'admin-dashboard' }"
        class="mb-4 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-primary-600"
      >
        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
        Voltar
      </router-link>
      <h1 class="text-2xl font-bold text-gray-800">
        {{ isEditing ? 'Editar receita' : 'Nova receita' }}
      </h1>
    </div>

    <Loading v-if="loadingData" />

    <div v-else class="rounded-2xl bg-white p-6 shadow-md sm:p-8">
      <RecipeForm
        :initial-data="getInitialData()"
        :submit-label="isEditing ? 'Atualizar' : 'Criar receita'"
        @submit="handleSubmit"
      />
    </div>
  </div>
</template>
