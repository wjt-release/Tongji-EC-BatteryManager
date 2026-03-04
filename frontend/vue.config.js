const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  devServer: {
    port: 8080,
    host: '0.0.0.0',
    allowedHosts: 'all',
    hot: false,
    liveReload: false,
    client: {
      webSocketURL: 'auto://0.0.0.0:0/ws'
    },
    proxy: {
      '/': {
        target: 'http://localhost:5555',
        changeOrigin: true,
        ws: false
      }
    }
  }
})
