import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ['swiper'],
  },
  resolve: {
    alias: {
      'swiper/react': path.resolve(__dirname, 'node_modules/swiper/swiper-react.mjs'),
      'swiper/modules': path.resolve(__dirname, 'node_modules/swiper/modules/index.mjs'),
      'swiper/css': path.resolve(__dirname, 'node_modules/swiper/swiper.css'),
      'swiper/css/navigation': path.resolve(__dirname, 'node_modules/swiper/modules/navigation.css'),
      'swiper/css/pagination': path.resolve(__dirname, 'node_modules/swiper/modules/pagination.css'),
    },
  },
})
