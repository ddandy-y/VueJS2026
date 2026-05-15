import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useTodoStore = defineStore('todos', () => {
  const todos = ref([])
  const loading = ref(false)
  const errorMsg = ref('')

  const API_URL = 'https://jsonplaceholder.typicode.com/todos'
  const USER_ID = 1

  async function apiFetch(url, options = {}) {
    const res = await fetch(url, {
      headers: { 'Content-Type': 'application/json' },
      ...options
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return res.json()
  }

  async function fetchTodos() {
    loading.value = true
    const saved = localStorage.getItem('todos_pinia')
    if (saved) {
      todos.value = JSON.parse(saved)
    }
    try {
      loading.value = true
      const data = await apiFetch(`${API_URL}?userId=${USER_ID}`)
      todos.value = data.slice(0, 10).map(t => ({ id: t.id, title: t.title, completed: t.completed }))
      saveToStorage()
    } catch (e) {
      if (!saved) errorMsg.value = 'Нет интернета и нет сохранённых задач.'
    } finally {
      loading.value = false
    }
  }

  async function addTodo(title) {
    if (!title) return
    errorMsg.value = ''
    try {
      loading.value = true
      const created = await apiFetch(API_URL, {
        method: 'POST',
        body: JSON.stringify({ title, completed: false, userId: USER_ID })
      })
      todos.value.push({ id: Date.now(), title: created.title, completed: created.completed })
      saveToStorage()
    } catch (e) {
      errorMsg.value = 'Ошибка добавления. Проверьте интернет.'
    } finally {
      loading.value = false
    }
  }

  async function toggleTodo(todo) {
    errorMsg.value = ''
    const updatedCompleted = !todo.completed
    try {
      loading.value = true
      await apiFetch(`${API_URL}/${todo.id}`, {
        method: 'PUT',
        body: JSON.stringify({ ...todo, completed: updatedCompleted })
      })
      todo.completed = updatedCompleted
      saveToStorage()
    } catch (e) {
      errorMsg.value = 'Ошибка изменения статуса.'
    } finally {
      loading.value = false
    }
  }

  async function removeTodo(todo) {
    errorMsg.value = ''
    try {
      loading.value = true
      await apiFetch(`${API_URL}/${todo.id}`, { method: 'DELETE' })
      todos.value = todos.value.filter(t => t.id !== todo.id)
      saveToStorage()
    } catch (e) {
      errorMsg.value = 'Ошибка удаления.'
    } finally {
      loading.value = false
    }
  }

  function clearError() {
    errorMsg.value = ''
  }

  function saveToStorage() {
    localStorage.setItem('todos_pinia', JSON.stringify(todos.value))
  }

  return {
    todos,
    loading,
    errorMsg,
    fetchTodos,
    addTodo,
    toggleTodo,
    removeTodo,
    clearError
  }
})