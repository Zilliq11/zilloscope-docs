# Zillominee

The Zillominee is a small 35 × 25 LED display for Home Assistant, a variant of the [original Zilloscope](./zillo), 32
× 8. Its original firmware was moved onto the Zilloscope base: its modes and effects keep their original names
(`time`, `meteo`, `feu`, `neige`…).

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
| [`zillominee.yaml`](https://github.com/docteurzoidberg/zilloscope-sdk/blob/main/projects/zillominee/esphome/devices/zillominee.yaml) | what the device and its simulator share: the screens and their styles, the modes, the effects, painting, the names seen by Home Assistant |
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

### Screen and view types

Their names and their options in the YAML. A type without options has a single drawing.

| Type | Slot | Options |
|---|---|---|
| `zillominee_splash` | `splash` | |
| `zillominee_waiting` | `waiting` | |
| `zillominee_ota` | `ota` | |
| `zillominee_stream_waiting` | `stream_waiting` | |
| `zillominee_stream_remote` | `stream_remote` | |
| `zillominee_offline` | `offline` | `style` (`mast`, `unplugged`, `no_signal`), `scroller` |
| `zillominee_notification` | `notification` | `style` (`banner`, `icon`, `big`), `scroller` |
| `zillominee_clock` | view of the `clock` mode | `style` (`digital`, `analog`); `hour_color`, `min_color`, `date_color`, `second_color` (colours, `"#RRGGBB"`); `scroller` |
| `zillominee_meteo` | view of the `weather` mode | `speed`; `temp_colors`: the temperature’s colours by steps, an ascending list of `{below: °C, color}`, the last one without `below` |
| `zillominee_tiles` | view of the `tiles` mode | icons of 8 × 8, 2 rows (shown in turn), the styles `value` and `gauge`, the animations `none`, `roll`, `count` and `flash`, `change_ms` 900 |
| `zillominee_media` | view of the `media` mode | `clock`: the time when nothing plays (`false` by default) |
| `zillominee_flights` | view of the `flights` mode | `card`: the aircraft’s cards (default), or `radar`; never both |

## Its effects

The Zillominee has its own effects, drawn for its 35 × 25 LEDs: the original display’s fire, a Christmas tree, an
aquarium, a rain of characters… Here are a few of them.

<div class="zs-effects">

![The aquarium effect](/media/zillominee/effects/aquarium.webp) `aquarium`

![The sapin effect](/media/zillominee/effects/sapin.webp) `sapin`

![The aurora effect](/media/zillominee/effects/aurora.webp) `aurora`

![The matrice_glyphes effect](/media/zillominee/effects/matrice-glyphes.webp) `matrice_glyphes`

![The sunset effect](/media/zillominee/effects/sunset.webp) `sunset`

![The plasma_lave effect](/media/zillominee/effects/plasma-lave.webp) `plasma_lave`

</div>

All its effects, one by one, with their options: [The Zillominee’s effects](/user/projects/zillominee-effects).
