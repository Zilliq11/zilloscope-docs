# The HUB75 output

Megazillo drives six 64 × 32 HUB75 panels (192 × 64 in all) at **30 frames a second** from an ESP32-S3. This page
says how, and what is left of it for the effects.

## The driver

ESPHome’s `hub75` component builds on the **esp-hub75** library. ESPHome 2026.11.3 provides version 0.3.5, whose
frames can only live in internal RAM. Version 0.4.0 can put them in **PSRAM** (two frames, double buffered: 96 KB each
in 8 bits, 120 KB in 10), provided the PSRAM is octal at 80 MHz.

Megazillo needs at least **0.4.2**, which draws whole frames in the order of the DMA buffers (a change from Megazillo’s fork,
merged upstream: [esp-hub75 #201](https://github.com/esphome-libs/esp-hub75/pull/201)): in 8 bits, a frame goes to the panels in **13.7 ms** instead of 29 at the 16 MHz clock.

```yaml
esp32:
  variant: esp32s3
  flash_mode: opi
  framework:
    type: esp-idf
    components:
      - name: esphome/esp-hub75
        source: https://github.com/docteurzoidberg/esp-hub75.git   # temporary, see below
        path: components/hub75
        ref: f999651036e8b788893fb21ee468c7519bde1923
    sdkconfig_options:
      CONFIG_HUB75_EXTERNAL_FRAMEBUFFERS: y
      CONFIG_HUB75_LSB_OE_WEIGHTING: y

psram:
  mode: octal
  speed: 80MHz
```

ESPHome reports a version conflict: it is expected, until ESPHome provides a recent enough version itself.

### The number of colours

To refresh the panels often enough, the driver sends the lowest bits of each colour only once, and lights them all for
the same time: of the 256 values of a colour, **33** levels are left on Megazillo, and gradients show bands. The option
`HUB75_LSB_OE_WEIGHTING` lights each of these bits half as long as the next one: **174** levels, at the same refresh
rate and with the same output time, for a white about 6 % dimmer.

With the option, more bits per colour give more levels, above all in the dark. Megazillo runs in **10 bits**:

| Per colour, with the option | 8 bits | 10 bits (Megazillo) | 12 bits |
|---|---|---|---|
| levels, of 256 values, at Megazillo’s usual brightness (30 %) | 174 | **236** | 253 |
| of them for the values 0 to 63 | 12 | **44** | 61 |
| refreshes a second, at 16 MHz | 77 | 72 | 69 |
| white dimmer by about (calculated) | 6 % | 11 % | 16 % |

The levels and the refresh rates in 8 and 10 bits come from the output signal measured on the board, those in 12 bits
are calculated; the light itself was not measured. By eye, the dark trails of the fireworks are clearly better in 10
bits than in 8, and only a little more in 12. At the lowest brightness the shortest bits can no longer be told apart:
210 levels in 10 bits at 10 %.

Above 8 bits, esp-hub75 leaves its fast whole-frame drawing and goes back to drawing pixel by pixel: on a bench
without the core, a 10-bit frame took 35 ms to reach the panels, too long for 30 frames a second. Megazillo’s fork
draws whole frames the fast way up to 12 bits: 12 ms in 10 bits, against 9 in 8.

Neither the option nor this drawing is in esp-hub75 yet. **For now**, Megazillo takes the driver from its fork (0.4.2,
the changes merged since, and these two); it will go back to an esp-hub75 release once they are merged upstream.

## The display

```yaml
display:
  - platform: hub75
    id: matrix
    panel_width: 64
    panel_height: 32
    layout_cols: 3
    layout_rows: 2
    layout: TOP_RIGHT_DOWN
    double_buffer: true
    bit_depth: 10
    clock_speed: 16MHZ
    auto_clear_enabled: false      # the core writes whole frames
    update_interval: never         # the core pushes a frame at each step
```

| Setting | Why |
|---|---|
| `update_interval: never`, `auto_clear_enabled: false` | the core pushes a whole frame at each step |
| no `brightness:` | the core sets the brightness (`max_brightness` × Home Assistant’s percentage, 0 when off) |
| `double_buffer: true`, `bit_depth: 10` | no tearing; 10 bits per colour, 236 levels (above) |

## The clock and its limits

The HUB75 clock sets the panels’ refresh rate, and what the DMA reads from PSRAM:

| Clock | Refreshes per second | Frame to the panels | Result |
|---|---|---|---|
| 20 MHz | 96 | 11.6 ms | an effect that worked the PSRAM hard (plasmas, bubbles) starved the DMA: the output stopped, the panels stayed dark until a restart |
| **16 MHz** | 77 in 8 bits, 72 in 10 | 13.7 ms in 8 bits | the output never stopped |

Megazillo runs at 16 MHz. An effect that moves a lot of memory is watched on the panels, not only timed: the loop sees
nothing when the output stops.

## The chain of panels

The chain, seen from the front, starts at the top right panel, goes to the top middle, the top left, then the bottom
left, the bottom middle, the bottom right; the bottom row is mounted **upside down** (short ribbons). That is
`layout: TOP_RIGHT_DOWN`. If the bottom row were upright, fed from the top left to the bottom right:
`TOP_LEFT_DOWN_ZIGZAG`.

**The colours.** Megazillo’s panels take green and blue swapped (RBG order: amber `#ffb000` showed pink): the
board’s G pins go to blue, the B pins to green, in the YAML.

## The budget left

In the device’s loop, per frame, measured in 8 bits: the HUB75 output 13.7 ms (15.4 at worst), the core’s tick about
3 ms, the other components about 1.5 ms (the inertial unit’s reading among them, 0.64 ms). About 14 ms are left for an
effect: aim **under 12 ms** ([Fast on the ESP32](/dev/custom/component-performance)). The loop runs continuously,
without ESPHome’s pause ([Steps and determinism](/dev/architecture/steps-and-determinism)).

In 10 bits the output takes longer (about 3 ms more on the bench; not measured in the loop), and it is an effect’s
**worst** frame that counts. Two of Megazillo’s effects missed steps in 10 bits and were made lighter, at identical
pixels: `life`, whose average was 9 ms but whose worst frame took 17 (0.4 % of its steps late; 5.5 ms and 9 since), and
the Earth of `orrery_orbit`, at 12.5 ms a frame (1.3 % late; 11.9 ms since, and none late). The Earth is the heaviest
frame of the display, with little margin left; the other effects measured, whose worst frame stays under 13 ms, miss
no step.

## How many panels

On the Waveshare ESP32-S3-RGB-Matrix, in 8 bits at 16 MHz, with 64 × 32 panels at 1/16 scan, two limits fall at the
same place: **about 16,000 pixels, that is 8 panels** (256 × 64). Megazillo, with its 6, keeps a margin. These are
estimates, drawn from Megazillo’s measurements:

- **The refresh.** The DMA continuously sends a fixed number of pixels a second, for a given clock, depth and scan:
  77 refreshes a second for 12,288 pixels at 16 MHz, 96 at 20 MHz. Each extra panel lowers them in proportion. Around
  15,800 pixels at 16 MHz, or 19,700 at 20 MHz, they drop under 60 Hz, and the panels start to flicker (8 panels:
  58 Hz; 12 panels: 38 Hz). What the DMA reads from PSRAM depends on the clock, not on the number of panels.
- **The processor, at each 33 ms step.** The HUB75 output costs about 1.1 µs a pixel (13.7 ms for 12,288): the
  frame’s copy and its conversion into bit planes. The effect adds 0.04 to 0.6 µs a pixel, and the core’s tick and
  the other components about 4.5 ms. Every effect therefore holds up to about 16,000 pixels, and the lightest up to
  21,000 to 25,000. To be measured: the core’s tick may grow with the frame.

In 10 bits, as Megazillo runs, the refresh is 6 % lower (72 a second for 12,288 pixels) and the output longer: both
limits come a little earlier.

Beyond that: `bit_depth: 6` or `7` raises the refresh a lot, at the cost of coarser gradients.

The fork and the pull request to esp-hub75: [Upstream](/dev/appendix/upstream).
