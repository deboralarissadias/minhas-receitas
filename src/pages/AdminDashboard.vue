<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useRecipeStore } from '@/stores/recipeStore'
import { useAuthStore } from '@/stores/authStore'
import { useToast } from '@/composables/useToast'
import { formatMinutes } from '@/utils/helpers'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import Loading from '@/components/Loading.vue'
import type { Recipe } from '@/types'

const router = useRouter()
const recipeStore = useRecipeStore()
const authStore = useAuthStore()
const toast = useToast()

const deletingRecipe = ref<Recipe | null>(null)
const deleting = ref(false)

onMounted(() => {
  recipeStore.fetchRecipes()
})

function handleEdit(recipe: Recipe) {
  router.push({ name: 'admin-edit-recipe', params: { id: recipe.id } })
}

function confirmDelete(recipe: Recipe) {
  deletingRecipe.value = recipe
}

async function handleDelete() {
  if (!deletingRecipe.value?.id) return
  deleting.value = true
  try {
    await recipeStore.removeRecipe(deletingRecipe.value.id)
    toast.success('Receita excluída com sucesso!')
  } catch {
    toast.error('Erro ao excluir receita.')
  } finally {
    deleting.value = false
    deletingRecipe.value = null
  }
}

async function handleLogout() {
  await authStore.logout()
  router.push({ name: 'admin-login' })
}
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-8 sm:px-6">
    <div class="mb-8 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-800">Painel Administrativo</h1>
        <p class="text-sm text-gray-500">Gerencie suas receitas</p>
      </div>
      <div class="flex items-center gap-3">
        <router-link
          :to="{ name: 'admin-new-recipe' }"
          class="inline-flex items-center gap-1 rounded-xl bg-primary-500 px-4 py-2 text-sm font-semibold text-white shadow-md transition-all hover:bg-primary-600"
        >
          <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
          Nova receita
        </router-link>
        <button
          class="rounded-lg px-3 py-2 text-sm font-medium text-gray-500 transition-colors hover:bg-gray-100"
          @click="handleLogout"
        >
          Sair
        </button>
      </div>
    </div>

    <Loading v-if="recipeStore.loading && recipeStore.recipes.length === 0" />

    <div
      v-else-if="recipeStore.recipes.length === 0"
      class="flex flex-col items-center justify-center py-20 text-gray-400"
    >
      <svg class="mb-3 h-16 w-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
      <p class="text-lg font-medium">Nenhuma receita cadastrada</p>
      <p class="text-sm">Clique em "Nova receita" para começar.</p>
    </div>

    <div v-else class="overflow-hidden rounded-2xl bg-white shadow-md">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="border-b border-gray-100 bg-gray-50">
            <tr>
              <th class="px-4 py-3 font-semibold text-gray-600">Nome</th>
              <th class="hidden px-4 py-3 font-semibold text-gray-600 sm:table-cell">Categoria</th>
              <th class="hidden px-4 py-3 font-semibold text-gray-600 md:table-cell">Tempo</th>
              <th class="px-4 py-3 font-semibold text-gray-600">Ações</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50">
            <tr
              v-for="recipe in recipeStore.recipes"
              :key="recipe.id"
              class="transition-colors hover:bg-gray-50"
            >
              <td class="px-4 py-3 font-medium text-gray-800">
                {{ recipe.nome }}
              </td>
              <td class="hidden px-4 py-3 text-gray-500 sm:table-cell">
                {{ recipe.categoria }}
              </td>
              <td class="hidden px-4 py-3 text-gray-500 md:table-cell">
                {{ formatMinutes(recipe.tempoPreparo) }}
              </td>
              <td class="px-4 py-3">
                <div class="flex items-center gap-2">
                  <button
                    class="rounded-lg px-3 py-1.5 text-xs font-medium text-primary-600 transition-colors hover:bg-primary-50"
                    @click="handleEdit(recipe)"
                  >
                    Editar
                  </button>
                  <button
                    class="rounded-lg px-3 py-1.5 text-xs font-medium text-red-500 transition-colors hover:bg-red-50"
                    @click="confirmDelete(recipe)"
                  >
                    Excluir
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <ConfirmDialog
      :visible="!!deletingRecipe"
      title="Excluir receita"
      :message='`Tem certeza que deseja excluir "${deletingRecipe?.nome}"? Esta ação não pode ser desfeita.`'
      confirm-text="Excluir"
      :loading="deleting"
      @confirm="handleDelete"
      @cancel="deletingRecipe = null"
    />
  </div>
</template>
