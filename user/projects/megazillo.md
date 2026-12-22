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
- the HUB75 clock runs at 16 MHz, 77 refreshes a second. At 20 MHz, the heaviest effects left the panels dark until
  a restart.

The board also brings features that Megazillo uses:

| Feature | What Megazillo does with it |
|---|---|
| **Backed-up clock** (RTC chip) | the right time from start-up, before the network, when its battery is in |
| **microSD card** | room for the pictures of the display’s web page |
| **Motion sensor** (IMU) | the marbles of the `marbles` effect roll when the display is tilted; a tap on the frame moves to the next effect |
| **Speaker** | a sound for the warning and alert notifications, except between 10 pm and 8 am |
| **Microphones** | the sound level of the room, for the effects and for Home Assistant |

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
| [`megazillo.yaml`](https://github.com/docteurzoidberg/zilloscope-sdk/blob/main/projects/megazillo/esphome/devices/megazillo.yaml) | what the device and its simulator share: the screens, the modes, the 26 effects, the board features used, the names seen by Home Assistant |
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
    bit_depth: 8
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

| Start-up | An update |
|---|---|
| ![The title falling at start-up](/media/megazillo/screens/splash.webp) | ![The update over the network](/media/megazillo/screens/ota.webp) |

Megazillo’s modes are the clock (`clock`, at start-up), the weather (`weather`), the effects (`effects`), drawing
(`paint`), Home Assistant's values (`tiles`), what its media players play (`media`) and the aircraft around the home (`flights`). The modes shared by every display are described in [Modes](/user/customize/modes).

## Its effects

Megazillo has 33 effects, made from 16 effect types. One type gives several effects with different options:
`sunset`, for instance, gives a sunset behind a city, above the sea, or a sun that sets and rises in a loop.

<div class="zs-effects">

![The fire effect](/media/megazillo/effects/fire.webp) `fire`

![The fire_fine effect](/media/megazillo/effects/fire-fine.webp) `fire_fine`

![The fire_coarse effect](/media/megazillo/effects/fire-coarse.webp) `fire_coarse`

![The bubbles effect](/media/megazillo/effects/bubbles.webp) `bubbles`

![The aquarium effect](/media/megazillo/effects/aquarium.webp) `aquarium`

![The aquarium_full effect](/media/megazillo/effects/aquarium-full.webp) `aquarium_full`

![The snow effect](/media/megazillo/effects/snow.webp) `snow`

![The crystals effect](/media/megazillo/effects/crystals.webp) `crystals`

![The matrix effect](/media/megazillo/effects/matrix.webp) `matrix`

![The matrix_origin effect](/media/megazillo/effects/matrix-origin.webp) `matrix_origin`

![The trees effect](/media/megazillo/effects/trees.webp) `trees`

![The aliens effect](/media/megazillo/effects/aliens.webp) `aliens`

![The aurora effect](/media/megazillo/effects/aurora.webp) `aurora`

![The warp effect](/media/megazillo/effects/warp.webp) `warp`

![The hyperspace effect](/media/megazillo/effects/hyperspace.webp) `hyperspace`

![The warp_tunnel effect](/media/megazillo/effects/warp-tunnel.webp) `warp_tunnel`

![The warp_rainbow effect](/media/megazillo/effects/warp-rainbow.webp) `warp_rainbow`

![The sunset effect](/media/megazillo/effects/sunset.webp) `sunset`

![The sunset_cycle effect](/media/megazillo/effects/sunset-cycle.webp) `sunset_cycle`

![The sunset_city effect](/media/megazillo/effects/sunset-city.webp) `sunset_city`

![The sunset_sea effect](/media/megazillo/effects/sunset-sea.webp) `sunset_sea`

![The sunset_all effect](/media/megazillo/effects/sunset-all.webp) `sunset_all`

![The plasma effect](/media/megazillo/effects/plasma.webp) `plasma`

![The plasma_lava effect](/media/megazillo/effects/plasma-lava.webp) `plasma_lava`

![The plasma_neon effect](/media/megazillo/effects/plasma-neon.webp) `plasma_neon`

![The marbles effect](/media/megazillo/effects/marbles.webp) `marbles`

![The bricks effect](/media/megazillo/effects/bricks.webp) `bricks`

![The bricks_duel effect](/media/megazillo/effects/bricks-duel.webp) `bricks_duel`

![The bricks_pictures effect](/media/megazillo/effects/bricks-pictures.webp) `bricks_pictures`

</div>

The `marbles` effect needs the motion capability: here the display is tilted to the right, then to the left, laid flat and turned in a circle, stood up again, then tapped.

The three `bricks` effects are a brick breaker that plays by itself: a new wall every 45 seconds, always cleared in time.

![The life effect](/media/megazillo/effects/life.webp) `life`

![The life_mandala effect](/media/megazillo/effects/life-mandala.webp) `life_mandala`

![The life_machines effect](/media/megazillo/effects/life-machines.webp) `life_machines`

The three `life` effects are Conway's Game of Life, a new board every 22 seconds: colonies that take land from each
other, a kaleidoscope, and the famous patterns (glider guns, spaceships, pulsars).

![The plumber effect](/media/megazillo/effects/plumber.webp) `plumber`

The `plumber` effect is a platform game that plays by itself: a new level every 48 seconds, always won, in four worlds in
turn (day, cave, forest and castle).

| Type | Effects |
|---|---|
| `fire` | `fire`, `fire_fine`, `fire_coarse` |
| `bubbles` | `bubbles` |
| `aquarium` | `aquarium`, `aquarium_full` |
| `snow` | `snow` |
| `crystals` | `crystals` |
| `matrix` | `matrix`, `matrix_origin` |
| `trees` | `trees` |
| `aliens` | `aliens` |
| `aurora` | `aurora` |
| `warp` | `warp`, `hyperspace`, `warp_tunnel`, `warp_rainbow` |
| `sunset` | `sunset`, `sunset_cycle`, `sunset_city`, `sunset_sea`, `sunset_all` |
| `plasma` | `plasma`, `plasma_lava`, `plasma_neon` |
| `marbles` | `marbles` |
| `bricks` | `bricks`, `bricks_duel`, `bricks_pictures` |
| `life` | `life`, `life_mandala`, `life_machines` |
| `plumber` | `plumber` |

Choosing, adding or setting an effect: [Effects](/user/customize/effects).
