import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { inspectAttr } from 'kimi-plugin-inspect-react'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  // 部署到 GitHub Pages 项目页：仓库名作为基路径；本地开发用根路径，保证预览直接可访问
  base: command === 'build' ? '/quant-hunter/' : '/',
  plugins: [inspectAttr(), react()],
  server: {
    host: "127.0.0.1",
    port: 3002,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
