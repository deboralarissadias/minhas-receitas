<script setup lang="ts">
import { useAuthStore } from '@/stores/authStore'
import DefaultLayout from '@/layouts/DefaultLayout.vue'

const authStore = useAuthStore()
</script>

<template>
  <div v-if="authStore.loading" class="flex min-h-screen items-center justify-center">
    <div class="h-10 w-10 animate-spin rounded-full border-4 border-primary-200 border-t-primary-600" />
  </div>
  <DefaultLayout v-else />
</template>
