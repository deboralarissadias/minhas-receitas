import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Comment } from '@/types'
import * as commentService from '@/services/commentService'

export const useCommentStore = defineStore('comment', () => {
  const comments = ref<Comment[]>([])
  const allComments = ref<Comment[]>([])
  const loading = ref(false)

  async function fetchApprovedComments(receitaId: string) {
    loading.value = true
    try {
      comments.value = await commentService.getApprovedComments(receitaId)
    } finally {
      loading.value = false
    }
  }

  async function fetchAllComments() {
    loading.value = true
    try {
      allComments.value = await commentService.getAllComments()
    } finally {
      loading.value = false
    }
  }

  async function submitComment(receitaId: string, nome: string, texto: string) {
    await commentService.createComment({ receitaId, nome, texto })
  }

  async function approveComment(id: string) {
    await commentService.approveComment(id)
    await fetchAllComments()
  }

  async function rejectComment(id: string) {
    await commentService.rejectComment(id)
    await fetchAllComments()
  }

  async function editComment(id: string, nome: string, texto: string) {
    await commentService.updateComment(id, { nome, texto })
    await fetchAllComments()
  }

  async function removeComment(id: string) {
    await commentService.deleteComment(id)
    await fetchAllComments()
  }

  return {
    comments,
    allComments,
    loading,
    fetchApprovedComments,
    fetchAllComments,
    submitComment,
    approveComment,
    rejectComment,
    editComment,
    removeComment,
  }
})
