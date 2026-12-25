# What is Zilloscope?

Zilloscope is a family of LED matrix displays for Home Assistant, built on ESPHome. A display shows the time, the
weather or animated effects. It shows the notifications of your automations, and it can receive a stream of pixels
sent by another program.

![Megazillo's clock](/media/megazillo/views/clock.webp)

## One core, several displays

Zilloscope is not a display. It is the common core of several displays, each with its own size and style.

| Part | What it brings |
|---|---|
| **The core** | what every display does the same way: the modes, the notifications, the brightness, the pixel stream, the entities and services Home Assistant sees, the dashboard card |
| **A display project** | what depends on its size: its screens, its effects, its hardware |

So every display is driven the same way from Home Assistant. An automation written for one works on another, apart
from the device's name.

## The displays that exist

| Display | Size | LEDs | Board |
|---|---|---|---|
| **Megazillo** | 192 × 64 | six 64 × 32 HUB75 panels | ESP32-S3 |
| **Zillominee** | 35 × 25 | a WS2815 strip | ESP32 |
| **[Zilloscope 32 × 8](/user/projects/zillo)** (work in progress) | 32 × 8 | to be completed | to be completed |

The pictures in this guide come from Megazillo. The Zillominee does the same things, with its own drawings. The
[Projects using Zilloscope](/user/projects/) section presents each display.

## What a display does

| Feature | In short |
|---|---|
| **Modes** | the display shows one mode at a time: the clock, the weather, the effects or the drawing |
| **Effects** | animations of each display’s own: fire, snow, plasma, northern lights… See those of [Megazillo](../projects/megazillo-effects) and of [the Zillominee](../projects/zillominee-effects) |
| **Drawing** | drawing on the display from its web page, keeping the drawings and showing them again |
| **Notifications** | a text that interrupts the mode, then the mode comes back; they wait their turn |
| **Brightness** | from 0 to 100 %, and a switch to turn the screen off |
| **Pixel stream** | a program sending images over E1.31 (sACN) takes the screen, then gives it back |
| **System screens** | the start, the wait for the network, the progress of an update |
| **Optional hardware** | depending on its board: a battery-backed clock, light, motion or presence sensors, a microSD card, a speaker, microphones |

The [Everyday use](./everyday-use) page shows each of these features.

## In Home Assistant

A display is an ESPHome device. Home Assistant discovers it on the network, then:

- its **entities** give the mode, the effect, the brightness and the state of the screen;
- its **services** change the mode or the effect and send notifications, from your automations;
- the **card** `zilloscope-card` shows the display live in a dashboard, with the same pixels as the device.

An add-on, Zilloscope Cast, adds casting from a phone (DLNA) and a relay for the pixel stream. The
[Home Assistant integration](/user/home-assistant/overview) section describes all of this.

## Its web page

Each display also serves its own page, built into its firmware and served by ESPHome’s built-in web server, to open in a browser of the network: the display live, its modes, effects and
brightness, drawing, the setting up of its optional hardware, its logs. It works without Home Assistant. The
[web page](/user/web/overview) section describes it.

## The two guides

| Guide | For whom |
|---|---|
| **User guide** (this one) | you have a display and want to use it in Home Assistant |
| [Developer guide](/dev/start/overview) | you want to build a display, write your own effects or screens, or work on the repository |
