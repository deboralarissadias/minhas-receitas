<script setup lang="ts">
defineProps<{
  categories: string[]
  selected: string
}>()

const emit = defineEmits<{
  select: [category: string]
}>()
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <button
      :class="[
        'rounded-full px-4 py-2 text-sm font-medium transition-all',
        !selected
          ? 'bg-primary-500 text-white shadow-md'
          : 'bg-gray-100 text-gray-600 hover:bg-gray-200',
      ]"
      @click="emit('select', '')"
    >
      Todas
    </button>
    <button
      v-for="cat in categories"
      :key="cat"
      :class="[
        'rounded-full px-4 py-2 text-sm font-medium transition-all',
        selected === cat
          ? 'bg-primary-500 text-white shadow-md'
          : 'bg-gray-100 text-gray-600 hover:bg-gray-200',
      ]"
      @click="emit('select', cat)"
    >
      {{ cat }}
    </button>
  </div>
</template>
