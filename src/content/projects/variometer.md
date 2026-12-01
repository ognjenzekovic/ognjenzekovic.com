---
title: Paragliding variometer
summary: A climb-and-sink instrument on a Raspberry Pi 5 that streams live to a web and mobile app, tested on a real flight.
context: Bachelor thesis, Faculty of Technical Sciences, Novi Sad
listContext: Bachelor thesis, 2025
role: Designed and built all of it alone, from the hardware to the web and mobile app
period: '2025'
stack: [Python, Flutter, Raspberry Pi 5, BMP390 sensor, WebSocket, REST]
listStack: [Python, Flutter, Raspberry Pi 5, WebSocket]
links:
  - label: Source on GitHub
    href: https://github.com/ognjenzekovic/variometar
order: 4
visual: variometer
---

## What it is

A variometer tells a paraglider pilot whether they're climbing or sinking. That's how you find thermals, the rising air that keeps you flying. I'm a paragliding pilot, so for my bachelor thesis I built one.

## How it works

A BMP390 barometric pressure sensor sits on a Raspberry Pi 5. The Pi runs its own Wi-Fi hotspot, so it works in the field with no internet. It turns pressure readings into a climb or sink rate, smoothed over the last few readings, and streams the values live over WebSocket.

A buzzer beeps like a real variometer: a higher tone the stronger the climb, a low tone when sinking, silence in between. It saves each flight's statistics (highest and lowest altitude, strongest climb and sink, duration) and offers a REST API to list and delete flights. A web interface and a Flutter app for Android and iOS show the data.

## In the air

I took it on a real flight. The prototype was bulky and heavy, but it worked well.

## What's next

An idea I'd like to try: a Garmin watch app version.
