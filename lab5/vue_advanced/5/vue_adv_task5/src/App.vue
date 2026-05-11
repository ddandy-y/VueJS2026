<template>
  <div id="app">
    <h1>Список задач (с подтверждением удаления)</h1>
    <TodoList />
  </div>
</template>

<script setup>
import TodoList from './components/TodoList.vue'
</script>

<style>
body {
  font-family: Arial, sans-serif;
  max-width: 500px;
  margin: 2rem auto;
}
</style>