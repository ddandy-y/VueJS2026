<template>
  <div class="todo-container">
    <form @submit.prevent="addTodo" class="add-form">
      <input v-model.trim="newTitle" placeholder="Новая задача" required />
      <button type="submit" :disabled="loading">Добавить</button>
    </form>

    <div v-if="errorMsg" class="error-msg">{{ errorMsg }}</div>

    <ul class="todo-list">
      <li v-for="todo in todos" :key="todo.id" :class="{ completed: todo.completed }">
        <input
          type="checkbox"
          :checked="todo.completed"
          @change="toggleTodo(todo)"
          :disabled="loading"
        />
        <span>{{ todo.title }}</span>
        <button class="delete-btn" @click="askDelete(todo)" :disabled="loading">Удалить</button>
      </li>
    </ul>

    <Popup v-model="showDeletePopup">
      <div class="popup-body">
        <p>Удалить задачу «{{ todoToDelete?.title }}»?</p>
        <div class="popup-actions">
          <button @click="confirmDelete">Да</button>
          <button @click="showDeletePopup = false">Нет</button>
        </div>
      </div>
    </Popup>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Popup from './Popup.vue'

const API_BASE = 'http://localhost:3001/todos'

async function apiFetch(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  })
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}))
    throw new Error(errorData.error || `HTTP ${res.status}`)
  }
  return res.json()
}

const todos = ref([])
const newTitle = ref('')
const loading = ref(false)
const errorMsg = ref('')

const showDeletePopup = ref(false)
const todoToDelete = ref(null)

onMounted(async () => {
  try {
    loading.value = true
    const data = await apiFetch(API_BASE)
    todos.value = data
  } catch (e) {
    console.error('Ошибка загрузки задач', e)
    errorMsg.value = 'Не удалось загрузить задачи. Убедитесь, что запущен сервер (node server.js).'
  } finally {
    loading.value = false
  }
})

async function addTodo() {
  if (!newTitle.value) return
  errorMsg.value = ''
  try {
    loading.value = true
    const created = await apiFetch(API_BASE, {
      method: 'POST',
      body: JSON.stringify({ title: newTitle.value, completed: false })
    })
    todos.value.push(created)
    newTitle.value = ''
  } catch (e) {
    errorMsg.value = `Ошибка добавления: ${e.message}`
  } finally {
    loading.value = false
  }
}

async function toggleTodo(todo) {
  errorMsg.value = ''
  try {
    loading.value = true
    const updated = await apiFetch(`${API_BASE}/${todo.id}`, {
      method: 'PUT',
      body: JSON.stringify({ ...todo, completed: !todo.completed })
    })
    todo.completed = updated.completed
  } catch (e) {
    errorMsg.value = `Ошибка обновления: ${e.message}`
  } finally {
    loading.value = false
  }
}

async function removeTodo(todo) {
  errorMsg.value = ''
  try {
    loading.value = true
    await apiFetch(`${API_BASE}/${todo.id}`, { method: 'DELETE' })
    todos.value = todos.value.filter(t => t.id !== todo.id)
  } catch (e) {
    errorMsg.value = `Ошибка удаления: ${e.message}`
  } finally {
    loading.value = false
  }
}

function askDelete(todo) {
  todoToDelete.value = todo
  showDeletePopup.value = true
}

async function confirmDelete() {
  if (todoToDelete.value) {
    await removeTodo(todoToDelete.value)
  }
  showDeletePopup.value = false
  todoToDelete.value = null
}
</script>

<style scoped>
.completed {
  text-decoration: line-through;
  color: gray;
}
.todo-list {
  list-style: none;
  padding: 0;
}
.todo-list li {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.4rem;
}
.delete-btn {
  margin-left: auto;
  background: crimson;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
.add-form {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}
.add-form input {
  flex: 1;
  padding: 0.3rem;
}
.error-msg {
  color: red;
  margin-bottom: 0.5rem;
  font-size: 0.9em;
}
button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>