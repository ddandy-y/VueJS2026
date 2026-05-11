<template>
  <div style="padding: 2rem; font-family: sans-serif;">
    <h1>Демонстрация компонента Popup</h1>
    <p>Нажмите кнопку, чтобы открыть всплывающее окно с произвольным содержимым.</p>
    
    <button @click="showPopup = true">Открыть Popup</button>

    <Popup v-model="showPopup">
      <h2>Привет из Popup!</h2>
      <p>Здесь может быть <strong>любой</strong> контент: текст, картинки, формы.</p>
      <button @click="showPopup = false">Закрыть</button>
    </Popup>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Popup from './components/Popup.vue'

const showPopup = ref(false)
</script>

<style>
body {
  margin: 0;
  background: #f9f9f9;
}
</style>