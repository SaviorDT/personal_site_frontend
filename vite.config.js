import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 80,
    host: true,
    allowedHosts: [
      'dltsai.com'
    ],
    proxy: {
      '/api': {
        target: 'http://backend.com',
        changeOrigin: false
      }
    },
    hmr: {
      protocol: 'wss',
      host: 'frontend-dev.dltsai.com',
      clientPort: 443
    }
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    }
  },
  build: {
    outDir: 'build',
    assetsDir: 'static',
  },
  esbuild: {
    loader: 'jsx',
    include: [
      // 讓 .js 檔案也支援 JSX
      'src/**/*.js',
      'src/**/*.jsx'
    ]
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: {
        '.js': 'jsx',
      },
    },
  },
  define: {
    // 只定義需要的環境變數，避免安全風險
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV),
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
    poolOptions: {
      forks: {
        // Node 25+ 預設啟用 Web Storage，沒有 --localstorage-file 時 localStorage 為 undefined，
        // 且會蓋過 jsdom 的實作；關掉它讓測試使用 jsdom 的 localStorage。
        execArgv: ['--no-experimental-webstorage'],
      },
    },
  }
})
