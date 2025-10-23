//import vue router
import { createRouter, createWebHistory } from 'vue-router';

//import axios
import axios from 'axios';

//default base URL / EndPoint API
axios.defaults.baseURL = "https://pipk.my.id";

//define a routes
const routes = [
    {
        path: '/',
        name: 'faq',
        component: () => import( /* webpackChunkName: "Faq" */ "../views/faq/Index.vue"),
    },
    {
        path: '/course',
        name: 'course',
        component: () => import( /* webpackChunkName: "CourseIndex" */ "../views/course/Index.vue"),
    },
    {
        path: '/faq/:id',
        name: 'topic',
        component: () => import( /* webpackChunkName: "faqTopic" */ "../views/faq/Topic.vue")
    },
    {
        path: '/topic/:id',
        name: 'problem',
        component: () => import( /* webpackChunkName: "Problem" */ "../views/faq/Problem.vue")
    },
    {
        path: '/cluster/:id',
        name: 'detail_course',
        component: () => import( /* webpackChunkName: "Problem" */ "../views/course/Course.vue")
    },
]

//create router
const router = createRouter({
    history: createWebHistory(),
    routes // <-- routes
})

export default router
