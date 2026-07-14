<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useRecipeStore } from '@/stores/recipeStore'
import { useCommentStore } from '@/stores/commentStore'
import { useAuthStore } from '@/stores/authStore'
import { useToast } from '@/composables/useToast'
import { formatMinutes } from '@/utils/helpers'
import ConfirmDialog from '@/components/ConfirmDialog.vue'
import Loading from '@/components/Loading.vue'
import type { Recipe, Comment } from '@/types'

const router = useRouter()
const recipeStore = useRecipeStore()
const commentStore = useCommentStore()
const authStore = useAuthStore()
const toast = useToast()

const activeTab = ref<'recipes' | 'comments'>('recipes')
const deletingRecipe = ref<Recipe | null>(null)
const deleting = ref(false)
const deletingComment = ref<Comment | null>(null)
const deletingCommentFlag = ref(false)
const editingComment = ref<Comment | null>(null)
const editNome = ref('')
const editTexto = ref('')
const savingComment = ref(false)

onMounted(() => {
  recipeStore.fetchRecipes()
  commentStore.fetchAllComments()
})

const pendingComments = computed(() =>
  commentStore.allComments.filter((c) => !c.aprovado),
)

const approvedComments = computed(() =>
  commentStore.allComments.filter((c) => c.aprovado),
)

const recipeNameMap = computed(() => {
  const map: Record<string, string> = {}
  for (const r of recipeStore.recipes) {
    if (r.id) map[r.id] = r.nome
  }
  return map
})

function getRecipeName(receitaId: string): string {
  return recipeNameMap.value[receitaId] ?? 'Receita removida'
}

function handleEdit(recipe: Recipe) {
  router.push({ name: 'admin-edit-recipe', params: { id: recipe.id } })
}

function confirmDelete(recipe: Recipe) {
  deletingRecipe.value = recipe
}

async function handleDelete() {
  if (!deletingRecipe.value?.id) return
  deleting.value = true
  try {
    await recipeStore.removeRecipe(deletingRecipe.value.id)
    toast.success('Receita excluída com sucesso!')
  } catch {
    toast.error('Erro ao excluir receita.')
  } finally {
    deleting.value = false
    deletingRecipe.value = null
  }
}

async function handleApprove(comment: Comment) {
  if (!comment.id) return
  try {
    await commentStore.approveComment(comment.id)
    toast.success('Comentário aprovado!')
  } catch {
    toast.error('Erro ao aprovar comentário.')
  }
}

async function handleReject(comment: Comment) {
  if (!comment.id) return
  try {
    await commentStore.rejectComment(comment.id)
    toast.success('Comentário rejeitado.')
  } catch {
    toast.error('Erro ao rejeitar comentário.')
  }
}

function startEditComment(comment: Comment) {
  editingComment.value = comment
  editNome.value = comment.nome
  editTexto.value = comment.texto
}

async function saveEditComment() {
  if (!editingComment.value?.id) return
  if (!editNome.value.trim() || !editTexto.value.trim()) {
    toast.error('Preencha nome e comentário.')
    return
  }
  savingComment.value = true
  try {
    await commentStore.editComment(editingComment.value.id, editNome.value.trim(), editTexto.value.trim())
    toast.success('Comentário atualizado!')
    editingComment.value = null
  } catch {
    toast.error('Erro ao salvar comentário.')
  } finally {
    savingComment.value = false
  }
}

function confirmDeleteComment(comment: Comment) {
  deletingComment.value = comment
}

async function handleDeleteComment() {
  if (!deletingComment.value?.id) return
  deletingCommentFlag.value = true
  try {
    await commentStore.removeComment(deletingComment.value.id)
    toast.success('Comentário excluído!')
  } catch {
    toast.error('Erro ao excluir comentário.')
  } finally {
    deletingCommentFlag.value = false
    deletingComment.value = null
  }
}

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

