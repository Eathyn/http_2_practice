import http2 from 'http2'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const port = 3000
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const options = {
  key: fs.readFileSync('./key.pem'),
  cert: fs.readFileSync('./cert.pem'),
  allowHTTP1: true, // 允许HTTP/1.1回退
}

const server = http2.createSecureServer(options)

// 路由处理
server.on('stream', (stream, headers) => {
  const method = headers[':method']
  const urlPath = headers[':path']

  // 设置CORS头
  const responseHeaders = {
    'content-type': 'application/json',
    'access-control-allow-origin': '*',
    'access-control-allow-methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'access-control-allow-headers': 'Content-Type, Authorization',
  }

  if (method === 'GET') {
    if (urlPath === '/') {
      // 返回HTML文件
      const htmlPath = path.join(__dirname, 'index.html')
      fs.readFile(htmlPath, (err, data) => {
        if (err) {
          stream.respond({ ':status': 404 })
          stream.end('Not Found')
          return
        }
        stream.respond({
          ':status': 200,
          'content-type': 'text/html',
          'access-control-allow-origin': '*',
        })
        stream.end(data)
      })
    } else if (urlPath === '/api/data1') {
      stream.respond({ ':status': 200, ...responseHeaders })
      stream.end(JSON.stringify({
        source: 'data 1',
        timestamp: new Date().toLocaleDateString(),
      }))
    } else if (urlPath === '/api/data2') {
      stream.respond({ ':status': 200, ...responseHeaders })
      stream.end(JSON.stringify({
        source: 'data 2',
        timestamp: new Date().toLocaleDateString(),
      }))
    } else if (urlPath === '/api/data3') {
      stream.respond({ ':status': 200, ...responseHeaders })
      stream.end(JSON.stringify({
        source: 'data 3',
        timestamp: new Date().toLocaleDateString(),
      }))
    } else {
      stream.respond({ ':status': 404 })
      stream.end('Not Found')
    }
  } else if (method === 'OPTIONS') {
    // 处理CORS预检请求
    stream.respond({ ':status': 200, ...responseHeaders })
    stream.end()
  } else {
    stream.respond({ ':status': 405 })
    stream.end('Method Not Allowed')
  }
})

server.listen(port, () => {
  console.log(`HTTP/2 server running at https://localhost:${port}`)
})
