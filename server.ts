import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
import {ledger} from './bookings.ts'

export function demo(){
  const page = readFileSync(new URL('./index.html',import.meta.url))
  const db = ledger()
  for (const [room,hour] of [['Hall',0],['Studio',1],['Hall',1]] as const){
    db.approve(db.book({room,start:new Date(Date.UTC(2026,11,21,hour)).toISOString(),
      end:new Date(Date.UTC(2026,11,21,hour+1)).toISOString()}))
  }
  return createServer(async(req,res)=>{
    const send=(status:number,value:unknown)=>{
      res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'})
      res.end(JSON.stringify(value))
    }
    if (req.headers.host !== '127.0.0.1:'+req.socket.localPort) return send(403,'Local only')
    if(req.method==='GET' && req.url==='/'){
      res.writeHead(200,{'Content-Type':'text/html;charset=utf-8'})
      return res.end(page)
    }
    if(req.method==='GET' && req.url==='/bookings') return send(200,db.snapshot())
    if(req.method!=='POST'||!['/bookings','/approve'].includes(req.url??'')) return send(404,'Unknown route')
    if(req.headers['content-type']!=='application/json' ||
      (req.headers.origin && req.headers.origin!=='http://'+req.headers.host)) return send(403,'Local JSON only')
    try {
      let body=''
      for await(const chunk of req){body+=chunk;if(body.length>2048) return send(413,'Request too large')}
      const input=JSON.parse(body)
      if(req.url==='/bookings') db.book(input)
      else db.approve(input.id)
      send(200,db.snapshot())
    }catch(error){
      send(400,error instanceof Error && error.constructor===Error ? error.message : 'Invalid request')
    }
  }).on('close',db.close)
}
if(import.meta.main) demo().listen(3000,'127.0.0.1',()=>console.log('http://127.0.0.1:3000'))
