import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import basicSsl from '@vitejs/plugin-basic-ssl'
import http from 'node:http'
import { isIP } from 'node:net'
import path from 'path'

const HOSTS = ['dltsai.com', 'frontend-dev.dltsai.com']

// 啟用 HTTPS 時 Vite 會略過 allowedHosts 檢查，所以自行檢查；另外放行本機與 IP 直連。
const isAllowedHost = (host = '') => {
  const name = host.replace(/:\d+$/, '').replace(/^\[|\]$/g, '')
  return HOSTS.includes(name) || name === 'localhost' || isIP(name) !== 0
}

// Vite 只能監聽一個 port，另開 port 80 讓 HTTP 也走同一套 middleware（含 /api proxy）。
const serveHttp = () => ({
  name: 'serve-http',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      // HTTP/2 用 :authority 取代 Host
      if (isAllowedHost(req.headers[':authority'] ?? req.headers.host)) return next()
      res.statusCode = 403
      res.end('Blocked host')
    })
    // middleware mode（例如 Vitest）沒有 httpServer
    server.httpServer?.once('listening', () => {
      const httpServer = http.createServer(server.middlewares)
      // HMR 的 WebSocket 掛在 HTTPS server 上，這裡轉送過去
      httpServer.on('upgrade', (...args) => server.httpServer.emit('upgrade', ...args))
      httpServer.on('error', (error) => server.config.logger.error(`HTTP port 80: ${error.message}`))
      httpServer.listen(80)
      server.httpServer.once('close', () => {
        httpServer.close()
        httpServer.closeAllConnections()
      })
    })
  }
})

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), basicSsl({ domains: HOSTS }), serveHttp()],
  server: {
    port: 443,
    strictPort: true,
    host: true,
    allowedHosts: HOSTS,
    proxy: {
      '/api': {
        target: 'http://backend',
        changeOrigin: false
      }
    },
    warmup: {
      clientFiles: ['./src/index.jsx']
    }
  },
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    }
  },
  build: {
    outDir: 'build',
    assetsDir: 'static',
  },
  define: {
    // 只定義需要的環境變數，避免安全風險
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV),
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
    // Node 25+ 預設啟用 Web Storage，沒有 --localstorage-file 時 localStorage 為 undefined，
    // 且會蓋過 jsdom 的實作；關掉它讓測試使用 jsdom 的 localStorage。
    execArgv: ['--no-experimental-webstorage'],
  }
})
