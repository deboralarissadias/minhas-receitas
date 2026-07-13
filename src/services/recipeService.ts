import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  getDoc,
  getDocs,
  query,
  orderBy,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore'
import { db } from './firebase'
import type { Recipe, RecipeFormData } from '@/types'

const COLLECTION_NAME = 'receitas'

function mapDocToRecipe(doc: any): Recipe {
  const data = doc.data()
  return {
    id: doc.id,
    nome: data.nome,
    categoria: data.categoria,
    descricao: data.descricao,
    ingredientes: data.ingredientes ?? [],
    modoPreparo: data.modoPreparo ?? [],
    tempoPreparo: data.tempoPreparo,
    porcoes: data.porcoes,
    imagemUrl: data.imagemUrl ?? '',
    videoUrl: data.videoUrl ?? '',
    dataCadastro: data.dataCadastro instanceof Timestamp
      ? data.dataCadastro.toDate()
      : new Date(),
  }
}

export async function getRecipes(): Promise<Recipe[]> {
  const q = query(collection(db, COLLECTION_NAME), orderBy('dataCadastro', 'desc'))
  const snapshot = await getDocs(q)
  return snapshot.docs.map(mapDocToRecipe)
}

export async function getRecipeById(id: string): Promise<Recipe | null> {
  const docRef = doc(db, COLLECTION_NAME, id)
  const snapshot = await getDoc(docRef)
  if (!snapshot.exists()) return null
  return mapDocToRecipe(snapshot)
}

export async function createRecipe(data: RecipeFormData): Promise<string> {
  const docRef = await addDoc(collection(db, COLLECTION_NAME), {
    ...data,
    dataCadastro: serverTimestamp(),
  })
  return docRef.id
}

export async function updateRecipe(id: string, data: RecipeFormData): Promise<void> {
  const docRef = doc(db, COLLECTION_NAME, id)
  await updateDoc(docRef, { ...data })
}

export async function deleteRecipe(id: string): Promise<void> {
  const docRef = doc(db, COLLECTION_NAME, id)
  await deleteDoc(docRef)
}
