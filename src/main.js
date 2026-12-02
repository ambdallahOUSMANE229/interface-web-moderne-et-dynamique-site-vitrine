

import { createApp } from 'vue'
import App from './App.vue'
import Product from './components/Product.vue'
import router from './router'

const app = createApp(App)
app.component("product", Product)
app.use(router)
app.mount('#app')

