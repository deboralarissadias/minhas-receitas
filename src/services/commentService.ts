import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  getDocs,
  query,
  where,
  orderBy,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore'
import { db } from './firebase'
import type { Comment } from '@/types'

const COLLECTION_NAME = 'comentarios'

function mapDocToComment(docSnap: any): Comment {
  const data = docSnap.data()
  return {
    id: docSnap.id,
    receitaId: data.receitaId,
    nome: data.nome,
    texto: data.texto,
    aprovado: data.aprovado ?? false,
    dataCriacao: data.dataCriacao instanceof Timestamp
      ? data.dataCriacao.toDate()
      : new Date(),
  }
}

export async function getApprovedComments(receitaId: string): Promise<Comment[]> {
  const q = query(
    collection(db, COLLECTION_NAME),
    where('receitaId', '==', receitaId),
  )
  const snapshot = await getDocs(q)
  return snapshot.docs
    .map(mapDocToComment)
    .filter((c) => c.aprovado)
    .sort((a, b) => b.dataCriacao.getTime() - a.dataCriacao.getTime())
}

export async function getAllComments(): Promise<Comment[]> {
  const q = query(
    collection(db, COLLECTION_NAME),
    orderBy('dataCriacao', 'desc'),
  )
  const snapshot = await getDocs(q)
  return snapshot.docs.map(mapDocToComment)
}

export async function getPendingComments(): Promise<Comment[]> {
  const q = query(
    collection(db, COLLECTION_NAME),
  )
  const snapshot = await getDocs(q)
  return snapshot.docs
    .map(mapDocToComment)
    .filter((c) => !c.aprovado)
    .sort((a, b) => b.dataCriacao.getTime() - a.dataCriacao.getTime())
}

export async function createComment(data: { receitaId: string; nome: string; texto: string }): Promise<string> {
  const docRef = await addDoc(collection(db, COLLECTION_NAME), {
    ...data,
    aprovado: false,
    dataCriacao: serverTimestamp(),
  })
  return docRef.id
}

export async function approveComment(id: string): Promise<void> {
  const docRef = doc(db, COLLECTION_NAME, id)
  await updateDoc(docRef, { aprovado: true })
}

export async function rejectComment(id: string): Promise<void> {
  const docRef = doc(db, COLLECTION_NAME, id)
  await updateDoc(docRef, { aprovado: false })
}

export async function updateComment(id: string, data: { nome: string; texto: string }): Promise<void> {
  const docRef = doc(db, COLLECTION_NAME, id)
  await updateDoc(docRef, data)
}

export async function deleteComment(id: string): Promise<void> {
  const docRef = doc(db, COLLECTION_NAME, id)
  await deleteDoc(docRef)
}
