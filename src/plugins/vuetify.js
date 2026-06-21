import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

export default createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        colors: {
          primary: '#33aaff', // Основной цвет
          secondary: '#5CBBF6', // Второстепенный цвет
          background: '#f4f6f9',    // Сероватый фон для всего приложения v-main
        }
      }
    }
  }
})
