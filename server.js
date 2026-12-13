const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const server = http.createServer((req,res)=>{
 const pathname = new URL(req.url, 'http://localhost').pathname;
 console.log(req.method, pathname);
 if(pathname==='/health'){res.writeHead(200,{'Content-Type':'application/json'});return res.end(JSON.stringify({status:'ok'}));}
 if(pathname==='/favicon.ico'){res.writeHead(204);return res.end();}
 if(pathname!=='/' && pathname!=='/index.html'){res.writeHead(404);return res.end('Not found');}
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});
 res.end(fs.readFileSync(path.join(__dirname, 'index.html')));
});
server.listen(Number(process.env.PORT)||3000,'0.0.0.0');
