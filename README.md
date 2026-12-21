# Venue Vendors

I worked on the hirer pages, registration, sign-in and admin backend for a team venue booking app. Here you can follow a booking from the initial request through to the admin report.

The Hall is already booked for 11 am. You can still request it, but you can't approve the second booking. Request the Courtyard for the same time and you can see it appear in the report below.

<img src="booking-desk.png" width="620" alt="Booking desk showing a second Hall request still pending and the Courtyard approved for 11 am">

## Run it locally

With Node 24.2 or later, run `node server.ts` and open [the booking desk](http://127.0.0.1:3000). There's nothing to install. Restart the server to get the original bookings back.

Run `node --test bookings.test.ts` for the database and HTTP tests.

## Working out the busiest time

My original report counted the most popular day and the most popular time separately. Say Monday has the most bookings, spread across the day, and 10 am is busy every other day of the week. Put those results together and you get Monday at 10 am. It's quite possible nobody booked it.

[The report here](bookings.ts) counts the day and time together. It also uses Melbourne time for both. A booking at 11 pm on Sunday in UTC starts at 10 am on Monday here in January, or 9 am in July. I wanted the report to give the same answer on my laptop and on the server.

Only approved bookings count. If two slots tie, the report picks the first alphabetically. A booking can start as soon as another one finishes. SQLite checks for overlaps and approves the request in one statement.

## About this version

The team app used Next.js, Express, Apollo and TypeORM with SQL Server. I used AI assistance to put this local example together with synthetic bookings and an in-memory SQLite database. You can try both sides of the booking from one page. There's no login, so keep it on localhost.
