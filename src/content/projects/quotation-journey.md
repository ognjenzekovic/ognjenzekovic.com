---
title: Partner-portal quotation journey
summary: Owned the journey partners use to quote and issue car-insurance policies, from API validation to redesigned pages.
context: Ominimo, Novi Sad
listContext: Ominimo, 2026
role: Backend Developer; owned the journey end to end
period: May 2026 – present
stack: [PHP, Laravel]
order: 1
visual: lifecycle
---

## What it is

Partners use Ominimo's partner portal to get a quote and issue a car-insurance policy. I owned that journey, both the backend and the pages. The product is car insurance for the Romanian market, built on bizHive, Ominimo's in-house insurance platform.

## What I did

- Aligned the journey's validation with the partner API, reworked how holder, owner and driver data are captured, added checks before an offer or a policy is issued, and redesigned the pages.
- Integrated the Romanian vehicle register (AIDA). At quote time it tells new vehicles from used ones and fills in the vehicle data, with mock data so the tests run without the live service.
- Built the service that notifies external integrators when their policies change, designed so each new integrator builds on the same service.
- Wrote policy change rules (such as licence plate removal and contract confirmation), refunds that depend on the state of a claim, and a fix for instalment dates on month-end policies.
- With the data science team, checked the 2026 reference tariff against the regulator's official table on about 150 test quotes, and applied the fixes.
- Wrote commands that simulate a claim, a premium change or a new vehicle number on staging and demo, so anyone can test those flows without waiting for real data.

## How I worked

Before writing code, I mapped the whole policy lifecycle, from the first quote to the end of a policy. I treated the portal as my area rather than a set of tickets: I went through it end to end, ranked the problems by how much they affected partners, and planned the follow-up work so the back-office pages would match the new journey.
