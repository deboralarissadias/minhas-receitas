<script setup lang="ts">
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
import ToastMessage from '@/components/ToastMessage.vue'
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <Header />
    <main class="flex-1">
      <router-view />
    </main>
    <Footer />
    <ToastMessage />
  </div>
</template>
