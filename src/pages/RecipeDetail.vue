<script setup lang="ts">
import { onMounted, ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useRecipeStore } from '@/stores/recipeStore'
import { useCommentStore } from '@/stores/commentStore'
import { useToast } from '@/composables/useToast'
import { formatMinutes, scaleIngredients, parseVideoUrl } from '@/utils/helpers'
import Loading from '@/components/Loading.vue'
import CommentForm from '@/components/CommentForm.vue'
import CommentList from '@/components/CommentList.vue'

const route = useRoute()
const recipeStore = useRecipeStore()
const commentStore = useCommentStore()
const toast = useToast()
const currentPortions = ref(0)

onMounted(() => {
  const id = route.params.id as string
  recipeStore.fetchRecipeById(id)
  commentStore.fetchApprovedComments(id)
})

watch(
  () => route.params.id,
  (newId) => {
    if (newId) {
      recipeStore.fetchRecipeById(newId as string)
      commentStore.fetchApprovedComments(newId as string)
    }
  },
)

watch(
  () => recipeStore.selectedRecipe,
  (recipe) => {
    if (recipe) currentPortions.value = recipe.porcoes
  },
  { immediate: true },
)

const isScaled = computed(() => {
  return recipeStore.selectedRecipe && currentPortions.value !== recipeStore.selectedRecipe.porcoes
})

const scaledIngredients = computed(() => {
  if (!recipeStore.selectedRecipe) return []
  return scaleIngredients(
    recipeStore.selectedRecipe.ingredientes,
    recipeStore.selectedRecipe.porcoes,
    currentPortions.value,
  )
})

const parsedVideo = computed(() => {
  if (!recipeStore.selectedRecipe?.videoUrl) return null
  return parseVideoUrl(recipeStore.selectedRecipe.videoUrl)
})

async function shareRecipe() {
  const url = window.location.href
  if (navigator.share) {
    try {
      await navigator.share({
        title: recipeStore.selectedRecipe!.nome,
        text: recipeStore.selectedRecipe!.descricao,
        url,
      })
    } catch {
      // usuário cancelou
    }
  } else {
    try {
      await navigator.clipboard.writeText(url)
      toast.success('Link copiado!')
    } catch {
      toast.error('Não foi possível copiar o link')
    }
  }
}
</script>

