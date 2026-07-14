export interface Recipe {
  id?: string
  nome: string
  categoria: string
  descricao: string
  ingredientes: string[]
  modoPreparo: string[]
  tempoPreparo: number
  porcoes: number
  imagemUrl: string
  videoUrl: string
  dataCadastro: Date
}

export interface RecipeFormData {
  nome: string
  categoria: string
  descricao: string
  ingredientes: string[]
  modoPreparo: string[]
  tempoPreparo: number | null
  porcoes: number | null
  imagemUrl: string
  videoUrl: string
}

export type ToastType = 'success' | 'error' | 'info'

export interface Toast {
  id: string
  message: string
  type: ToastType
}

export interface Comment {
  id?: string
  receitaId: string
  nome: string
  texto: string
  aprovado: boolean
  dataCriacao: Date
}

export type RouteName = 'home' | 'recipe-detail' | 'admin-login' | 'admin-dashboard' | 'admin-new-recipe' | 'admin-edit-recipe' | 'privacy-policy' | 'not-found'
