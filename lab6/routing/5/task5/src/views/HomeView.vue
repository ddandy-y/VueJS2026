<template>
  <div>
    <h2>Список задач</h2>
    <ul v-if="todos.length" style="list-style: none; padding: 0;">
      <li v-for="task in todos" :key="task.id" class="task">
        <label>
          <input type="checkbox" :checked="task.completed"
                 @change="toggle(task.id)" />
          <router-link :to="'/task/' + task.id" :class="{ completed: task.completed }">
            {{ task.text }}
          </router-link>
        </label>
        <button @click="remove(task.id)">Удалить</button>
      </li>
    </ul>
    <p v-else>Задач пока нет.</p>
  </div>
</template>

<script>
export default {
  inject: ['state'],
  computed: {
    todos() {
      return this.state.todos;
    }
  },
  methods: {
    toggle(id) {
      const task = this.state.todos.find(t => t.id === id);
      if (task) {
        task.completed = !task.completed;
        this.save();
      }
    },
    remove(id) {
      this.state.todos = this.state.todos.filter(t => t.id !== id);
      this.save();
    },
    save() {
      localStorage.setItem('todos', JSON.stringify(this.state.todos));
    }
  }
}
</script>

<style scoped>
.task {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 8px 0;
}
a {
  text-decoration: none;
  color: inherit;
}
a.completed {
  text-decoration: line-through;
  color: gray;
}
</style>