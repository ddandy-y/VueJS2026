<script setup>
import { ref } from 'vue'

const props = defineProps({
  amount: {
    type: Number,
    default: 1
  }
})

const emit = defineEmits(['button-clicked'])

const count = ref(0)

function increment() {
  count.value += props.amount
  emit('button-clicked')
}
</script>

<template>
  <div class="clicker">
    <p>Очки: {{ count }}</p>
    <button @click="increment">
      <slot>+{{ amount }}</slot>
    </button>
  </div>
</template>

<style scoped>
.clicker {
  display: inline-block;
  margin: 10px;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
}
</style>