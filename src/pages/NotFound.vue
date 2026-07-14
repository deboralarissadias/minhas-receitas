<template>
  <div class="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
    <div class="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-primary-50">
      <svg class="h-12 w-12 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
      </svg>
    </div>

    <h1 class="text-6xl font-bold text-gray-800 sm:text-7xl">404</h1>
    <p class="mt-4 text-lg font-medium text-gray-600">Página não encontrada</p>
    <p class="mt-1 max-w-sm text-sm text-gray-400">
      O endereço que você acessou não existe ou foi movido para outro local.
    </p>

    <div class="mt-8 flex flex-col gap-3 sm:flex-row">
      <router-link
        :to="{ name: 'home' }"
        class="inline-flex items-center gap-1 rounded-xl bg-primary-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-primary-600"
      >
        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
        Voltar para o início
      </router-link>
      <button
        class="inline-flex items-center gap-1 rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-600 shadow-sm transition-all hover:bg-gray-50"
        @click="goBack"
      >
        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
        Voltar à página anterior
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

function goBack() {
  if (window.history.length > 1) {
    router.back()
  } else {
    router.push({ name: 'home' })
  }
}
</script>
