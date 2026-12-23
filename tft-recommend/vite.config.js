import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  // [추가] 개발 서버 설정 
  server:{
    //proxy : /api 로 시작하는 요청은 vite가 대신 
    // SpringBoot(8100)에게 전달
    proxy:{
      '/api':'http://localhost:8100',
    },
  },
})
