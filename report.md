# From a booking request to the admin report

Sam Perry · [Run the booking desk](README.md)

The original Venue Vendors project had two audiences. A hirer needed to find a venue and apply for a time. An administrator wanted to see which venues were being used and who was booking them.

## The team application

I worked on the hirer experience, including registration and sign-in, and on the admin backend. My teammate handled the vendor features and the admin frontend. Both clients used Next.js. They reached the same booking data through different APIs.

```mermaid
flowchart TD
  H[Hirer and vendor pages] -->|REST| E[Express]
  A[Admin pages] -->|GraphQL| G[Apollo Server]
  E -->|TypeORM| S[(SQL Server)]
  G -->|TypeORM| S
```

For the venue report, my GraphQL resolver fetched approved applications with the venue attached, grouped them by venue ID, then ranked the top three by booking count. The applicant report grouped requests by applicant and counted successful bookings separately. A request on its own wasn't evidence that the venue had been used.

## The booking that never happened

These seven bookings are a small example of the problem with the first report. All are for the same room, in Melbourne time. Each number is the count of approved one-hour bookings starting at that time.

| Day | 10 am | 11 am | Noon | 1 pm | Total |
| --- | ---: | ---: | ---: | ---: | ---: |
| Monday | 0 | 1 | 1 | 1 | 3 |
| Tuesday | 2 | 0 | 0 | 0 | 2 |
| Wednesday | 1 | 0 | 0 | 0 | 1 |
| Thursday | 1 | 0 | 0 | 0 | 1 |
| **Total** | **4** | **1** | **1** | **1** | **7** |

Monday was the busiest day. Four bookings started at 10 am. Reading those two results as the busiest slot would give Monday at 10 am, the one empty cell in Monday's row.

In [bookings.ts](bookings.ts) I count the weekday and time range together. Tuesday 10–11 am wins with two bookings on separate dates. Ties are resolved alphabetically. One limitation remains. Two short bookings count twice as much as one all-day booking. To measure utilisation I'd sum the occupied minutes and compare those with the available hours.

## Which day does a booking belong to?

A booking at 11 pm on Sunday in UTC starts at 10 am on Monday in Melbourne in January and 9 am on Monday in July. I wanted the report to give the same answer on my laptop and on the server. Both the original resolver and the demo format the weekday and time in `Australia/Melbourne`.

The [winter and summer test](bookings.test.ts) looks at the reverse case. Two different UTC start times represent the same local hour in different seasons. The report should count them together.

## What the local example changes

The browser sends a request to [the Node server](server.ts). A pending request reserves nothing. On approval, SQLite checks for an existing booking in the same room and updates the request in one statement. The other booking must start before this one ends and finish after this one starts to count as a clash. That leaves room for an 11 am booking immediately after a 10–11 am booking.

The synthetic demo has a single operator, a fixed day in the interface and no persistent accounts. The screenshot shows that demo. I haven't run the original SQL Server system as part of this review. The diagram describes its source structure and the table is a worked example, not customer data.
