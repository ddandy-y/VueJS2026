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
import { ref, watch, onMounted } from 'vue'
import Popup from './Popup.vue'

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

const todos = ref([])
const newTitle = ref('')
const loading = ref(false)
const errorMsg = ref('')

const showDeletePopup = ref(false)
const todoToDelete = ref(null)

onMounted(async () => {
  const saved = localStorage.getItem('todos_fakeapi')
  if (saved) {
    todos.value = JSON.parse(saved)
  }
  
  try {
    loading.value = true
    const data = await apiFetch(`${API_URL}?userId=${USER_ID}`)
   
    todos.value = data.slice(0, 10).map(t => ({ id: t.id, title: t.title, completed: t.completed }))
    saveToStorage()
  } catch (e) {
    console.warn('Не удалось загрузить задачи с сервера. Используются локальные данные.')
    if (!saved) {
      errorMsg.value = 'Нет интернета и нет сохранённых задач. Приложение работает офлайн, но список пуст.'
    }
  } finally {
    loading.value = false
  }
})


function saveToStorage() {
  localStorage.setItem('todos_fakeapi', JSON.stringify(todos.value))
}

watch(todos, saveToStorage, { deep: true })


async function addTodo() {
  if (!newTitle.value) return
  errorMsg.value = ''
  const tempTodo = {
    title: newTitle.value,
    completed: false,
    userId: USER_ID
  }
  try {
    loading.value = true
    const created = await apiFetch(API_URL, {
      method: 'POST',
      body: JSON.stringify(tempTodo)
    })
    
    todos.value.push({
      id: created.id,
      title: created.title,
      completed: created.completed
    })
    newTitle.value = ''
  } catch (e) {
    errorMsg.value = 'Ошибка добавления задачи. Проверьте интернет-соединение.'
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
  } catch (e) {
    errorMsg.value = 'Ошибка изменения статуса задачи.'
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
  } catch (e) {
    errorMsg.value = 'Ошибка удаления задачи.'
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