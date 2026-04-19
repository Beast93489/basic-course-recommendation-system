import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // If you name your GitHub repository something other than "course-recommender", 
  // you will need to change this base path to match the repository name!
  base: '/course-recommender/', 
  plugins: [react()],
})
