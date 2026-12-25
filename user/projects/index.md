---
title: All projects
projects:
  - name: Zillominee
    link: /user/projects/zillominee
    image: /media/zillominee/cover.webp
    alt: The time on the Zillominee
    text: A small LED matrix for the living room, a variant of the original Zilloscope.
    facts:
      - { label: Size, value: 35 × 25 pixels (875 LEDs) }
      - { label: LEDs, value: a WS2815 strip wired as a serpentine }
      - { label: Board, value: ESP32 }
      - { label: Creator, value: DrZoid }
  - name: Megazillo
    link: /user/projects/megazillo
    image: /media/megazillo/views/clock.webp
    alt: Megazillo’s clock
    text: A wall display made of six HUB75 panels, the reference display of this site.
    facts:
      - { label: Size, value: "192 × 64 pixels (12,288 LEDs)" }
      - { label: LEDs, value: six 64 × 32 HUB75 panels }
      - { label: Board, value: ESP32-S3 }
      - { label: Creator, value: DrZoid }
  - name: Zilloscope 32 × 8
    link: /user/projects/zillo
    image: /media/zillo/cover.webp
    alt: The time on the Zilloscope 32 × 8
    text: "Work in progress: the original Zilloscope, in the simulator only for now."
    facts:
      - { label: Size, value: 32 × 8 pixels (256 LEDs) }
      - { label: Hardware, value: to be completed }
      - { label: Creator, value: DrZoid }
---

# All projects

Each display built on Zilloscope is a project, with its own size, hardware and drawings. They are all controlled the
same way from Home Assistant. Choose a project to see its hardware, its screens and its effects.

<ZsProjects />

## Your display here

Have you built a display on Zilloscope? The page [Add your project](./add-your-project) says what to send for it to
join this list.
