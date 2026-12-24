# Modes

A display's modes are chosen in its project's shared YAML, without writing code:
`projects/megazillo/esphome/devices/megazillo.yaml` for Megazillo. After a change, [update](../firmware/update) the
display, then copy the card's new module to Home Assistant.

## Choosing the modes

```yaml
zilloscope:
  default_mode: clock

zilloscope_mode:
  - platform: zilloscope_mode_clock
    name: clock
    view: megazillo_clock
  - platform: zilloscope_mode_weather
    name: weather
    entity_id: weather.home
    view: megazillo_weather
  - platform: zilloscope_mode_effects
    name: effects
```

| Setting | Role |
|---|---|
| the order of the list | the order of `mode_next` and `mode_prev` |
| `name` | the mode's name in Home Assistant (services, **Current Display Mode** entity) |
| `default_mode` | the mode shown at start; without it, the first of the list |
| `view` | the mode's drawing, specific to the project |

A name is written in lowercase letters, digits and `_`, 24 characters at most. `stream` and `none` are reserved.
Removing a mode from the list removes it from the display; at least one is needed.

## The clock

The `zilloscope_mode_clock` mode has no option of its own: the time comes from Home Assistant, and its view draws it.
Megazillo's view has no option either:

![Megazillo's clock: the time, the line of the seconds, the date](/media/megazillo/views/clock.webp)

The Zillominee's has some:

```yaml
  - platform: zilloscope_mode_clock
    name: time
    view: { type: zillominee_clock, style: analog }
```

| Option of `zillominee_clock` | Role |
|---|---|
| `style` | `digital` (default) or `analog` |
| `hour_color`, `min_color`, `date_color`, `second_color` | the colours, as `"#RRGGBB"` (in quotes: `#` starts a comment in YAML); `date_color` for the `digital` style |
| `scroller` | the colour line at the bottom of the screen (yes by default) |

## The weather

The `zilloscope_mode_weather` mode shows the weather and the temperature, with an animated icon for each condition. On
Megazillo:

![Megazillo's weather view: sun, rain, storm, snow, fog, then a clear night](/media/megazillo/views/weather-conditions.webp)

| Option | Role |
|---|---|
| `entity_id` | Home Assistant's weather entity (`weather.…`): the conditions and the temperature |
| `low_entity_id`, `high_entity_id` | optional, two sensors for the day's lowest and highest temperature |

The entity must exist in your Home Assistant, otherwise the mode shows "--". The Zillominee's view also sets the pace
of the icons (`speed`) and the colour of the temperature by steps (`temp_colors`).

## Tiles

The `zilloscope_mode_tiles` mode shows Home Assistant values in turn, each item with its icon: YouTube views, GitHub
stars, Claude's usage, a 3D print's progress, the display's Wi-Fi. Megazillo has it (view `megazillo_tiles`): the icon on the left, the
value as large as it fits on the right, or two rows with their gauges; a value that changes is animated.

![Megazillo's tiles, with invented values: YouTube views, GitHub stars, Claude's usage, a 3D print](/media/megazillo/views/tiles.webp)

```yaml
  - platform: zilloscope_mode_tiles
    name: tiles
    view: megazillo_tiles
    items:
      - label: YouTube
        entity_id: sensor.youtube_views
        icon: youtube_views_48.gif
        unit: views
        format: { thousands: true, locale: fr }
      - label: U1 printing
        icon: print_progress_48.gif
        show_if: { entity_id: sensor.u1_state, states: [printing, paused] }
        rows:
          - label: Progress
            entity_id: sensor.u1_progress
            format: { decimals: 0, suffix: "%" }
            style: gauge
            min: 0
            max: 100
            detail: { entity_id: sensor.u1_time_left, format: { duration: units } }
      - label: Wi-Fi
        entity_id: sensor.megazillo_wifi_signal
        icon: { name: wifi_signal, source: storage }   # sent from the display's page
        format: { decimals: 0, suffix: " dBm" }
```

| Setting | Role |
|---|---|
| `items` | the values shown in turn; an item whose values are unavailable is skipped |
| `icon` | the item's icon, by the name of its file in the project's `assets/icons/` (`youtube_views_48.gif`, at the view's size: 48 × 48 on Megazillo); or downloaded from an address, `{ name: my_logo.gif, source: url, file: http://homeassistant.local:8123/local/icons/my_logo.gif }`, by the display and by each card, again when `reload_entity_id` changes; or kept on the display, `{ name: my_logo, source: storage }` (or `sd`, the memory card), sent from the **Icons** section of its page's Home tab |
| `format` | how the value is written: `thousands`, `decimals`, `compact` (`1.23 M`), `locale` (`fr`: a comma), `duration`, `countdown` |
| `rows` | two values in one item, each with its label, its gauge and a smaller detail |
| `on_change` | how a value that changes is animated: `roll` (its digits roll like a counter, the default), `count` (it counts from the old value to the new one, its gauge with it), `flash`, `bounce` (the icon jumps), `celebrate` with `milestone` (confetti when it goes past a multiple: `milestone: 1000000` for the million views), `none` |
| `show_if` | the item only while an entity is in one of these states |
| `dwell`, `transition` | each item's time on screen (`8s`), and how the next one comes (`slide_left`, `fade`, `dissolve`…) |

With `on_change: celebrate` and `milestone: 1000000`, the counter that goes past its million:

![A counter on Megazillo: its digits roll, then confetti as it goes past the million](/media/megazillo/views/tiles-change.webp)

Home Assistant can show one item and stop the rotation: the **Current Item** sensor, the **Item Rotation** switch, the
`item` service with the item's `label` (or its `name:`, when two items share a label)
([Services](../home-assistant/services#items)).

The Zillominee has a view for it too (`zillominee_tiles`), left out of its own configuration to spare the ESP32's
flash. It shows one value at a time: the 8 × 8 icon centred on top, the value under it (in the 3 × 5 font when it is too wide, scrolled beyond), its label and detail at the bottom; an item of two
rows shows them in turn. Its icons are the `_8.gif` files. An item shown only while something is wrong, here the pellet
stove's alarm, with a text for each of its states:

```yaml
      - label: Stove
        icon: stove_alarm_8.gif
        show_if:
          entity_id: sensor.poele_salon_alarmes
          states: [failed_ignition, no_pellets, open_pellet_compartment, thermal_safety]
        rows:
          - label: Stove
            entity_id: sensor.poele_salon_alarmes
            color: "#ff2020"
            states: { failed_ignition: IGNITION, no_pellets: NO PELLETS, open_pellet_compartment: HATCH OPEN, thermal_safety: OVERHEAT }
```

Every option: [the YAML reference](/dev/reference/yaml#the-tiles-mode). New icons are drawn in the set's style
(`tools/icons/`); the Wi-Fi icon to send from the page is `projects/megazillo/assets/icons/wifi_signal_48.gif`.

## Media

The `zilloscope_mode_media` mode shows what Home Assistant's media players play: the title, the artist, the album,
the state (playing, paused, loading) and the progress, and the volume for 2 seconds when it changes. Megazillo has it
(view `megazillo_media`): the cover on the left (with `cover: true`; else, or while it loads, a note), the texts on
the right, a long title
scrolling, then the elapsed time, the bar and the duration; a radio, which has no duration, shows a small equaliser.
The Zillominee has it too (view `zillominee_media`, without a cover): a record turning with the track (still when
paused), its label a colour drawn from the title, its outer grooves lit with the sound; the title crosses the screen
once, the bottom row shows the progress in amber (a glint running along it for a radio).

![Megazillo's media view: a song, then a radio, each with its cover](/media/megazillo/views/media.webp)

```yaml
  - platform: zilloscope_mode_media
    name: media
    view: megazillo_media
    cover: true
    players:
      - entity_id: media_player.tv_salon
      - entity_id: media_player.tv_chambre
```

The players to show are those of other rooms: what plays on a display's own players (the add-on's DLNA player,
Music Assistant's through it) comes to the display as a pixel stream, and the `stream` mode then takes over.
Its speaker gives neither title nor cover:
[The speaker's media player](../home-assistant/media-player#showing-the-title-and-the-cover) says how to have them.

| Setting | Role |
|---|---|
| `players` | the media players shown, 8 at most: those that play are shown in turn, each for its `dwell`; when none plays, those paused; none paused either, the "nothing playing" screen |
| `name` | the player's name on the screen, and the one Home Assistant chooses it by; without it, the screen shows its name in Home Assistant |
| `show_volume` | the volume for 2 seconds when it changes (`true`) |
| `cover` | the player's cover (`false`): downloaded at the view's size, its centred square, shown until the next track's arrives; none when the player gives none. Megazillo: 48 x 48 on the left; the Zillominee: the record's label (9 x 9), the light on its grooves in the cover's colour |
| `dwell`, `transition` | each player's time on screen (`8s`) when several play, and how the next one comes |
| `view: { type: megazillo_media, clock: true }` | Megazillo: the time on the "nothing playing" screen (the Zillominee's `zillominee_media` has the same option) |

The progress is computed by the display from what Home Assistant publishes (`media_position`, and when it was read):
it moves by whole seconds, and a player that publishes no position shows `-:--`. Home Assistant chooses a player as
it chooses an item ([Services](../home-assistant/services#items)). The mode does not come on by itself when music
starts: an automation does it ([Automations](../home-assistant/automations#when-music-plays)).

The display fetches the cover from Home Assistant, at the address it finds by itself (the one Home Assistant connects
from, port 8123); with HTTPS, another port or a proxy, give it in `homeassistant_url:` of the `zilloscope:` block. A
card fetches it from Home Assistant too, and the simulator from the address of `ZS_HA_URL` (in a container, where it
cannot see Home Assistant's). A JPEG cover is decoded as it downloads, a few kilobytes held: the Zillominee, without the memory for a whole
photo, shows one too (another kind of image is read whole, and refused when it is too large). The cover is a photo:
it takes a second or two to come after the track changes, and
each screen (the display, a card) shows it from when it has it.

Every option: [the YAML reference](/dev/reference/yaml#the-media-mode).

## Flights

The `zilloscope_mode_flights` mode shows the aircraft flying around the home, read by the
[Zilloscope Flights integration](../home-assistant/flights-integration) of Home Assistant. Each aircraft moves along
its track between two readings, in the colour of its altitude: green under 3 000 ft, yellow-green under 10 000,
orange under 25 000, red above, grey on the ground; an emergency is always red. The cards take turns: the aircraft
the integration follows first, then the closest ones.

Megazillo has it (view `megazillo_flights`), in three layouts chosen by two options, `radar` and `card`:

| Layout | What it shows |
|---|---|
| both (the default) | the radar on the left, on the right the cards: callsign, type, airline, route, altitude with an arrow when climbing or descending, speed, distance and direction; "OVERHEAD IN 40 S" blinks when the aircraft will pass within 2 km in the next 3 minutes. The aircraft of the card shown is ringed on the radar |
| `card: false` | the radar alone, on the whole width: the readings' circle and more rings around it, the followed aircraft named, the radius and the number of aircraft in the corners |
| `radar: false` | the card alone, as a departure board: the airline's band, the route in large letters, then the callsign, altitude, speed and distance |

| Radar and cards | The radar alone | The departure board |
|---|---|---|
| ![The radar and the cards](/media/megazillo/views/flights.webp) | ![The radar alone](/media/megazillo/views/flights-radar.webp) | ![The departure board](/media/megazillo/views/flights-board.webp) |

```yaml
  - platform: zilloscope_mode_flights
    name: flights
    view: megazillo_flights                       # the radar and the cards
    # view: { type: megazillo_flights, card: false }   the radar alone
    # view: { type: megazillo_flights, radar: false }  the departure board
```

| Setting | Role |
|---|---|
| `entity_id` | the integration's Display Feed sensor (`sensor.zilloscope_flights_display_feed`, the default) |
| `cards` | the aircraft that get a card (`3`): the followed one, then the closest |
| `dwell`, `transition` | each card's time on screen (`6s`), and how the next one comes (`slide_up`) |
| `blend` | how long an aircraft takes to glide from where it was to where a new reading puts it (`1s`; `0s`: it jumps) |
| `view: { type: megazillo_flights, radar: …, card: … }` | Megazillo: the layout (both `true` by default; not both `false`) |

With nothing to show, the screen says why: no reading yet, no aircraft within the radius, the source unreachable or
pausing until a given time (its limit), the integration's **Reading** switch off, or a reading too old (over
2 minutes 30). While the source is in trouble, the last aircraft read stay on screen, moving on, with a word in a
corner. The home's position goes neither to the display nor to its cards: the integration sends the aircraft's
positions relative to the home.

The Zillominee has it too (view `zillominee_flights`), with too little room for both: the card or the radar.

| Layout | What it shows |
|---|---|
| the card (the default) | a small departure board: the airline's band with the origin, the destination in large letters, the callsign below; without a route, the callsign in large letters and the altitude |
| `radar: true` | the radar on the whole width, without text: one ring, the aircraft as small crosses in the colour of their altitude, each lit when the arm passes over it and fading until the next turn, where the arm saw it, as on a real radar screen; the followed aircraft with gold corners. When an aircraft passes within 2 km of the home, it takes the screen: a large aircraft seen from the side (a light aircraft with its high wing), its fin in the airline's colour, crosses it in time with the real passage, over the home in the middle; its callsign, route and level scroll below |

```yaml
  - platform: zilloscope_mode_flights
    name: flights
    view: { type: zillominee_flights, radar: true }   # without radar: true, the card
```

Every option: [the YAML reference](/dev/reference/yaml#the-flights-mode).

## Effects

The `zilloscope_mode_effects` mode shows the list of effects: see [Effects](./effects).

## Paint

The `zilloscope_mode_paint` mode shows a drawing the display keeps until it restarts, drawn from its
[web page](../web/paint), or an image it keeps, shown by the `paint_show` service. It comes with the paint
extension: the `zilloscope_paint:` block is needed, else the mode is refused. Drawing from the page, or `paint_show`,
switches the display to it.

![Megazillo's paint mode, while a house, HELLO and the moon are being drawn](/media/megazillo/views/paint.webp)
