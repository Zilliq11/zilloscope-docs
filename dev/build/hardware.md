# Hardware

A Zilloscope display is an LED matrix driven by an ESP32 running ESPHome. The core assumes neither a size nor a type
of LED: the project declares them, and the hardware YAML wires them. The repository’s two displays serve as examples:

| | Zillominee | Megazillo |
|---|---|---|
| Size | 35 × 25 | 192 × 64 |
| LEDs | 875 WS2815 (12 V, the WS2812’s protocol), in a serpentine | 6 HUB75 panels 64 × 32, P2.5 |
| Board | ESP32 DevKit (`esp32doit-devkit-v1`) | Waveshare ESP32-S3-RGB-Matrix (ESP32-S3, 32 MB of flash and 16 MB of PSRAM, octal) |
| ESPHome output | `esp32_rmt_led_strip` + `addressable_light` | `hub75` ([The HUB75 output](/dev/build/hub75)) |
| Capabilities | none | clock (RTC), sound, microphone, motion (IMU), SD card |

## Addressable LED strips

A matrix of WS2812 (or compatible) strips is an ESPHome **addressable light**, then an `addressable_light` **display**
of the display’s size:

```yaml
light:
  - platform: esp32_rmt_led_strip
    id: matrix_leds
    chipset: WS2812
    pin: GPIO25
    num_leds: 875
display:
  - platform: addressable_light
    id: matrix
    addressable_light_id: matrix_leds
    width: 35
    height: 25
    rotation: 180
    auto_clear_enabled: false   # the core writes whole frames
    update_interval: 60s        # the core pushes a frame at each step
    pixel_mapper: |-
      return x % 2 == 0 ? x * 25 + (24 - y) : x * 25 + y;
```

**The wiring stays in the hardware.** The serpentine (`pixel_mapper`) and the rotation only concern the device: the
simulator and the mirrors draw the frame as it is. It is the only lambda allowed, in the hardware YAML, which the
simulator does not read.

**How many LEDs per output.** An output sends one LED in 30 µs (24 bits at 800 kbit/s), and ends the frame with a
0.28 ms reset. The core’s step lasts 33 ms (30 frames a second), and a frame only goes out once the previous one is
out: an output therefore carries **about 900 LEDs with a margin**. The Zillominee, 875 LEDs or 26.5 ms on the wire,
holds its 30 frames. The ceiling is about 1,090 LEDs, but with no margin: a late step makes the frame wait.

The wire and the processor work at the same time: ESPHome copies the frame, the RMT sends it in the background, and
the processor already draws the next one. At this size, drawing counts little: 0.04 to 0.6 µs a pixel for Megazillo’s
effects on the ESP32-S3 ([Fast on the ESP32](/dev/custom/component-performance)). For more LEDs, the frame is shared
between several outputs, which send at the same time (one RMT channel each) and which an ESPHome `partition` light
joins into one. ESPHome accepts 65,535 LEDs per output at most, but a frame would then take 1.97 s on the wire, and
its drawing tens of milliseconds: a limit of the software, not a usable size.

