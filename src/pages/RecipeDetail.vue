<script setup lang="ts">
import { onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useRecipeStore } from '@/stores/recipeStore'
import { formatMinutes } from '@/utils/helpers'
import Loading from '@/components/Loading.vue'

const route = useRoute()
const recipeStore = useRecipeStore()

onMounted(() => {
  recipeStore.fetchRecipeById(route.params.id as string)
})

watch(
  () => route.params.id,
  (newId) => {
    if (newId) recipeStore.fetchRecipeById(newId as string)
  },
)
</script>

<template>
  <div class="mx-auto max-w-4xl px-4 py-8 sm:px-6">
    <Loading v-if="recipeStore.loading && !recipeStore.selectedRecipe" />

    <div v-else-if="!recipeStore.selectedRecipe" class="py-20 text-center text-gray-400">
      <p class="text-lg font-medium">Receita não encontrada</p>
      <router-link
        :to="{ name: 'home' }"
        class="mt-2 inline-block text-sm text-primary-600 hover:underline"
      >
        Voltar para o início
      </router-link>
    </div>

    <article v-else class="space-y-8">
      <router-link
        :to="{ name: 'home' }"
        class="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-primary-600"
      >
        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
        Voltar
      </router-link>

      <div class="overflow-hidden rounded-2xl bg-white shadow-lg">
        <div class="aspect-video overflow-hidden bg-gray-100">
          <img
            v-if="recipeStore.selectedRecipe.imagemUrl"
            :src="recipeStore.selectedRecipe.imagemUrl"
            :alt="recipeStore.selectedRecipe.nome"
            class="h-full w-full object-cover"
          />
          <div
            v-else
            class="flex h-full items-center justify-center text-gray-300"
          >
            <svg class="h-20 w-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        </div>

        <div class="p-6 sm:p-8">
          <div class="mb-6">
            <span class="mb-2 inline-block rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold text-primary-700">
              {{ recipeStore.selectedRecipe.categoria }}
            </span>
            <h1 class="text-2xl font-bold text-gray-800 sm:text-3xl">
              {{ recipeStore.selectedRecipe.nome }}
            </h1>
            <p class="mt-2 text-gray-500">
              {{ recipeStore.selectedRecipe.descricao }}
            </p>
          </div>

          <div class="mb-8 flex flex-wrap gap-6 border-b border-t border-gray-100 py-4">
            <div class="flex items-center gap-2 text-sm text-gray-600">
              <svg class="h-5 w-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span class="font-medium">{{ formatMinutes(recipeStore.selectedRecipe.tempoPreparo) }}</span>
            </div>
            <div class="flex items-center gap-2 text-sm text-gray-600">
              <svg class="h-5 w-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span class="font-medium">{{ recipeStore.selectedRecipe.porcoes }} porções</span>
            </div>
          </div>

          <section class="mb-8">
            <h2 class="mb-4 text-lg font-bold text-gray-800">Ingredientes</h2>
            <ul class="space-y-2">
              <li
                v-for="(ingrediente, index) in recipeStore.selectedRecipe.ingredientes"
                :key="index"
                class="flex items-start gap-3 text-sm text-gray-700"
              >
                <span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary-400" />
                {{ ingrediente }}
              </li>
            </ul>
          </section>

          <section>
            <h2 class="mb-4 text-lg font-bold text-gray-800">Modo de preparo</h2>
            <ol class="space-y-4">
              <li
                v-for="(passo, index) in recipeStore.selectedRecipe.modoPreparo"
                :key="index"
                class="flex gap-4"
              >
                <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-100 text-xs font-bold text-primary-700">
                  {{ index + 1 }}
                </span>
                <p class="pt-0.5 text-sm leading-relaxed text-gray-700">
                  {{ passo }}
                </p>
              </li>
            </ol>
          </section>
        </div>
      </div>
    </article>
  </div>
</template>
