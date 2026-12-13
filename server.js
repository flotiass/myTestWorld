const http = require('node:http');
const server = http.createServer((req,res)=>{
 const pathname = new URL(req.url, 'http://localhost').pathname;
 console.log(req.method, pathname);
 if(pathname==='/health'){res.writeHead(200,{'Content-Type':'application/json'});return res.end(JSON.stringify({status:'ok'}));}
 if(pathname==='/favicon.ico'){res.writeHead(204);return res.end();}
 if(pathname!=='/' && pathname!=='/index.html'){res.writeHead(404);return res.end('Not found');}
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});
 res.end('<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>My Test World</title><style>body{font-family:system-ui,sans-serif;background:#101827;color:#eef2ff;display:grid;place-items:center;min-height:100vh;margin:0}main{padding:40px;max-width:480px}small{color:#86efac}p{line-height:1.7;color:#cbd5e1}</style><main><small>● SERVER ONLINE</small><h1>My Test World</h1><p>첫 번째 웹사이트에 오신 것을 환영합니다. GitHub와 Render를 이용한 서버 연결 테스트입니다.</p></main></html>');
});
server.listen(Number(process.env.PORT)||3000,'0.0.0.0');
