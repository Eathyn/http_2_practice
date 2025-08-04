import http from 'http'

const server = http.createServer((req, res) => {
  // cors
  res.setHeader('Access-Control-Allow-Origin', '*')
  if (req.method === 'OPTIONS') {
    res.writeHead(204)
    res.end()
    return
  }
  
  const url = new URL(req.url, `http://${req.headers.host}`)
  if (url.pathname === '/slow') {
    setTimeout(() => {
      res.writeHead(200, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ 
        message: 'slow response',
      }))
    }, 3000)
  } else if (url.pathname === '/fast') {
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ 
      message: 'fast response',
    }))
  } else {
    res.writeHead(404)
    res.end()
  }
})

const port = 3000
server.listen(port, () => {
  console.log(`http://localhost:${port}`)
})
