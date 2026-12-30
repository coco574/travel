import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// './' 경로를 사용하면 GitHub Pages의 하위 경로(/저장소명/)에서도 에셋이 정상 로드됩니다.
export default defineConfig({
  plugins: [react()],
  base: './',
})
