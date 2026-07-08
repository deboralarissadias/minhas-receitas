<template>
  <div class="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
    <h1 class="text-7xl font-bold text-primary-500">404</h1>
    <p class="mt-4 text-lg text-gray-600">Página não encontrada</p>
    <p class="mt-1 text-sm text-gray-400">A página que você procura não existe ou foi removida.</p>
    <router-link
      :to="{ name: 'home' }"
      class="mt-6 inline-flex items-center gap-1 rounded-xl bg-primary-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-primary-600"
    >
      <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
      </svg>
      Voltar para o início
    </router-link>
  </div>
</template>
