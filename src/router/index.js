// 匯入 web history 路由
import { createWebHistory, createRouter } from 'vue-router'

// 匯入視圖組件
import HomeView from '../HomeView.vue'
import AboutView from '../AboutView.vue'
import ContactView from '../ContactView.vue'

// <!--home 對應到 HomeView.vue-->
// <!--about 對應到 AboutView.vue-->
const routes = [
    { path: '/', name: "home",component: HomeView },
    { path: '/about', name:"about", component: AboutView },
    { path: '/contact', name:"contact", component: ContactView },
]

    // <!--建立路由實例化-->
const router = createRouter({
    history: createWebHistory(),
    routes,
})

export default router