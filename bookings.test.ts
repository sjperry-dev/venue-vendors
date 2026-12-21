import test from 'node:test'
import assert from 'node:assert/strict'
import {ledger} from './bookings.ts'
import {demo} from './server.ts'
import {once} from 'node:events'

function request(start:string,room='Hall'){
  const t=Date.parse(start+'Z')
  return {room,start:new Date(t).toISOString(),end:new Date(t+3600000).toISOString()}
}
test('overlaps, adjacent bookings and repeat approval', t=>{
  const db=ledger()
  t.after(db.close)
  const first=db.book(request('2026-12-20T23:00'))
  assert.deepEqual(db.snapshot().reports,[])
  db.approve(first)
  assert.throws(()=>db.approve(first))
  assert.throws(()=>db.approve(db.book(request('2026-12-20T23:30'))))
  db.approve(db.book(request('2026-12-21T00:00')))
  db.approve(db.book(request('2026-12-20T23:00','Studio')))
  assert.deepEqual(db.snapshot().reports[0],{room:'Hall',total:2,peak:'Monday 10:00–11:00',count:1})
})
test('winter and summer use the same Melbourne wall time', t=>{
  const db=ledger()
  t.after(db.close)
  for(const start of ['2026-07-06T00:00','2026-12-20T23:00'])
    db.approve(db.book(request(start)))
  assert.equal(db.snapshot().reports[0].count,2)
})
test('reject bad rooms, ambiguous dates and empty intervals',t=>{
  const db=ledger(), r=request('2026-07-06T00:00')
  t.after(db.close)
  for(const override of [{room:'Roof'},{start:'2026-01-01'},{end:r.start}])
    assert.throws(()=>db.book({...r,...override}))
})
test('request and approve through HTTP',async t=>{
  const app=demo().listen(0,'127.0.0.1')
  await once(app,'listening')
  t.after(()=>{app.close()})
  const address=app.address()
  if(!address || typeof address==='string') throw Error('Missing port')
  const url='http://127.0.0.1:'+address.port
  const post=(path:string,body:unknown)=>fetch(url+path,{method:'POST',
    headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
  assert.match(await (await fetch(url)).text(),/Booking desk/)
  assert.equal((await post('/bookings',{})).status,400)
  const result=await (await post('/bookings',request('2026-12-21T00:00','Courtyard'))).json()
  const id=result.requests.find((row:{approved:number})=>!row.approved).id
  assert.equal((await (await post('/approve',{id})).json()).reports.length,3)
  assert.equal((await post('/approve',{id})).status,400)
})
