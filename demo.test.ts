import {test} from 'node:test'
import assert from 'node:assert/strict'
import {approve, reports} from './docs/booking.js'

const booking = {venue:'Banksia Hall', date:'2027-01-04', start:10, end:12, approved:true}

test('only approved bookings block the same venue on the same date', () => {
  const rows = [booking]
  for (const change of [{start:9,end:11}, {start:11,end:13}, {start:9,end:14}, {}]) {
    const candidate = {...booking, ...change, approved:false}
    assert.throws(() => approve(rows,candidate), /Already booked/)
    assert.equal(candidate.approved,false)
  }
  for (const change of [{start:12,end:13}, {date:'2027-01-05'}, {venue:'Studio Eight'}]) {
    const candidate = {...booking, ...change, approved:false}
    approve(rows,candidate)
    assert.ok(candidate.approved)
  }
})

test('reports count complete slots and ignore pending requests', () => {
  const rows = [booking, {...booking,date:'2027-01-11'}, {...booking,approved:false}]
  assert.deepEqual(reports(rows)[0], {name:'Banksia Hall', total:2, peak:'Monday 10:00–12:00'})
})
