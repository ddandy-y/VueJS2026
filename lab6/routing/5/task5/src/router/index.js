import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AddView from '../views/AddView.vue'
import TaskView from '../views/TaskView.vue'
import DeleteTaskView from '../views/DeleteTaskView.vue'
import CompleteTaskView from '../views/CompleteTaskView.vue'
import AboutView from '../views/AboutView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomeView },
    { path: '/add', component: AddView },
    { path: '/about', component: AboutView },
    { path: '/task/:id/delete', component: DeleteTaskView },
    { path: '/task/:id/complete', component: CompleteTaskView },
    { path: '/task/:id', component: TaskView }
  ]
})

export default router