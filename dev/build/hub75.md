# The HUB75 output

Megazillo drives six 64 × 32 HUB75 panels (192 × 64 in all) at **30 frames a second** from an ESP32-S3. This page
says how, and what is left of it for the effects.

## The driver

ESPHome’s `hub75` component builds on the **esp-hub75** library. ESPHome 2026.11.3 provides version 0.3.5, whose
frames can only live in internal RAM. Version 0.4.0 can put them in **PSRAM** (two 96 KB frames in 8 bits, double
buffered), provided the PSRAM is octal at 80 MHz.

Megazillo needs at least **0.4.2**, which draws whole frames in the order of the DMA buffers (a change from Megazillo’s fork,
merged upstream: [esp-hub75 #201](https://github.com/esphome-libs/esp-hub75/pull/201)): a frame goes to the panels in **13.7 ms** instead of 29 at the 16 MHz clock.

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
        ref: 6c7311cc96c28b9af4b9ff90c087ab8863d598c7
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

The option is not in esp-hub75 yet. **For now**, Megazillo takes the driver from its fork (0.4.2, the changes
merged since, and this option); it will go back to an esp-hub75 release once the change is merged upstream.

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
    bit_depth: 8
    clock_speed: 16MHZ
    auto_clear_enabled: false      # the core writes whole frames
    update_interval: never         # the core pushes a frame at each step
```

| Setting | Why |
|---|---|
| `update_interval: never`, `auto_clear_enabled: false` | the core pushes a whole frame at each step |
| no `brightness:` | the core sets the brightness (`max_brightness` × Home Assistant’s percentage, 0 when off) |
| `double_buffer: true`, `bit_depth: 8` | no tearing; 8 bits per colour |

## The clock and its limits

The HUB75 clock sets the panels’ refresh rate, and what the DMA reads from PSRAM:

| Clock | Refreshes per second | Frame to the panels | Result |
|---|---|---|---|
| 20 MHz | 96 | 11.6 ms | an effect that worked the PSRAM hard (plasmas, bubbles) starved the DMA: the output stopped, the panels stayed dark until a restart |
| **16 MHz** | 77 | 13.7 ms | all 33 effects hold |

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

In the device’s loop, per frame: the HUB75 output 13.7 ms (15.4 at worst), the core’s tick about 3 ms, the other
components about 1.5 ms (the inertial unit’s reading among them, 0.64 ms). About 14 ms are left for an effect: aim
**under 12 ms** ([Fast on the ESP32](/dev/custom/component-performance)). The loop runs continuously, without ESPHome’s
pause ([Steps and determinism](/dev/architecture/steps-and-determinism)).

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

Beyond that: `bit_depth: 6` or `7` raises the refresh a lot, at the cost of coarser gradients.

The fork and the pull request to esp-hub75: [Upstream](/dev/appendix/upstream).