async function handleLogout() {
  await authStore.logout()
  router.push({ name: 'admin-login' })
}
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-8 sm:px-6">
    <div class="mb-8 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-800">Painel Administrativo</h1>
        <p class="text-sm text-gray-500">Gerencie suas receitas e comentários</p>
      </div>
      <div class="flex items-center gap-3">
        <router-link
          :to="{ name: 'admin-new-recipe' }"
          class="inline-flex items-center gap-1 rounded-xl bg-primary-500 px-4 py-2 text-sm font-semibold text-white shadow-md transition-all hover:bg-primary-600"
        >
          <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
          Nova receita
        </router-link>
        <button
          class="rounded-lg px-3 py-2 text-sm font-medium text-gray-500 transition-colors hover:bg-gray-100"
          @click="handleLogout"
        >
          Sair
        </button>
      </div>
    </div>

    <div class="mb-6 flex gap-1 rounded-xl border border-gray-200 bg-gray-50 p-1">
      <button
        class="flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-colors"
        :class="activeTab === 'recipes' ? 'bg-white text-primary-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'"
        @click="activeTab = 'recipes'"
      >
        Receitas
      </button>
      <button
        class="flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-colors"
        :class="activeTab === 'comments' ? 'bg-white text-primary-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'"
        @click="activeTab = 'comments'"
      >
        Comentários
        <span
          v-if="pendingComments.length > 0"
          class="ml-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-accent-500 text-[10px] font-bold text-white"
        >
          {{ pendingComments.length }}
        </span>
      </button>
    </div>

    <template v-if="activeTab === 'recipes'">
      <Loading v-if="recipeStore.loading && recipeStore.recipes.length === 0" />

      <div
        v-else-if="recipeStore.recipes.length === 0"
        class="flex flex-col items-center justify-center py-20 text-gray-400"
      >
        <svg class="mb-3 h-16 w-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
        <p class="text-lg font-medium">Nenhuma receita cadastrada</p>
        <p class="text-sm">Clique em "Nova receita" para começar.</p>
      </div>

      <div v-else class="overflow-hidden rounded-2xl bg-white shadow-md">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm">
            <thead class="border-b border-gray-100 bg-gray-50">
              <tr>
                <th class="px-4 py-3 font-semibold text-gray-600">Nome</th>
                <th class="hidden px-4 py-3 font-semibold text-gray-600 sm:table-cell">Categoria</th>
                <th class="hidden px-4 py-3 font-semibold text-gray-600 md:table-cell">Tempo</th>
                <th class="px-4 py-3 font-semibold text-gray-600">Ações</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-50">
              <tr
                v-for="recipe in recipeStore.recipes"
                :key="recipe.id"
                class="transition-colors hover:bg-gray-50"
              >
                <td class="px-4 py-3 font-medium text-gray-800">
                  {{ recipe.nome }}
                </td>
                <td class="hidden px-4 py-3 text-gray-500 sm:table-cell">
                  {{ recipe.categoria }}
                </td>
                <td class="hidden px-4 py-3 text-gray-500 md:table-cell">
                  {{ formatMinutes(recipe.tempoPreparo) }}
                </td>
                <td class="px-4 py-3">
                  <div class="flex items-center gap-2">
                    <button
                      class="rounded-lg px-3 py-1.5 text-xs font-medium text-primary-600 transition-colors hover:bg-primary-50"
                      @click="handleEdit(recipe)"
                    >
                      Editar
                    </button>
                    <button
                      class="rounded-lg px-3 py-1.5 text-xs font-medium text-red-500 transition-colors hover:bg-red-50"
                      @click="confirmDelete(recipe)"
                    >
                      Excluir
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </template>

    <template v-else>
      <Loading v-if="commentStore.loading && commentStore.allComments.length === 0" />

      <div
        v-else-if="commentStore.allComments.length === 0"
        class="flex flex-col items-center justify-center py-20 text-gray-400"
      >
        <svg class="mb-3 h-16 w-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
        <p class="text-lg font-medium">Nenhum comentário</p>
        <p class="text-sm">Os comentários dos usuários aparecerão aqui.</p>
      </div>

      <div v-else class="space-y-6">
        <div v-if="pendingComments.length > 0">
          <h3 class="mb-3 text-sm font-semibold text-gray-500 uppercase tracking-wide">
            Pendentes ({{ pendingComments.length }})
          </h3>
          <div class="space-y-3">
            <div
              v-for="comment in pendingComments"
              :key="comment.id"
              class="rounded-2xl border border-amber-200 bg-amber-50 p-4"
            >
              <div class="mb-2 flex items-start justify-between gap-3">
                <div class="min-w-0">
                  <p class="text-xs text-amber-600">
                    {{ getRecipeName(comment.receitaId) }}
                  </p>
                  <p class="text-sm font-semibold text-gray-800">{{ comment.nome }}</p>
                  <p class="text-xs text-gray-400">{{ formatDate(comment.dataCriacao) }}</p>
                </div>
                <div class="flex shrink-0 items-center gap-1">
                  <button
                    class="rounded-lg px-2.5 py-1 text-xs font-medium text-green-600 transition-colors hover:bg-green-100"
                    @click="handleApprove(comment)"
                  >
                    Aprovar
                  </button>
                  <button
                    class="rounded-lg px-2.5 py-1 text-xs font-medium text-gray-500 transition-colors hover:bg-gray-200"
                    @click="handleReject(comment)"
                  >
                    Rejeitar
                  </button>
                </div>
              </div>
              <p class="whitespace-pre-line text-sm text-gray-600">{{ comment.texto }}</p>
              <div class="mt-3 flex items-center gap-2 border-t border-amber-200 pt-3">
                <button
                  class="rounded-lg px-2.5 py-1 text-xs font-medium text-primary-600 transition-colors hover:bg-primary-50"
                  @click="startEditComment(comment)"
                >
                  Editar
                </button>
                <button
                  class="rounded-lg px-2.5 py-1 text-xs font-medium text-red-500 transition-colors hover:bg-red-50"
                  @click="confirmDeleteComment(comment)"
                >
                  Excluir
                </button>
              </div>
            </div>
          </div>
        </div>

        <div v-if="approvedComments.length > 0">
          <h3 class="mb-3 text-sm font-semibold text-gray-500 uppercase tracking-wide">
            Aprovados ({{ approvedComments.length }})
          </h3>
          <div class="space-y-3">
            <div
              v-for="comment in approvedComments"
              :key="comment.id"
              class="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm"
            >
              <div class="mb-2 flex items-start justify-between gap-3">
                <div class="min-w-0">
                  <p class="text-xs text-primary-500">
                    {{ getRecipeName(comment.receitaId) }}
                  </p>
                  <p class="text-sm font-semibold text-gray-800">{{ comment.nome }}</p>
                  <p class="text-xs text-gray-400">{{ formatDate(comment.dataCriacao) }}</p>
                </div>
                <div class="flex shrink-0 items-center gap-1">
                  <button
                    class="rounded-lg px-2.5 py-1 text-xs font-medium text-amber-600 transition-colors hover:bg-amber-50"
                    @click="handleReject(comment)"
                  >
                    Desaprovar
                  </button>
                </div>
              </div>
              <p class="whitespace-pre-line text-sm text-gray-600">{{ comment.texto }}</p>
              <div class="mt-3 flex items-center gap-2 border-t border-gray-100 pt-3">
                <button
                  class="rounded-lg px-2.5 py-1 text-xs font-medium text-primary-600 transition-colors hover:bg-primary-50"
                  @click="startEditComment(comment)"
                >
                  Editar
                </button>
                <button
                  class="rounded-lg px-2.5 py-1 text-xs font-medium text-red-500 transition-colors hover:bg-red-50"
                  @click="confirmDeleteComment(comment)"
                >
                  Excluir
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>

    <ConfirmDialog
      :visible="!!deletingRecipe"
      title="Excluir receita"
      :message='`Tem certeza que deseja excluir "${deletingRecipe?.nome}"? Esta ação não pode ser desfeita.`'
      confirm-text="Excluir"
      :loading="deleting"
      @confirm="handleDelete"
      @cancel="deletingRecipe = null"
    />

    <ConfirmDialog
      :visible="!!deletingComment"
      title="Excluir comentário"
      message="Tem certeza que deseja excluir este comentário? Esta ação não pode ser desfeita."
      confirm-text="Excluir"
      :loading="deletingCommentFlag"
      @confirm="handleDeleteComment"
      @cancel="deletingComment = null"
    />

    <Teleport to="body">
      <Transition name="fade">
        <div
          v-if="editingComment"
          class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          @click.self="editingComment = null"
        >
          <div class="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h3 class="text-lg font-semibold text-gray-800">Editar comentário</h3>
            <div class="mt-4 space-y-3">
              <div>
                <label for="edit-name" class="mb-1 block text-sm font-medium text-gray-700">Nome</label>
                <input
                  id="edit-name"
                  v-model="editNome"
                  type="text"
                  maxlength="100"
                  class="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-800 outline-none transition-colors focus:border-primary-400 focus:bg-white focus:ring-2 focus:ring-primary-100"
                />
              </div>
              <div>
                <label for="edit-text" class="mb-1 block text-sm font-medium text-gray-700">Comentário</label>
                <textarea
                  id="edit-text"
                  v-model="editTexto"
                  maxlength="1000"
                  rows="4"
                  class="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-800 outline-none transition-colors focus:border-primary-400 focus:bg-white focus:ring-2 focus:ring-primary-100"
                />
              </div>
            </div>
            <div class="mt-6 flex justify-end gap-3">
              <button
                class="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100"
                :disabled="savingComment"
                @click="editingComment = null"
              >
                Cancelar
              </button>
              <button
                class="rounded-lg bg-primary-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-600 disabled:opacity-50"
                :disabled="savingComment"
                @click="saveEditComment"
              >
                {{ savingComment ? 'Salvando...' : 'Salvar' }}
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
