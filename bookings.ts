import { DatabaseSync } from 'node:sqlite'

export const rooms = ['Studio', 'Hall', 'Courtyard'] as const
type Request = { room: string, start: string, end: string }
const format = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('en-AU', { timeZone: 'Australia/Melbourne', ...options })
const day = format({weekday:'long'})
const time = format({hour:'2-digit', minute:'2-digit', hourCycle:'h23'})

function instant(value: string) {
  const stamp = Date.parse(value)
  if (!Number.isFinite(stamp) || new Date(stamp).toISOString() !== value)
    throw Error('Use an ISO UTC instant with milliseconds')
  return stamp
}

export function ledger() {
  const db = new DatabaseSync(':memory:')
  db.exec(`CREATE TABLE bookings(
    id INTEGER PRIMARY KEY, room TEXT NOT NULL, start INTEGER NOT NULL,
    end INTEGER NOT NULL CHECK(end > start), approved INTEGER DEFAULT 0)`)
  const book = ({room, start, end}: Request) => {
    if (!rooms.some(r => r === room)) throw Error('Unknown room')
    const a = instant(start), b = instant(end)
    if (b <= a) throw Error('End must be after start')
    return Number(db.prepare('INSERT INTO bookings(room,start,end) VALUES (?,?,?)')
      .run(room,a,b).lastInsertRowid)
  }
  function approve(id: number) {
    if (!Number.isSafeInteger(id)) throw Error('Invalid request number')
    // Check and write in one statement. Touching endpoints are fine.
    const result = db.prepare(`UPDATE bookings AS candidate SET approved=1
      WHERE id=? AND approved=0 AND NOT EXISTS (
        SELECT 1 FROM bookings AS other WHERE other.approved=1
        AND other.room=candidate.room AND other.start<candidate.end
        AND other.end>candidate.start)`).run(id)
    if (!result.changes) throw Error('Request unavailable or room already booked')
  }
  function snapshot() {
    const rows = db.prepare('SELECT * FROM bookings ORDER BY start,id').all() as
      {id:number, room:string, start:number, end:number, approved:number}[]
    const requests = rows.map(r => ({...r, weekday:day.format(r.start),
      slot:time.format(r.start)+'–'+time.format(r.end)}))
    const reports = rooms.flatMap(room => {
      const counts = new Map<string,number>()
      const bookings = requests.filter(r => r.approved && r.room === room)
      for (const r of bookings) {
        // Monday and 10am can both win without anyone booking Monday at 10.
        const key = r.weekday+' '+r.slot
        counts.set(key,(counts.get(key) ?? 0)+1)
      }
      const peak = [...counts].sort(([a,n],[b,m])=>m-n || a.localeCompare(b,'en-AU'))[0]
      return peak ? [{room,total:bookings.length,peak:peak[0],count:peak[1]}] : []
    }).sort((a,b)=>b.total-a.total)
    return {requests,reports}
  }
  return {book,approve,snapshot,close:()=>db.close()}
}
