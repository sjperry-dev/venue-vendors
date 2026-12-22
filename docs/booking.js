// All times are Melbourne wall-clock hours. Bookings stay within a single day.
export const venues = [
  {name: 'The Foundry', suburb: 'Collingwood', capacity: 180, detail: 'Converted workshop with a stage and courtyard.'},
  {name: 'Banksia Hall', suburb: 'Northcote', capacity: 120, detail: 'Timber hall with a piano and sprung dance floor.'},
  {name: 'Studio Eight', suburb: 'Brunswick', capacity: 65, detail: 'Rehearsal space with a small recording booth.'}
]

export function approve(rows, request) {
  // As in the SQLite ledger, back-to-back bookings are allowed.
  if (rows.some(r => r.approved && r.venue === request.venue && r.date === request.date
    && r.start < request.end && r.end > request.start)) {
    throw Error('Already booked for part of this time. Try another hour or venue.')
  }
  request.approved = true
}

export function reports(rows) {
  return venues.map(({name}) => {
    const bookings = rows.filter(r => r.venue === name && r.approved)
    const slots = new Map()
    for (const r of bookings) {
      const weekday = new Date(r.date + 'T12:00:00Z').toLocaleDateString('en-AU', {
        weekday: 'long', timeZone: 'UTC'
      })
      const key = weekday + ' ' + hours(r)
      slots.set(key, (slots.get(key) || 0) + 1)
    }
    const peak = [...slots].sort(([a,n],[b,m]) => m-n || a.localeCompare(b,'en-AU'))[0]
    return {name, total: bookings.length, peak: peak?.[0]}
  }).sort((a,b) => b.total - a.total)
}

export function hours(r) {
  return r.start + ':00–' + r.end + ':00'
}
