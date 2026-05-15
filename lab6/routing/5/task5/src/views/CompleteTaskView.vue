<template>
  <div>
    <h2>{{ message }}</h2>
    <router-link to="/">← Вернуться к списку</router-link>
  </div>
</template>

<script>
export default {
  inject: ['state'],
  data() {
    return {
      message: ''
    }
  },
  mounted() {
    const id = Number(this.$route.params.id);
    const todos = this.state.todos;
    const task = todos.find(t => t.id === id);
    if (task) {
      task.completed = !task.completed;
      localStorage.setItem('todos', JSON.stringify(todos));
      this.message = 'Task status has been changed';
    } else {
      this.message = 'Task not found';
    }
  }
}
</script>