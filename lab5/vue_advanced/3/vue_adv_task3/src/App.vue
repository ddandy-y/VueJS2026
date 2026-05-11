<template>
  <div>
    <h1>Тест</h1>
    <button @click="show = !show">ТЕСТ КНОПКА</button>
    <p v-if="show">Видно!</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const show = ref(false)
</script>