import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'

// 匯入路由
import router from './router'

// 註冊路由：掛載app
createApp(App)
.use(router)
.mount('#app')
