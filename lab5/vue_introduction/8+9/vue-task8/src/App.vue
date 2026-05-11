<script setup>
import { ref } from 'vue'
import Clicker from './components/Clicker.vue'

const clickers = ref(
  Array.from({ length: 100 }, (_, i) => ({
    id: i,
    amount: (i % 5) + 1
  }))
)

function handleClick(index) {
  alert(`Clicker ${index + 1} clicked!`)
}
</script>

<template>
  <div>
    <div class="clickers-container">
      <Clicker
        v-for="(clicker, index) in clickers"
        :key="clicker.id"
        :amount="clicker.amount"
        @button-clicked="handleClick(index)"
      >
        <strong>+{{ clicker.amount }} 👍</strong>
      </Clicker>
    </div>
  </div>
</template>

<style>
.clickers-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
}
</style>