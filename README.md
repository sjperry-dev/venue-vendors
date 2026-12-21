# Venue Vendors

A local booking desk built with TypeScript, Node.js and SQLite. You can request a room, approve a booking and see which times are busiest.

I worked on the hirer pages, registration, sign-in and admin backend for the original team app. This smaller version lets you try both sides of a booking on one page.

[How the original services fit together](report.md) · [Booking and reporting code](bookings.ts) · [Automated tests](bookings.test.ts)

<img src="booking-desk.png" width="620" alt="Two requests for the Hall at 11 am with only one approved. The Courtyard is booked for the same time.">

## Try a double booking

With Node 24.2 or later, run `node server.ts` and open [the booking desk](http://127.0.0.1:3000). There's nothing to install.

1. Request the Hall at 11 am and click **Approve**. It's already booked. The second request stays pending and the Hall still has two approved bookings.
2. Request the Courtyard at 11 am and approve it. The Courtyard now appears in the report, as in the screenshot.
3. Restart the server to reset the bookings.

Run `node --test bookings.test.ts` to check overlaps, adjacent bookings, Melbourne times and the HTTP workflow. The [Chrome check](.github/workflows/check.yml) also runs the steps above and captures the page.

## A problem with my original report

I counted the most popular weekday and the most popular time separately. Monday might win for the day and 10 am for the time, even if nobody ever booked Monday at 10. The [worked example](report.md#the-booking-that-never-happened) shows how that happens.

I used AI assistance to build this version with synthetic bookings. It runs on localhost with an in-memory database and no login. The original four-service application is described in the report.
