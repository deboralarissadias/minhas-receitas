<script setup lang="ts">
defineProps<{
  fullScreen?: boolean
}>()
</script>

<template>
  <div
    :class="[
      'flex items-center justify-center',
      fullScreen ? 'fixed inset-0 bg-white/80 z-50' : 'py-12',
    ]"
  >
    <div class="flex flex-col items-center gap-3">
      <div class="h-10 w-10 animate-spin rounded-full border-4 border-primary-200 border-t-primary-600" />
      <p class="text-sm text-gray-500">Carregando...</p>
    </div>
  </div>
</template>
