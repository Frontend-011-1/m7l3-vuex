import { createApp } from 'vue'
import App from './App.vue'
import store from './store/store'

import 'bootstrap/dist/css/bootstrap.min.css' // css styles
import 'bootstrap' // js

createApp(App)
  .use(store)
  .mount('#app')
