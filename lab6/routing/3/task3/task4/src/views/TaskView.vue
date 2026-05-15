<template>
  <div>
    <h2>Задача</h2>
    <div v-if="task">
      <p><strong>Текст:</strong> {{ task.text }}</p>
      <p><strong>Статус:</strong> {{ task.completed ? 'Выполнена' : 'Активна' }}</p>
      <router-link to="/">← Вернуться к списку</router-link>
    </div>
    <p v-else style="color: red;">Задача с таким ID не найдена.</p>
  </div>
</template>

<script>
export default {
  inject: ['state'],
  computed: {
    task() {
      const id = Number(this.$route.params.id);
      return this.state.todos.find(t => t.id === id);
    }
  }
}
</script>