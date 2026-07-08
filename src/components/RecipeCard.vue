<script setup lang="ts">
import type { Recipe } from '@/types'
import { formatMinutes } from '@/utils/helpers'

defineProps<{
  recipe: Recipe
}>()
</script>

<template>
  <div
    class="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
  >
    <div class="relative aspect-video overflow-hidden bg-gray-100">
      <img
        v-if="recipe.imagemUrl"
        :src="recipe.imagemUrl"
        :alt="recipe.nome"
        class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div v-else class="flex h-full items-center justify-center text-gray-400">
        <svg class="h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </div>
      <span class="absolute right-2 top-2 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-primary-700 shadow">
        {{ recipe.categoria }}
      </span>
    </div>

    <div class="flex flex-1 flex-col gap-2 p-4">
      <h3 class="line-clamp-2 text-lg font-bold text-gray-800">
        {{ recipe.nome }}
      </h3>

      <div class="flex items-center gap-4 text-sm text-gray-500">
        <span class="flex items-center gap-1">
          <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {{ formatMinutes(recipe.tempoPreparo) }}
        </span>
        <span class="flex items-center gap-1">
          <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {{ recipe.porcoes }} porções
        </span>
      </div>

      <p class="line-clamp-2 mt-1 text-sm text-gray-500">
        {{ recipe.descricao }}
      </p>

      <div class="mt-auto pt-3">
        <router-link
          :to="{ name: 'recipe-detail', params: { id: recipe.id } }"
          class="inline-flex w-full items-center justify-center gap-1 rounded-xl bg-primary-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-600"
        >
          Ver receita
          <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </router-link>
      </div>
    </div>
  </div>
</template>
