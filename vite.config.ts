import { defineConfig } from 'vite';

// GitHub Pages 網址為 https://milktea712073.github.io/shopping-agent/
// 本機開發（npm run dev）時用根目錄，建置時才加上 repo 名稱
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/shopping-agent/' : '/',
}));
