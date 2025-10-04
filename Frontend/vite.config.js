import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api/v2/users/login': 'http://localhost:8000',
      '/api/v2/users/register': 'http://localhost:8000',
      '/api/v2/users/logout': 'http://localhost:8000',
      '/api/v2/users/UserDetails': 'http://localhost:8000',
      '/api/v2/users/update/github': 'http://localhost:8000',
      '/api/v2/users/update/linkedin': 'http://localhost:8000/',
      '/api/v2/users/submit-contact': 'http://localhost:8000',
    },
  },
});

