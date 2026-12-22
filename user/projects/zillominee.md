# Zillominee

The Zillominee is a small 35 × 25 LED display for Home Assistant, the first of the Zilloscope family. Its original
firmware was moved onto the Zilloscope base: its modes and effects keep their original names (`time`, `meteo`,
`feu`, `neige`…).

![The time on the Zillominee](/media/zillominee/cover.webp)

| | |
|---|---|
| **Creator** | DrZoid |
| **Screen** | 35 × 25 pixels (875 LEDs) |
| **LEDs** | a 12 V WS2815 strip, wired as a serpentine |
| **Board** | ESP32 DOIT DevKit v1, without PSRAM |
| **Power** | 12 V, cut by a relay when the screen is off |
| **Firmware** | [zilloscope-sdk, `projects/zillominee/`](https://github.com/docteurzoidberg/zilloscope-sdk/tree/main/projects/zillominee) |

## Its story

::: info To be written
The story of the display, told by its creator.
:::

## The hardware

The 875 LEDs form a single strip, folded into 35 columns of 25 LEDs. It is wired as a serpentine by columns: one
column goes up, the next one down. The picture is also turned by 180°. The device’s YAML puts the pixels back in
place; the simulator and the Home Assistant card draw the picture as it is.

A few quirks of the Zillominee, set in its YAML:

- the WS2815 are driven with the WS2812’s protocol;
- the power supply follows the screen: a relay turns it on with the light and cuts it with it, and it stays off at
  start-up;
- the device’s brightness is that of its ESPHome light (`light.zillominee_matrix`), not the base’s brightness
  setting;
- an all-white picture is capped at about 37 % of its light, darker pictures are not touched;
- a gamma correction of 1.8, softer than ESPHome’s (2.8): the dark colours of the screens stay lit.

## Its ESPHome configuration

The Zillominee is described by two YAML files, in the zilloscope-sdk repository:

| File | What it holds |
|---|---|
| [`zillominee.yaml`](https://github.com/docteurzoidberg/zilloscope-sdk/blob/main/projects/zillominee/esphome/devices/zillominee.yaml) | what the device and its simulator share: the screens and their styles, the modes, the 24 effects, painting, the names seen by Home Assistant |
| [`zillominee-esp32.yaml`](https://github.com/docteurzoidberg/zilloscope-sdk/blob/main/projects/zillominee/esphome/devices/zillominee-esp32.yaml) | the hardware: the ESP32, the LED strip, the relay, Wi-Fi, the API, updates over the network; it includes the first file |

The second one is compiled and flashed: see [Flashing the display](/user/firmware/flash).

The strip and the matrix, in `zillominee-esp32.yaml`:

```yaml
light:
  - platform: esp32_rmt_led_strip
    id: matrix_leds
    name: Matrix
    chipset: WS2812        # the WS2815's protocol
    pin: GPIO25
    num_leds: 875
    gamma_correct: 1.8
    power_estimation:
      max_current_ma: 20000  # a white picture at about 37 %
    on_turn_on:
      - switch.turn_on: relay
    on_turn_off:
      - switch.turn_off: relay

display:
  - platform: addressable_light
    id: matrix
    addressable_light_id: matrix_leds
    width: 35
    height: 25
    rotation: 180
    # serpentine by columns: even ones going up, odd ones going down
    pixel_mapper: |-
      return x % 2 == 0 ? x * 25 + (24 - y) : x * 25 + y;
```

The heart of `zillominee.yaml`, the display and the style of its screens:

```yaml
zilloscope:
  project: zillominee
  display_id: matrix
  width: 35
  height: 25
  default_mode: time
  screens:
    notification: { type: zillominee_notification, style: banner }
    offline: { type: zillominee_offline, style: mast }
    # … start-up, waiting, update, stream
```

The full files are commented: most settings say there why they are there.

## Its screens and their styles

Several of the Zillominee’s screens have styles to choose from, set in `zillominee.yaml`. The time, the
notifications and the offline screen keep by default the colour line of the original display, along the bottom
edge; `scroller: false` removes it.

| Screen | Styles | Options |
|---|---|---|
| **The time** (mode `time`) | `digital` (default): hours and minutes, the seconds bar, the date; `analog`: a dial and its hands, the digits stacked on the right | the colours of the hours, the minutes, the date and the seconds |
| **A notification** | `banner` (default): a band in the colour of the notification’s type; `icon`: a 7 × 7 icon above the text; `big`: the text at twice the size, framed | |
| **Offline** (in the Home Assistant card, when the device no longer answers) | `mast` (default): an antenna searching for the signal; `unplugged`: an unplugged plug; `no_signal`: television snow | |
| **The weather** (mode `meteo`) | a single style | the pace of the icons, the colour of the temperature by steps |

At start-up, ZILLO then MINEE drop in letter by letter, for 5 seconds.

The Zillominee’s modes are the time (`time`, at start-up), the weather (`meteo`), the effects (`effects`),
painting (`paint`), what the TVs play (`media`) and the aircraft around the home (`flights`: the radar, and an aircraft passing over the home crossing the screen). The modes shared by every display are described in [Modes](/user/customize/modes).

## Its effects

The Zillominee has 27 effects, drawn from 12 effect types made for its size. Two come from the original display:
`feu` and `matrice_origine`. The others are new, often taken from Megazillo and redrawn for 35 × 25.

| Type | Effects |
|---|---|
| `fire` | `feu` |
| `aquarium` | `aquarium` |
| `sapin` | `sapin` |
| `snow` | `neige` |
| `aliens` | `aliens` |
| `aurora` | `aurora` |
| `matrix` | `matrice`, `matrice_glyphes`, `matrice_origine` |
| `plasma` | `plasma`, `plasma_arc_en_ciel`, `plasma_lave`, `plasma_neon` |
| `warp` | `warp`, `hyperespace`, `warp_tunnel`, `warp_arc_en_ciel` |
| `sunset` | `sunset`, `sunset_coucher`, `sunset_ville`, `sunset_mer` |
| `bricks` | `briques`, `briques_duel`, `briques_images` |
| `life` | `vie`, `vie_mandala`, `vie_machines` |

<div class="zs-effects">

![The feu effect](/media/zillominee/effects/feu.webp) `feu`

![The aquarium effect](/media/zillominee/effects/aquarium.webp) `aquarium`

![The sapin effect](/media/zillominee/effects/sapin.webp) `sapin`

![The neige effect](/media/zillominee/effects/neige.webp) `neige`

![The aliens effect](/media/zillominee/effects/aliens.webp) `aliens`

![The aurora effect](/media/zillominee/effects/aurora.webp) `aurora`

![The matrice effect](/media/zillominee/effects/matrice.webp) `matrice`

![The matrice_glyphes effect](/media/zillominee/effects/matrice-glyphes.webp) `matrice_glyphes`

![The matrice_origine effect](/media/zillominee/effects/matrice-origine.webp) `matrice_origine`

![The plasma effect](/media/zillominee/effects/plasma.webp) `plasma`

![The plasma_arc_en_ciel effect](/media/zillominee/effects/plasma-arc-en-ciel.webp) `plasma_arc_en_ciel`

![The plasma_lave effect](/media/zillominee/effects/plasma-lave.webp) `plasma_lave`

![The plasma_neon effect](/media/zillominee/effects/plasma-neon.webp) `plasma_neon`

![The warp effect](/media/zillominee/effects/warp.webp) `warp`

![The hyperespace effect](/media/zillominee/effects/hyperespace.webp) `hyperespace`

![The warp_tunnel effect](/media/zillominee/effects/warp-tunnel.webp) `warp_tunnel`

![The warp_arc_en_ciel effect](/media/zillominee/effects/warp-arc-en-ciel.webp) `warp_arc_en_ciel`

![The sunset effect](/media/zillominee/effects/sunset.webp) `sunset`

![The sunset_coucher effect](/media/zillominee/effects/sunset-coucher.webp) `sunset_coucher`

![The sunset_ville effect](/media/zillominee/effects/sunset-ville.webp) `sunset_ville`

![The sunset_mer effect](/media/zillominee/effects/sunset-mer.webp) `sunset_mer`

![The briques effect](/media/zillominee/effects/briques.webp) `briques`

![The briques_duel effect](/media/zillominee/effects/briques-duel.webp) `briques_duel`

![The briques_images effect](/media/zillominee/effects/briques-images.webp) `briques_images`

![The vie effect](/media/zillominee/effects/vie.webp) `vie`

![The vie_mandala effect](/media/zillominee/effects/vie-mandala.webp) `vie_mandala`

![The vie_machines effect](/media/zillominee/effects/vie-machines.webp) `vie_machines`

</div>

The Christmas tree (`sapin`) is the Zillominee’s own: a lit fir in the snow, crossed every 18 seconds by Santa’s
sleigh, with the sprites of the original firmware.

The three `vie` effects are Conway's Game of Life, a new board every 15 seconds: three colonies that take land from each
other, a rosette, and the famous patterns (a glider gun, spaceships, a pulsar).

Choosing, adding or tuning an effect: [Effects](/user/customize/effects).
