import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
// import router from './router'
import { useCourseStore } from './stores/courseStore'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
// app.use(router)

// Testdaten beim Start der Anwendung in den Store laden
useCourseStore(pinia).loadTestData()

app.mount('#app')
