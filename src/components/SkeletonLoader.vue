<script setup lang="ts">
defineProps<{
  count?: number
}>()
</script>

<template>
  <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    <div
      v-for="i in (count ?? 6)"
      :key="i"
      class="animate-pulse rounded-2xl bg-white p-4 shadow-md"
    >
      <div class="mb-4 aspect-video rounded-xl bg-gray-200" />
      <div class="mb-2 h-5 w-3/4 rounded bg-gray-200" />
      <div class="mb-1 h-4 w-1/2 rounded bg-gray-200" />
      <div class="h-4 w-full rounded bg-gray-200" />
    </div>
  </div>
</template>
