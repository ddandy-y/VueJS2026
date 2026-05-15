import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AddView from '../views/AddView.vue'
import TaskView from '../views/TaskView.vue'
import DeleteTaskView from '../views/DeleteTaskView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomeView },
    { path: '/add', component: AddView },
    { path: '/task/:id/delete', component: DeleteTaskView },
    { path: '/task/:id', component: TaskView }
  ]
})

export default router