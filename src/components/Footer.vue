<template>
  <footer class="mt-auto border-t border-gray-200 bg-white py-6">
    <div class="mx-auto max-w-6xl px-4 text-center text-sm text-gray-400 sm:px-6">
      <div class="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
        <span>&copy; {{ new Date().getFullYear() }} Minhas Receitas. Todos os direitos reservados.</span>
        <span class="hidden text-gray-300 sm:inline">·</span>
        <router-link
          :to="{ name: 'privacy-policy' }"
          class="transition-colors hover:text-primary-500"
        >
          Política de Privacidade
        </router-link>
      </div>
    </div>
  </footer>
</template>