The recommended board: the Waveshare ESP32-S3-RS485-WLED ([The board](#the-board)).

## HUB75 panels

HUB75 panels in a chain, driven by ESPHome’s `hub75` component: see [The HUB75 output](/dev/build/hub75).
The recommended board: the Waveshare ESP32-S3-RGB-Matrix ([The board](#the-board)).

## The board

### The recommended boards

One board per kind of display, both ESP32-S3 with octal PSRAM:

| Display | Board | Why |
|---|---|---|
| HUB75 panels | [Waveshare ESP32-S3-RGB-Matrix](https://www.waveshare.com/esp32-s3-rgb-matrix.htm) | Megazillo’s: it plugs onto the panel and carries a clock with a battery, an IMU, a microSD reader, a speaker and microphones; 32 MB of flash, 16 MB of PSRAM |
| addressable LED strips or matrices (WS2812, WS2815…) | [Waveshare ESP32-S3-RS485-WLED](https://www.waveshare.com/esp32-s3-rs485-wled.htm) | ready to mount: 5–24 V screw terminal, two data outputs at 5 V, fuse, DIN-rail case (82 × 54 × 32 mm); 16 MB of flash, 8 MB of PSRAM |
| a small addressable LED display | compact variant: [Seeed XIAO ESP32S3 Sense](https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/) on its [LED Driver Board](https://www.seeedstudio.com/LED-Driver-Board-for-Seeed-Studio-XIAO-p-6451.html) | 63 × 30 mm, 12 V input, but 2 A at most at 12 V; microSD reader and microphone on the Sense; 8 MB of PSRAM |

The common WLED controllers (Gledopto, Athom, QuinLED) are classic ESP32 or ESP32-C3: they suit a small display (see
the chip, below).

### The Waveshare ESP32-S3-RS485-WLED

Waveshare publishes no schematic of this board: its pins come from its documentation and its example code.

| Pin | Role |
|---|---|
| GPIO2, GPIO16 | the two data outputs, shifted to 5 V (`GPIO2'`, `GPIO16'` on the terminal): the `pin:` of `esp32_rmt_led_strip` |
| GPIO6 | the strips’ power (`VOUT−`): **high**, or they stay dark; a `switch` tied to the light, like the Zillominee’s relay |
| GPIO14, GPIO15 | the board’s I²C bus (SCL, SDA): ES8389 codec (0x10), ES7210 microphones (0x40) |
| IO3, IO4 | free, on a 3.3 V SH1.0 connector: a second I²C bus, for a clock or a sensor; IO3 is a strapping pin |
| GPIO7, 9, 45, 8, 10 | the audio’s I²S (MCLK, BCLK, WS, output to the ES8389, input from the ES7210); GPIO46 turns the amplifier on. GPIO45 and 46 are strapping pins |

- **Two outputs**: about 1,800 LEDs at 30 frames a second with a margin (2,180 at most).
- **8 A at most** go through the `VOUT+` and `VOUT−` terminals: beyond that, see Power, below.
- Its capabilities are **to be confirmed on the board**:
  - `mic`: the ES7210’s microphones, through ESPHome’s `es7210` component;
  - `speaker`: it waits for an ESPHome component for the ES8389, which does not exist yet;
  - `rtc`, `light`, `motion`, `presence`: an I²C module on IO3 and IO4;
  - no microSD reader.

### The chip

| Chip | For |
|---|---|
| ESP32 | a small display (a few hundred LEDs); the firmware fits in 1.5 MB per partition |
| ESP32-S3 with PSRAM | a large display, HUB75 panels; the PSRAM holds the frames |

**With PSRAM** (`psram:` in the YAML), the core puts the blocks of 16 KB and more there by itself: its frames (a
192 × 64 canvas is 36 KB), the larger effects, the frame’s copy for the panels. The internal RAM stays for the drivers,
the Wi-Fi and the sound. Each chip’s render budget: [Fast on the ESP32](/dev/custom/component-performance).

The optional hardware functions (clock, light, microphone, motion, presence, SD card, speaker) are plugged in as
**capabilities** ([Extensions and capabilities](/dev/architecture/extensions)).

## Power

The `zilloscope:` block estimates the power each frame draws, and bounds the brightness:

| Option | Role |
|---|---|
| `max_brightness` | the panels’ brightness at 100 % in Home Assistant (100 % = 255, the driver’s maximum) |
| `full_white_watts` | the estimated power of a white frame at full brightness; 0: no estimate |
| `power_gamma` | the gamma the LED driver applies (1: none), for the estimate |
| `max_watts` | the most the driver lets the display draw, in watts (a current limit; 0: none) |

Each frame’s estimate (`power_w` in the simulator) helps choose the power supply and `max_brightness` before wiring.
Then measure the real consumption: Megazillo keeps `max_brightness: 60%` while waiting for its own. On the ESPHome
side, a current limit of the driver (the Zillominee’s `power_estimation`) adds to the core’s.

**The LEDs’ current does not go through the board.** A WS2815 draws about 15 mA at 12 V in full white: 875 LEDs, about
13 A. The RS485-WLED lets 8 through; beyond that, the power supply goes straight to the LEDs (at both ends of a long
strip), and only the data and the ground go through the board, grounds joined. HUB75 panels are likewise wired to the
power supply, not to the RGB-Matrix.

A display’s hardware YAML: [The YAML files](/dev/build/yaml-layout).
