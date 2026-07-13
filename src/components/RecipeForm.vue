<script setup lang="ts">
import { reactive, computed } from 'vue'
import type { RecipeFormData } from '@/types'

const props = defineProps<{
  initialData?: RecipeFormData | null
  submitLabel?: string
}>()

const emit = defineEmits<{
  submit: [data: RecipeFormData]
}>()

const form = reactive<RecipeFormData>({
  nome: props.initialData?.nome ?? '',
  categoria: props.initialData?.categoria ?? '',
  descricao: props.initialData?.descricao ?? '',
  ingredientes: props.initialData?.ingredientes ?? [''],
  modoPreparo: props.initialData?.modoPreparo ?? [''],
  tempoPreparo: props.initialData?.tempoPreparo ?? null,
  porcoes: props.initialData?.porcoes ?? null,
  imagemUrl: props.initialData?.imagemUrl ?? '',
  videoUrl: props.initialData?.videoUrl ?? '',
})

const isValid = computed(() => {
  return (
    form.nome.trim() &&
    form.categoria.trim() &&
    form.descricao.trim() &&
    form.tempoPreparo !== null &&
    form.tempoPreparo > 0 &&
    form.porcoes !== null &&
    form.porcoes > 0 &&
    form.ingredientes.some((i) => i.trim()) &&
    form.modoPreparo.some((p) => p.trim())
  )
})

const submitLabelText = computed(() => props.submitLabel ?? 'Salvar')

function addIngrediente() {
  form.ingredientes.push('')
}

function removeIngrediente(index: number) {
  if (form.ingredientes.length > 1) {
    form.ingredientes.splice(index, 1)
  }
}

function addPasso() {
  form.modoPreparo.push('')
}

function removePasso(index: number) {
  if (form.modoPreparo.length > 1) {
    form.modoPreparo.splice(index, 1)
  }
}

function handleSubmit() {
  if (!isValid.value) return
  emit('submit', {
    ...form,
    ingredientes: form.ingredientes.filter((i) => i.trim()),
    modoPreparo: form.modoPreparo.filter((p) => p.trim()),
    tempoPreparo: Number(form.tempoPreparo),
    porcoes: Number(form.porcoes),
  })
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="space-y-6">
    <div class="grid gap-6 sm:grid-cols-2">
      <div class="sm:col-span-2">
        <label class="mb-1 block text-sm font-medium text-gray-700">Nome da receita *</label>
        <input
          v-model="form.nome"
          type="text"
          class="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm transition-all focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
          placeholder="Ex: Bolo de Cenoura"
        />
      </div>

      <div>
        <label class="mb-1 block text-sm font-medium text-gray-700">Categoria *</label>
        <input
          v-model="form.categoria"
          type="text"
          class="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm transition-all focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
          placeholder="Ex: Sobremesas"
        />
      </div>

      <div>
        <label class="mb-1 block text-sm font-medium text-gray-700">Tempo de preparo (min) *</label>
        <input
          v-model.number="form.tempoPreparo"
          type="number"
          min="1"
          class="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm transition-all focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
          placeholder="Ex: 45"
        />
      </div>

      <div class="sm:col-span-2">
        <label class="mb-1 block text-sm font-medium text-gray-700">Porções *</label>
        <input
          v-model.number="form.porcoes"
          type="number"
          min="1"
          class="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm transition-all focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
          placeholder="Ex: 8"
        />
      </div>

      <div class="sm:col-span-2">
        <label class="mb-1 block text-sm font-medium text-gray-700">URL da imagem</label>
        <input
          v-model="form.imagemUrl"
          type="url"
          class="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm transition-all focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
          placeholder="https://exemplo.com/imagem.jpg"
        />
      </div>

      <div class="sm:col-span-2">
        <label class="mb-1 block text-sm font-medium text-gray-700">URL do vídeo</label>
        <input
          v-model="form.videoUrl"
          type="url"
          class="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm transition-all focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
          placeholder="https://www.youtube.com/watch?v=... ou https://www.instagram.com/reel/..."
        />
        <p class="mt-1 text-xs text-gray-400">YouTube, Instagram ou Facebook</p>
      </div>

      <div class="sm:col-span-2">
        <label class="mb-1 block text-sm font-medium text-gray-700">Descrição *</label>
        <textarea
          v-model="form.descricao"
          rows="3"
          class="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm transition-all focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
          placeholder="Uma breve descrição da receita..."
        />
      </div>
    </div>

    <div>
      <div class="mb-2 flex items-center justify-between">
        <label class="text-sm font-medium text-gray-700">Ingredientes *</label>
        <button
          type="button"
          class="text-sm font-medium text-primary-600 hover:text-primary-700"
          @click="addIngrediente"
        >
          + Adicionar
        </button>
      </div>
      <div class="space-y-2">
        <div
          v-for="(_, index) in form.ingredientes"
          :key="`ing-${index}`"
          class="flex items-center gap-2"
        >
          <input
            v-model="form.ingredientes[index]"
            type="text"
            class="flex-1 rounded-xl border border-gray-200 px-4 py-2 text-sm transition-all focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
            :placeholder="`Ingrediente ${index + 1}`"
          />
          <button
            v-if="form.ingredientes.length > 1"
            type="button"
            class="rounded-lg p-2 text-gray-400 hover:text-red-500"
            @click="removeIngrediente(index)"
          >
            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <div>
      <div class="mb-2 flex items-center justify-between">
        <label class="text-sm font-medium text-gray-700">Modo de preparo *</label>
        <button
          type="button"
          class="text-sm font-medium text-primary-600 hover:text-primary-700"
          @click="addPasso"
        >
          + Adicionar passo
        </button>
      </div>
      <div class="space-y-3">
        <div
          v-for="(_, index) in form.modoPreparo"
          :key="`passo-${index}`"
          class="flex items-start gap-2"
        >
          <span class="mt-2.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-100 text-xs font-bold text-primary-700">
            {{ index + 1 }}
          </span>
          <textarea
            v-model="form.modoPreparo[index]"
            rows="2"
            class="flex-1 rounded-xl border border-gray-200 px-4 py-2 text-sm transition-all focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
            :placeholder="`Passo ${index + 1}`"
          />
          <button
            v-if="form.modoPreparo.length > 1"
            type="button"
            class="mt-2 rounded-lg p-2 text-gray-400 hover:text-red-500"
            @click="removePasso(index)"
          >
            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <div class="flex justify-end gap-3 border-t border-gray-100 pt-6">
      <router-link
        :to="{ name: 'admin-dashboard' }"
        class="rounded-xl px-5 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100"
      >
        Cancelar
      </router-link>
      <button
        type="submit"
        :disabled="!isValid"
        class="rounded-xl bg-primary-500 px-6 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-primary-600 disabled:opacity-50"
      >
        {{ submitLabelText }}
      </button>
    </div>
  </form>
</template>
