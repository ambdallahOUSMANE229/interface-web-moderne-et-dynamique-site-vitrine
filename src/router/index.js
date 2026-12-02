import {createRouter, createWebHistory} from "vue-router";
import Home from '../view/Home.vue';
import contact from '../view/contact.vue';
import notFound from '../view/notFound.vue';
import productDetails from '../view/ProductDetails.vue';

const routes = [
    {
        path: "/",
        name: "Home",
        component: Home
    },

    {
        path: "/Contactez-nous",
        name: "contact",
        component: contact,
        alias: "/contact"
    },

    {
        path: "/Product/:nameProduct",
        name: "product-details",
        component: productDetails,
        props: true
    },

    {
        path: "/:catchAll(.*)",
        component: notFound
    }
]


const router = createRouter({
    history : createWebHistory(),
    routes
})

export default router