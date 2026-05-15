<template>
  <div>
    <h2>Новая задача</h2>
    <input type="text" v-model="newTask" placeholder="Что нужно сделать?"
           @keypress.enter="add" />
    <button @click="add">Добавить</button>
    <p v-if="error" style="color: red;">Поле не должно быть пустым</p>
  </div>
</template>

<script>
export default {
  inject: ['state'],
  data() {
    return {
      newTask: '',
      error: false
    }
  },
  methods: {
    add() {
      const text = this.newTask.trim();
      if (!text) {
        this.error = true;
        return;
      }
      this.error = false;
      this.state.todos.push({
        id: Date.now().toString(),
        text: text,
        completed: false
      });
      this.save();
      this.newTask = '';
      this.$router.push('/');
    },
    save() {
      localStorage.setItem('todos', JSON.stringify(this.state.todos));
    }
  }
}
</script>