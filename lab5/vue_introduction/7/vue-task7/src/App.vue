<script setup>
import Clicker from './components/Clicker.vue'
</script>

<template>
  <div>
    <Clicker :amount="3">
      <span>🔥 Кликни меня! 🔥</span>
    </Clicker>

    <Clicker :amount="5">
      <strong>+5 ОЧКОВ</strong>
    </Clicker>
    <Clicker :amount="1" />
  </div>
</template>