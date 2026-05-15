<template>
  <div class="todo-container">
    <form @submit.prevent="handleAdd" class="add-form">
      <input v-model.trim="newTitle" placeholder="Новая задача" required />
      <button type="submit" :disabled="store.loading">Добавить</button>
    </form>

    <div v-if="store.errorMsg" class="error-msg">
      {{ store.errorMsg }}
      <button @click="store.clearError()">✖</button>
    </div>

    <ul class="todo-list">
      <li v-for="todo in store.todos" :key="todo.id" :class="{ completed: todo.completed }">
        <input
          type="checkbox"
          :checked="todo.completed"
          @change="store.toggleTodo(todo)"
          :disabled="store.loading"
        />
        <span>{{ todo.title }}</span>
        <button class="delete-btn" @click="askDelete(todo)">Удалить</button>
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
import { useTodoStore } from '../stores/todoStore'
import Popup from './Popup.vue'

const store = useTodoStore()
const newTitle = ref('')

const showDeletePopup = ref(false)
const todoToDelete = ref(null)

onMounted(() => {
  store.fetchTodos()
})

function handleAdd() {
  store.addTodo(newTitle.value)
  newTitle.value = ''
}

function askDelete(todo) {
  todoToDelete.value = todo
  showDeletePopup.value = true
}

async function confirmDelete() {
  if (todoToDelete.value) {
    await store.removeTodo(todoToDelete.value)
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
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.error-msg button {
  background: none;
  border: none;
  color: red;
  cursor: pointer;
}
button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>