import './assets/main.css'
import { createApp } from 'vue'
import App from './App.vue'
import InlineSvg from 'vue-inline-svg';

// Vuetify
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

const vuetify = createVuetify({
  components,
  directives,
})
const application = createApp(App)
application.component('inline-svg', InlineSvg)
application.use(vuetify).mount('#app')
