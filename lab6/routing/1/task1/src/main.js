import { createApp, reactive } from 'vue'
import App from './App.vue'
import router from './router'

const state = reactive({
  todos: JSON.parse(localStorage.getItem('todos') || '[]')
})

const app = createApp(App)
app.provide('state', state) 
app.use(router)
app.mount('#app')