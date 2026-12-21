# Venue Vendors screenshots

[Back to the project](README.md) · [Read the technical report](report.md)

These screenshots come from the original team project. I worked on the hirer experience and the admin backend. Brandon Tan worked on the vendor features, visual design and admin frontend.

## Finding a venue

There are six venues here. I selected Banksia Hall, then The Foundry. The numbered buttons and preference list show the same order.

![Venue search, capacity and suitability filters with two ranked choices](screenshots/venues.png)

## Applying for a booking

The first choice carries through to the form. I've entered a three-hour concert for 100 guests.

![Hirer application with event details and both venue preferences](screenshots/application.png)

## Checking existing applications

**My events** opens beside the venue list. The concert has been approved and the rehearsal is still pending.

![My events showing one approved booking and one pending application](screenshots/events.png)

## Registration and sign-in

The role is chosen when the account is created. The screenshots show just the form panels.

| Create an account | Sign in |
| --- | --- |
| ![Registration with Hirer and Vendor options](screenshots/signup-form.png) | ![Sign-in form](screenshots/login-form.png) |

## Admin reports

I ran the two original reporting functions on 19 synthetic applications, 15 of them approved. The venue report counts approved bookings. The applicant report keeps the total as well, so you can see how many requests each person made.

| Top venues | Top applicants |
| --- | --- |
| ![Banksia Hall leads with seven approved bookings](screenshots/top-venues.png) | ![Alex Morgan has six approved bookings from eight requests](screenshots/top-applicants.png) |

The venue report shows the busiest weekday and time separately. [Here's why I changed that in the local demo.](report.md#the-booking-that-never-happened)

## How these were captured

The original React components, Material UI theme and styles were rendered in Chromium using a local Vite harness. Local adapters stood in for routing, authentication and data services. The admin previews received the output of the original resolver logic with an in-memory substitute for the application repository. The screenshots use fictional records and a fixed clock. They don't establish that the full server or sign-in flow was running.
