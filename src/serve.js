import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {extname} from 'node:path'
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.mp4':'video/mp4','.woff2':'font/woff2'}
createServer(async(req,res)=>{
  try{
    const name=new URL(req.url,'http://localhost').pathname.replace(/^\/Event-planner\//,'/').slice(1)||'index.html'
    if(!/^(assets\/)?[\w.-]+$/.test(name)) throw Error()
    const data=await readFile('docs/'+name)
    const range=/bytes=(\d+)-(\d*)/.exec(req.headers.range||'')
    const start=range?Number(range[1]):0
    const end=range?.[2]?Math.min(Number(range[2]),data.length-1):data.length-1
    if(range) res.setHeader('Content-Range',`bytes ${start}-${end}/${data.length}`)
    res.writeHead(range?206:200,{'Content-Type':types[extname(name)],'Accept-Ranges':'bytes','Content-Length':end-start+1})
    res.end(data.subarray(start,end+1))
  }catch{res.writeHead(404).end()}
}).listen(4176,'127.0.0.1',()=>console.log('http://127.0.0.1:4176/Event-planner/'))
