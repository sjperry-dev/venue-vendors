# Venue Vendors

**[Try the booking demo](https://sjperry-dev.github.io/venue-vendors/)** · No sign-in required.

Choose a venue, submit a request and approve it under **Applications**. Banksia Hall is already booked from 11 am to 1 pm today. Try the same time at The Foundry, then check **Reports**.

The browser demo uses fictional bookings and keeps changes in this tab until you reset it or close the tab. The local version below runs the approval check in SQLite.

## The original application

Venue Vendors is a React app (Next.js, TypeScript) that lets people find a room for an event, rank their preferred venues and apply for a booking. Built with Brandon Tan for RMIT Full Stack Development (COSC2758). Brandon worked on the vendor and admin frontends; I worked on the hirer pages, registration, sign-in and the admin backend.

The original build was Next.js and React (TypeScript) with an Express and GraphQL admin server and SQL Server. This repo has a smaller TypeScript and SQLite demo you can run with nothing to install, plus the original React components running against fictional records in the screenshots.

[All seven screenshots](screenshots.md) · [Architecture and reporting](report.md) · [Run the local demo](#local-booking-demo)

![Hirer dashboard with Banksia Hall selected first and The Foundry second](screenshots/venues.png)

The order you click the venues in matters. Here I picked Banksia Hall first, even though The Foundry appears first in the results. When I confirm the selection, Banksia Hall becomes the primary venue on the application.

![Application for a summer benefit concert at Banksia Hall with The Foundry as the second preference](screenshots/application.png)

These are the original React components running locally with fictional records. The [screenshot gallery](screenshots.md) also shows the account forms, application history and both admin reports.

## Local booking demo

The code here is a smaller TypeScript and SQLite example. You can try both sides of a booking without setting up the original Next.js clients, Express and Apollo servers or SQL Server database.

With Node 24.2 or later, run `node server.ts` and open [the booking desk](http://127.0.0.1:3000). There's nothing to install.

1. Request the Hall at 11 am and click **Approve**. It's already booked. The second request stays pending and the Hall still has two approved bookings.
2. Request the Courtyard at 11 am and approve it. The Courtyard now appears in the report, as in the screenshot below.
3. Restart the server to reset the bookings.

<details>
<summary>View the local demo after approval</summary>

![Local booking desk showing the pending Hall request and approved Courtyard booking](booking-desk.png)

</details>

Run `node --test *.test.ts` to check overlaps, adjacent bookings, Melbourne times and the HTTP workflow. The [Chrome check](.github/workflows/check.yml) also runs the steps above and captures the page.

## A problem with my original report

I counted the most popular weekday and the most popular time separately. Monday might win for the day and 10 am for the time, even if nobody ever booked Monday at 10. The [worked example](report.md#the-booking-that-never-happened) shows how that happens.
