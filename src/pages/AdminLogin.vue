<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { useToast } from '@/composables/useToast'

const router = useRouter()
const authStore = useAuthStore()
const toast = useToast()

const email = ref('')
const password = ref('')
const loading = ref(false)

async function handleLogin() {
  if (!email.value.trim() || !password.value.trim()) {
    toast.error('Preencha todos os campos.')
    return
  }
  loading.value = true
  try {
    await authStore.login(email.value, password.value)
    toast.success('Login realizado com sucesso!')
    router.push({ name: 'admin-dashboard' })
  } catch (err: any) {
    toast.error(err.message ?? 'Erro ao fazer login.')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="flex min-h-[70vh] items-center justify-center px-4">
    <div class="w-full max-w-sm rounded-2xl bg-white p-8 shadow-lg">
      <div class="mb-6 text-center">
        <h1 class="text-xl font-bold text-gray-800">Área Administrativa</h1>
        <p class="mt-1 text-sm text-gray-500">Faça login para continuar</p>
      </div>

      <form @submit.prevent="handleLogin" class="space-y-4">
        <div>
          <label class="mb-1 block text-sm font-medium text-gray-700">Email</label>
          <input
            v-model="email"
            type="email"
            autocomplete="email"
            class="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm transition-all focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
            placeholder="admin@email.com"
          />
        </div>

        <div>
          <label class="mb-1 block text-sm font-medium text-gray-700">Senha</label>
          <input
            v-model="password"
            type="password"
            autocomplete="current-password"
            class="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm transition-all focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
            placeholder="••••••••"
          />
        </div>

        <button
          type="submit"
          :disabled="loading"
          class="w-full rounded-xl bg-primary-500 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-primary-600 disabled:opacity-50"
        >
          {{ loading ? 'Entrando...' : 'Entrar' }}
        </button>
      </form>

      <div class="mt-6 text-center">
        <router-link
          :to="{ name: 'home' }"
          class="text-sm text-gray-500 hover:text-primary-600"
        >
          ← Voltar para o início
        </router-link>
      </div>
    </div>
  </div>
</template>
