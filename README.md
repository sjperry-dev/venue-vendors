# Venue Vendors · Which hour is busiest?

I worked on the hirer pages, registration, sign-in and admin backend for a team venue booking app. My original report counted popular weekdays and time slots separately. Put the two winners together and you can end up advertising a peak hour that nobody booked.

This local version counts the **weekday and time slot as a pair**. It also lets you try both sides of a booking. It was built with AI assistance for the portfolio using synthetic data. The original team application used Next.js, Express, Apollo and TypeORM with SQL Server. This version uses Node and in-memory SQLite so you can run it without accounts or a database server.

## Try a clash

With Node 24.2 or later, run `node server.ts` and open [the booking desk](http://127.0.0.1:3000). No packages to install. Run `node --test bookings.test.ts` for the database and HTTP tests.

Request the Hall at 11 am and try to approve it. The Hall is taken. Request the Courtyard for the same hour and approve it. Only the second approval should change the report. Restart to reset.

```mermaid
flowchart TD
  A[Booking desk] -->|POST /bookings| B[Pending request]
  B -->|POST /approve| C{Room free?}
  C -->|No| B
  C -->|Yes| D[Approved in SQLite]
  D --> E[Group by Melbourne weekday and slot]
  E --> A
```

The overlap check and update run in one SQL statement. One booking can finish exactly when the next starts. The API accepts UTC ISO timestamps with milliseconds. The report converts both endpoints to Melbourne time and breaks frequency ties alphabetically. Repeated clock hours at the end of daylight saving count as the same local slot if both endpoints match.

The page is a single-day exercise with a shared operator. There is no authentication or persistent storage. Keep it on loopback. The report counts bookings, so two half-hour bookings would outrank one all-day event.
