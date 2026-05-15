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
    const index = todos.findIndex(t => t.id === id);
    if (index !== -1) {
      todos.splice(index, 1);
      localStorage.setItem('todos', JSON.stringify(todos));
      this.message = 'Task deleted';
    } else {
      this.message = 'Task not found';
    }
  }
}
</script>