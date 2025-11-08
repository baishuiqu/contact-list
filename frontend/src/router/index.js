import { createRouter, createWebHistory } from 'vue-router'
import ContactList from '../views/ContactList.vue'
import ContactForm from '../views/ContactForm.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'list',
      component: ContactList
    },
    {
      path: '/add',
      name: 'add',
      component: ContactForm
    },
    {
      path: '/edit/:id',
      name: 'edit',
      component: ContactForm,
      props: true
    }
  ]
})

export default router