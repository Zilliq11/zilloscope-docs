# Megazillo

Megazillo is a 192 × 64 pixel wall display, made of six HUB75 LED panels, for Home Assistant. It is the reference
display of this site: the pictures of every guide come from it.

![Megazillo’s sunset](/media/megazillo/effects/sunset.webp)

| | |
|---|---|
| **Creator** | DrZoid |
| **Screen** | 192 × 64 pixels (12,288 LEDs), 480 × 160 mm |
| **LEDs** | six 64 × 32 HUB75 panels with a 2.5 mm pitch |
| **Board** | Waveshare ESP32-S3-RGB-Matrix (ESP32-S3, 32 MB of flash, 16 MB of octal PSRAM) |
| **Enclosure** | 502 × 182 × 48 mm, 3D printed, hung on the wall by two keyholes |
| **Power** | 5 V taken from a PC power supply, about 40 W at worst |
| **Hardware and enclosure** | [docteurzoidberg/megazillo](https://github.com/docteurzoidberg/megazillo) |
| **Firmware** | [zilloscope-sdk, `projects/megazillo/`](https://github.com/docteurzoidberg/zilloscope-sdk/tree/main/projects/megazillo) |

## Its story

::: info To be written
The story of the display, told by its creator.
:::

## The hardware

The six panels form three columns on two rows. The board sits behind the top right panel, and a single chain of
ribbons links the panels, as a serpentine:

```
  top left ◄── top middle ◄── top right ◄── board
     │
     ▼
  bottom left ──► bottom middle ──► bottom right
```

The bottom row is mounted upside down. That way each ribbon goes from a panel to its neighbour, and short ribbons
are enough. The firmware turns the picture the right way up.

Two quirks of these panels are set in the device’s YAML:

- green and blue are swapped in them (RBG order): the green and blue pins are swapped too;
- the HUB75 clock runs at 16 MHz, 72 refreshes a second in 10 bits a colour. At 20 MHz, the heaviest effects left the panels dark until
  a restart.

The board also brings features that Megazillo uses:

| Feature | What Megazillo does with it |
|---|---|
| **Backed-up clock** (RTC chip) | the right time from start-up, before the network, when its battery is in |
| **microSD card** | room for the pictures of the display’s web page |
| **Motion sensor** (IMU) | the marbles of the `marbles` effect roll when the display is tilted; a tap on the frame moves to the next effect |
| **Speaker** | a sound for the warning and alert notifications, except between 10 pm and 8 am; a [media player](/user/home-assistant/media-player) of Home Assistant |
| **Microphones** | the sound level of the room, for the effects and for Home Assistant; what it takes to add a [voice assistant](/user/home-assistant/voice-assistant) |

## The enclosure

![Megazillo hung on the wall: khaki frame, smoked front](https://raw.githubusercontent.com/docteurzoidberg/megazillo/main/docs/images/render-hero.webp)

The enclosure is 3D printed on a Snapmaker U1, in a retro military style:

- a khaki PETG frame, in four pieces joined by tongues and dovetail keys, with no screw showing on the front;
- a smoked acrylic front, laid against the LEDs;
- the panels screwed onto a black PETG back, in three pieces, itself screwed to the frame;
- the power inlet on the right side, a four-pole LP-16 socket.

It was designed in Fusion. Its technical description (dimensions, parts, assembly) and the print files are in
[Megazillo’s repository](https://github.com/docteurzoidberg/megazillo).

The [3D mockup of the enclosure](https://docteurzoidberg.github.io/megazillo/?lang=en) can be viewed in the
browser, assembled or exploded, each part named.

![Exploded view of the enclosure, from the back](https://raw.githubusercontent.com/docteurzoidberg/megazillo/main/docs/images/render-exploded.webp)

*Blender renders of the Fusion design: “Megazillo” by DrZoid,
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), from
[Megazillo’s repository](https://github.com/docteurzoidberg/megazillo).*

## Power

Megazillo takes its 5 V from two Molex cables of a PC power supply, through the LP-16 socket. A fuse protects each
pair of wires, then two WAGO terminal blocks share the current out in a star: three Y cables to the panels, two
panels per cable, and one to the board. It draws about 40 W at worst. Its YAML caps the brightness at 60 %
(`max_brightness`), and the percentage set in Home Assistant applies to that cap.

## Its ESPHome configuration

Megazillo is described by two YAML files, in the zilloscope-sdk repository:

| File | What it holds |
|---|---|
| [`megazillo.yaml`](https://github.com/docteurzoidberg/zilloscope-sdk/blob/main/projects/megazillo/esphome/devices/megazillo.yaml) | what the device and its simulator share: the screens, the modes, the effects, the board features used, the names seen by Home Assistant |
| [`megazillo-waveshare.yaml`](https://github.com/docteurzoidberg/zilloscope-sdk/blob/main/projects/megazillo/esphome/devices/megazillo-waveshare.yaml) | the hardware: the ESP32-S3 and its PSRAM, the HUB75 panels, Wi-Fi, the API, updates over the network, the board’s chips; it includes the first file |

The second one is the file you compile and flash: see [Flashing the display](/user/firmware/flash).

The panels, in `megazillo-waveshare.yaml`:

```yaml
display:
  - platform: hub75
    id: matrix
    panel_width: 64
    panel_height: 32
    layout_cols: 3
    layout_rows: 2
    layout: TOP_RIGHT_DOWN   # serpentine, bottom row upside down
    double_buffer: true
    bit_depth: 10            # 236 levels a colour
    clock_speed: 16MHZ       # not 20: heavy effects turned the panels off
    r1_pin: 4
    g1_pin: 6                # green and blue swapped (RBG panels)
    b1_pin: 5
    r2_pin: 7
    g2_pin: 16
    b2_pin: 15
    a_pin: 18
    b_pin: 8
    c_pin: 3
    d_pin: 42
    e_pin: 9
    lat_pin: 40
    oe_pin: 2
    clk_pin: 41
    # …
```

The heart of `megazillo.yaml`, the display and its features:

```yaml
zilloscope:
  project: megazillo
  display_id: matrix
  width: 192
  height: 64
  default_mode: clock
  max_brightness: 60%
  capabilities:
    rtc: {}                       # the backed-up clock
    motion:
      on_tap: next_effect         # a tap: the next effect
    sd: {}                        # the microSD card
    speaker:
      notifications: [warning, alert]
      quiet_hours: { from: "22:00", to: "08:00" }
    mic: {}                       # the microphones
  # … the screens, the entities’ names
```

The full files are commented: most settings say there why they are there.

## Its screens

| The clock | The weather |
|---|---|
| ![The clock](/media/megazillo/views/clock.webp) | ![The weather](/media/megazillo/views/weather.webp) |

| What plays | The aircraft around the home |
|---|---|
| ![What Home Assistant's players play](/media/megazillo/views/media.webp) | ![The radar and the cards of the aircraft](/media/megazillo/views/flights.webp) |

| Home Assistant's values | A drawing |
|---|---|
| ![The tiles: views, stars, usage, a 3D print](/media/megazillo/views/tiles.webp) | ![A drawing being made](/media/megazillo/views/paint.webp) |

| Start-up | An update |
|---|---|
| ![The title falling at start-up](/media/megazillo/screens/splash.webp) | ![The update over the network](/media/megazillo/screens/ota.webp) |

Megazillo’s modes are the clock (`clock`, at start-up), the weather (`weather`), the effects (`effects`), drawing
(`paint`), Home Assistant's values (`tiles`), what its media players play (`media`) and the aircraft around the home (`flights`). The modes shared by every display are described in [Modes](/user/customize/modes).

### Screen and view types

Their names and their options in the YAML. A type without options has a single drawing.

| Type | Slot | Options |
|---|---|---|
| `megazillo_splash` | `splash` | |
| `megazillo_waiting` | `waiting` | |
| `megazillo_ota` | `ota` | |
| `megazillo_stream_waiting` | `stream_waiting` | |
| `megazillo_stream_remote` | `stream_remote` | |
| `megazillo_offline` | `offline` | |
| `megazillo_notification` | `notification` | |
| `megazillo_clock` | view of the `clock` mode | |
| `megazillo_weather` | view of the `weather` mode | |
| `megazillo_tiles` | view of the `tiles` mode | icons of 48 × 48, 2 rows, the styles `value` and `gauge`, the animations `none`, `roll`, `count`, `flash`, `bounce` and `celebrate` (confetti past a `milestone`), `change_ms` 1800 |
| `megazillo_media` | view of the `media` mode | `clock`: the time when nothing plays (`false` by default) |
| `megazillo_flights` | view of the `flights` mode | `radar`, `card`: the radar, the aircraft’s cards, or both (`true` by default, at least one of the two) |

## Its effects

Megazillo has its own effects, drawn for its 192 × 64 pixels: fire, an aquarium, northern lights, a brick breaker that
plays by itself… Here are a few of them.

<div class="zs-effects">

![The fire effect](/media/megazillo/effects/fire.webp) `fire`

![The aquarium_full effect](/media/megazillo/effects/aquarium-full.webp) `aquarium_full`

![The aurora effect](/media/megazillo/effects/aurora.webp) `aurora`

![The sunset_city effect](/media/megazillo/effects/sunset-city.webp) `sunset_city`

![The plasma_lava effect](/media/megazillo/effects/plasma-lava.webp) `plasma_lava`

![The bricks effect](/media/megazillo/effects/bricks.webp) `bricks`

</div>

All its effects, one by one, with their options: [Megazillo’s effects](/user/projects/megazillo-effects).