<template>
  <div class="mx-auto max-w-4xl px-4 py-8 sm:px-6">
    <Loading v-if="recipeStore.loading && !recipeStore.selectedRecipe" />

    <div v-else-if="!recipeStore.selectedRecipe" class="py-20 text-center text-gray-400">
      <p class="text-lg font-medium">Receita não encontrada</p>
      <router-link
        :to="{ name: 'home' }"
        class="mt-2 inline-block text-sm text-primary-600 hover:underline"
      >
        Voltar para o início
      </router-link>
    </div>

    <article v-else class="space-y-8">
      <div class="flex items-center justify-between">
        <router-link
          :to="{ name: 'home' }"
          class="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-primary-600"
        >
          <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
          Voltar
        </router-link>
        <button
          type="button"
          class="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-primary-600"
          @click="shareRecipe"
        >
          <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
          </svg>
          Compartilhar
        </button>
      </div>

      <div class="overflow-hidden rounded-2xl bg-white shadow-lg">
        <div class="aspect-video overflow-hidden bg-gray-100">
          <img
            v-if="recipeStore.selectedRecipe.imagemUrl"
            :src="recipeStore.selectedRecipe.imagemUrl"
            :alt="recipeStore.selectedRecipe.nome"
            class="h-full w-full object-cover"
          />
          <div
            v-else
            class="flex h-full items-center justify-center text-gray-300"
          >
            <svg class="h-20 w-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        </div>

        <div class="p-6 sm:p-8">
          <div class="mb-6">
            <span class="mb-2 inline-block rounded-full bg-primary-100 px-3 py-1 text-xs font-semibold text-primary-700">
              {{ recipeStore.selectedRecipe.categoria }}
            </span>
            <h1 class="text-2xl font-bold text-gray-800 sm:text-3xl">
              {{ recipeStore.selectedRecipe.nome }}
            </h1>
            <p class="mt-2 text-gray-500">
              {{ recipeStore.selectedRecipe.descricao }}
            </p>
          </div>

          <div class="mb-8 border-b border-t border-gray-100 py-4">
            <div class="flex flex-wrap items-center gap-6">
              <div class="flex items-center gap-2 text-sm text-gray-600">
                <svg class="h-5 w-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span class="font-medium">{{ formatMinutes(recipeStore.selectedRecipe.tempoPreparo) }}</span>
              </div>
            </div>

            <div class="mt-4 flex items-center justify-center">
              <div
                class="flex items-center gap-3 rounded-2xl border-2 px-5 py-3 transition-colors duration-200"
                :class="isScaled ? 'border-accent-300 bg-accent-50' : 'border-primary-200 bg-primary-50'"
              >
                <svg
                  class="h-6 w-6 shrink-0 transition-colors duration-200"
                  :class="isScaled ? 'text-accent-500' : 'text-primary-500'"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>

                <span class="text-sm font-medium text-gray-600">Porções</span>

                <div class="flex items-center overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
                  <button
                    type="button"
                    class="flex h-9 w-9 items-center justify-center text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 active:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-30"
                    :disabled="currentPortions <= 1"
                    @click="currentPortions--"
                  >
                    <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M20 12H4" />
                    </svg>
                  </button>

                  <span
                    class="min-w-[2.5rem] text-center text-lg font-bold tabular-nums transition-colors duration-200"
                    :class="isScaled ? 'text-accent-600' : 'text-primary-700'"
                  >
                    {{ currentPortions }}
                  </span>

                  <button
                    type="button"
                    class="flex h-9 w-9 items-center justify-center text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 active:bg-gray-200"
                    @click="currentPortions++"
                  >
                    <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>

                <span class="text-sm font-medium text-gray-600">porções</span>
              </div>
            </div>

            <p
              v-if="isScaled"
              class="mt-2 text-center text-xs text-accent-500 transition-all duration-300"
            >
              Ingredientes ajustados para {{ currentPortions }} porções
              <span class="mx-1">·</span>
              valores originais: {{ recipeStore.selectedRecipe.porcoes }}
            </p>
          </div>

          <section class="mb-8">
            <h2 class="mb-4 text-lg font-bold text-gray-800">Ingredientes</h2>
            <ul class="space-y-2">
              <li
                v-for="(ingrediente, index) in scaledIngredients"
                :key="index"
                class="flex items-start gap-3 text-sm text-gray-700"
              >
                <span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary-400" />
                {{ ingrediente }}
              </li>
            </ul>
          </section>

          <section v-if="parsedVideo" class="mb-8">
            <h2 class="mb-4 text-lg font-bold text-gray-800">Vídeo</h2>
            <div class="overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
              <div class="aspect-video">
                <iframe
                  :src="parsedVideo.embedUrl"
                  class="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowfullscreen
                  loading="lazy"
                  :title="`Vídeo da receita ${recipeStore.selectedRecipe.nome}`"
                />
              </div>
            </div>
          </section>

          <section>
            <h2 class="mb-4 text-lg font-bold text-gray-800">Modo de preparo</h2>
            <ol class="space-y-4">
              <li
                v-for="(passo, index) in recipeStore.selectedRecipe.modoPreparo"
                :key="index"
                class="flex gap-4"
              >
                <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-100 text-xs font-bold text-primary-700">
                  {{ index + 1 }}
                </span>
                <p class="pt-0.5 text-sm leading-relaxed text-gray-700">
                  {{ passo }}
                </p>
              </li>
            </ol>
          </section>
        </div>
      </div>

      <section class="rounded-2xl bg-white p-6 shadow-lg sm:p-8">
        <h2 class="mb-2 text-lg font-bold text-gray-800">Comentários</h2>
        <p class="mb-6 text-sm text-gray-500">{{ commentStore.comments.length }} comentário(s)</p>

        <CommentList :comments="commentStore.comments" :loading="commentStore.loading" />

        <div class="mt-6 border-t border-gray-100 pt-6">
          <h3 class="mb-3 text-sm font-semibold text-gray-700">Deixe seu comentário</h3>
          <CommentForm :receita-id="route.params.id as string" @submitted="commentStore.fetchApprovedComments(route.params.id as string)" />
        </div>
      </section>
    </article>
  </div>
</template>
