# The HUB75 output

Megazillo drives six 64 × 32 HUB75 panels (192 × 64 in all) at **30 frames a second** from an ESP32-S3. This page
says how, and what is left of it for the effects.

## The driver

ESPHome’s `hub75` component builds on the **esp-hub75** library. ESPHome 2026.11.3 provides version 0.3.5, whose
frames can only live in internal RAM. Version 0.4.0 can put them in **PSRAM** (two 96 KB frames in 8 bits, double
buffered), provided the PSRAM is octal at 80 MHz.

Megazillo takes 0.4.0 from **its fork** (tag `v0.4.0-fastdraw.1`), which adds a fast drawing of whole frames: a frame
goes to the panels in **13.7 ms** instead of 29 at the 16 MHz clock.

```yaml
esp32:
  variant: esp32s3
  flash_mode: opi
  framework:
    type: esp-idf
    components:
      - name: esphome/esp-hub75
        source: https://github.com/docteurzoidberg/esp-hub75.git
        path: components/hub75
        ref: v0.4.0-fastdraw.1
    sdkconfig_options:
      CONFIG_HUB75_EXTERNAL_FRAMEBUFFERS: y

psram:
  mode: octal
  speed: 80MHz
```

ESPHome reports a version conflict: it is expected.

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
| **16 MHz** | 77 | 13.7 ms | all 26 effects hold |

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

The fork and the pull request to esp-hub75: [Upstream](/dev/appendix/upstream).
