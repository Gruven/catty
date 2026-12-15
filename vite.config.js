import { defineConfig } from 'vite'
export default defineConfig({
  base: './',
  build: {
    rolldownOptions: {
      input: ['index.html', 'classic/index.html', 'garden/index.html'],
    },
  },
})
