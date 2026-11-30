
import 'vuetify/styles';
import '@mdi/font/css/materialdesignicons.css';

import { createVuetify } from 'vuetify';
import * as components from 'vuetify/components';
import * as directives from 'vuetify/directives';

export default createVuetify({
  components,
  directives,

  theme: {
    defaultTheme: 'temaRoxo',

    themes: {
      temaRoxo: {
        dark: false,

        colors: {
          primary: '#6D45B8',
          secondary: '#9575CD',
          background: '#F7F6FA',
          surface: '#FFFFFF'
        }
      }
    }
  }
});
