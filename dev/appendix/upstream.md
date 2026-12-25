# Upstream

The core builds on other free projects, and gives back what it improves in them.

## What it takes

| Project | For |
|---|---|
| [ESPHome](https://esphome.io) | the firmware: network, Home Assistant API, OTA, LED and sensor drivers, web server |
| [esp-hub75](https://github.com/esphome-libs/esp-hub75) | the HUB75 panels’ output, through ESPHome’s `hub75` component |
| [Emscripten](https://emscripten.org) | the simulator and the mirrors in WebAssembly |
| [Lit](https://lit.dev), [Vite](https://vite.dev) | the display’s page and the card |
| [VitePress](https://vitepress.dev) | this site |

The core’s bitmap fonts are converted from free pixel fonts (`components/zilloscope_fonts/`).

## What it gives back

### ESPHome: E1.31 priorities

ESPHome’s `e131` component could not choose between several sources: the last one to arrive won. This project added
the E1.31 standard’s **source arbitration** to it (priority, CID, end of stream, data loss), off by default:

- the code’s pull request, [esphome/esphome#23329](https://github.com/esphome/esphome/pull/23329), and its
  documentation’s, [esphome/esphome.io#8261](https://github.com/esphome/esphome.io/pull/8261);
- **merged on 2026-11-27**, expected in ESPHome 2026.12.

The core rewrote the same rules in its own arbiter (`components/zilloscope/e131_arbiter.h`), so that the device, the
simulator and the add-on’s relay pick the same source as ESPHome ([E1.31](/dev/architecture/e131)).

### esp-hub75: fast drawing of a whole frame

To hold 30 frames a second on Megazillo, a pull request to esp-hub75 ([#201](https://github.com/esphome-libs/esp-hub75/pull/201)), merged on 2026-12-14 and
released in 0.4.2, adds a path for whole frames: the DMA buffers are walked in their own order, each word read and written once per bit plane. A frame
goes to the panels in 13.7 ms instead of 29, at 16 MHz, without changing anything else
([The HUB75 output](/dev/build/hub75)).

It came from Megazillo’s fork (tag `v0.4.0-fastdraw.1`), measured there first. Megazillo takes the driver in
its YAML, until ESPHome provides a recent enough version itself.

Two more changes are in the fork and not proposed upstream yet: the option `HUB75_LSB_OE_WEIGHTING`, which gives the
panels 174 levels a colour in 8 bits instead of 33, and the same fast drawing above 8 bits, which lets Megazillo run
in 10 bits (236 levels). Megazillo takes its driver from the fork meanwhile.

## The rules

A contribution to another project follows its rules. ESPHome, for example, refuses contributions by an autonomous
agent: the author understands and defends every line, and writes the description and the answers to reviews
themselves. The agent helps design, write and try locally; the person reviews, sends and answers.
