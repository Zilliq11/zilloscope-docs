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
Megazillo's view has no option either. The Zillominee's has some:

```yaml
  - platform: zilloscope_mode_clock
    name: time
    view: { type: zillominee_clock, style: analog }
```

| Option of `zillominee_clock` | Role |
|---|---|
| `style` | `digital` (default) or `analog` |
| `hour_color`, `min_color`, `date_color`, `second_color` | the colours, as `0xRRGGBB`; `date_color` for the `digital` style |
| `scroller` | the colour line at the bottom of the screen (yes by default) |

## The weather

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

Home Assistant can show one item and stop the rotation: the **Current Item** sensor, the **Item Rotation** switch, the
`item` service with the item's `label` (or its `name:`, when two items share a label)
([Services](../home-assistant/services#items)).

Every option: [the YAML reference](/dev/reference/yaml#the-tiles-mode). New icons are drawn in the set's style
(`tools/icons/`).

## Media

The `zilloscope_mode_media` mode shows what Home Assistant's media players play: the title, the artist, the album,
the state (playing, paused, loading) and the progress, and the volume for 2 seconds when it changes. Megazillo has it
(view `megazillo_media`): the cover on the left (with `cover: true`; else, or while it loads, a note), the texts on
the right, a long title
scrolling, then the elapsed time, the bar and the duration; a radio, which has no duration, shows a small equaliser.
The Zillominee has it too (view `zillominee_media`, without a cover): a record turning with the track (still when
paused), its label a colour drawn from the title, its outer grooves lit with the sound; the title crosses the screen
once, the bottom row shows the progress in amber (a glint running along it for a radio).

![Megazillo's media view](/media/megazillo/views/media.webp)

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

## Effects

The `zilloscope_mode_effects` mode shows the list of effects: see [Effects](./effects).

## Paint

The `zilloscope_mode_paint` mode shows a drawing the display keeps until it restarts, drawn from its
[web page](../web/paint), or an image it keeps, shown by the `paint_show` service. It comes with the paint
extension: the `zilloscope_paint:` block is needed, else the mode is refused. Drawing from the page, or `paint_show`,
switches the display to it.
