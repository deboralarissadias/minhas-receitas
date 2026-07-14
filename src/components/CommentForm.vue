<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useCommentStore } from '@/stores/commentStore'
import { useToast } from '@/composables/useToast'

const props = defineProps<{
  receitaId: string
}>()

const emit = defineEmits<{
  submitted: []
}>()

const commentStore = useCommentStore()
const toast = useToast()

const nome = ref('')
const texto = ref('')
const honeypot = ref('')
const submitting = ref(false)
const formMountedAt = ref(0)

onMounted(() => {
  formMountedAt.value = Date.now()
})

async function handleSubmit() {
  if (honeypot.value) return

  const elapsed = Date.now() - formMountedAt.value
  if (elapsed < 3000) return

  if (!nome.value.trim() || !texto.value.trim()) {
    toast.error('Preencha nome e comentário.')
    return
  }

  if (nome.value.trim().length > 100) {
    toast.error('Nome muito longo (máximo 100 caracteres).')
    return
  }

  if (texto.value.trim().length > 1000) {
    toast.error('Comentário muito longo (máximo 1000 caracteres).')
    return
  }

  submitting.value = true
  try {
    await commentStore.submitComment(props.receitaId, nome.value.trim(), texto.value.trim())
    nome.value = ''
    texto.value = ''
    toast.success('Comentário enviado! Será exibido após aprovação.')
    emit('submitted')
  } catch {
    toast.error('Erro ao enviar comentário. Tente novamente.')
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <form class="space-y-4" @submit.prevent="handleSubmit">
    <div class="hidden" aria-hidden="true">
      <label for="website">Website</label>
      <input id="website" v-model="honeypot" type="text" name="website" tabindex="-1" autocomplete="off" />
    </div>

    <div>
      <label for="comment-name" class="mb-1 block text-sm font-medium text-gray-700">Nome</label>
      <input
        id="comment-name"
        v-model="nome"
        type="text"
        maxlength="100"
        placeholder="Seu nome"
        class="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-800 outline-none transition-colors placeholder:text-gray-400 focus:border-primary-400 focus:bg-white focus:ring-2 focus:ring-primary-100"
      />
    </div>

    <div>
      <label for="comment-text" class="mb-1 block text-sm font-medium text-gray-700">Comentário</label>
      <textarea
        id="comment-text"
        v-model="texto"
        maxlength="1000"
        rows="4"
        placeholder="Escreva seu comentário..."
        class="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-800 outline-none transition-colors placeholder:text-gray-400 focus:border-primary-400 focus:bg-white focus:ring-2 focus:ring-primary-100"
      />
      <p class="mt-1 text-right text-xs text-gray-400">{{ texto.length }}/1000</p>
    </div>

    <div class="flex items-center justify-between">
      <p class="text-xs text-gray-400">O comentário será publicado após aprovação.</p>
      <button
        type="submit"
        :disabled="submitting"
        class="inline-flex items-center gap-1 rounded-xl bg-primary-500 px-5 py-2 text-sm font-semibold text-white shadow-md transition-all hover:bg-primary-600 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <svg v-if="!submitting" class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
        </svg>
        {{ submitting ? 'Enviando...' : 'Enviar' }}
      </button>
    </div>
  </form>
</template>
