<script setup lang="ts">
import type { Comment } from '@/types'

defineProps<{
  comments: Comment[]
  loading: boolean
}>()

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date)
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase())
    .join('')
}

const colors = [
  'bg-primary-100 text-primary-700',
  'bg-blue-100 text-blue-700',
  'bg-purple-100 text-purple-700',
  'bg-amber-100 text-amber-700',
  'bg-rose-100 text-rose-700',
  'bg-teal-100 text-teal-700',
]

function getColor(name: string): string {
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash)
  }
  return colors[Math.abs(hash) % colors.length]
}
</script>

<template>
  <div>
    <div v-if="loading" class="space-y-4">
      <div v-for="i in 3" :key="i" class="animate-pulse space-y-2 rounded-xl bg-gray-50 p-4">
        <div class="h-3 w-24 rounded bg-gray-200" />
        <div class="h-3 w-full rounded bg-gray-200" />
        <div class="h-3 w-3/4 rounded bg-gray-200" />
      </div>
    </div>

    <div v-else-if="comments.length === 0" class="py-8 text-center text-sm text-gray-400">
      Nenhum comentário ainda. Seja o primeiro a comentar!
    </div>

    <div v-else class="space-y-4">
      <div
        v-for="comment in comments"
        :key="comment.id"
        class="rounded-xl border border-gray-100 bg-gray-50 p-4"
      >
        <div class="mb-2 flex items-center gap-3">
          <span
            class="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold"
            :class="getColor(comment.nome)"
          >
            {{ getInitials(comment.nome) }}
          </span>
          <div>
            <p class="text-sm font-semibold text-gray-800">{{ comment.nome }}</p>
            <p class="text-xs text-gray-400">{{ formatDate(comment.dataCriacao) }}</p>
          </div>
        </div>
        <p class="whitespace-pre-line text-sm leading-relaxed text-gray-600">{{ comment.texto }}</p>
      </div>
    </div>
  </div>
</template>
