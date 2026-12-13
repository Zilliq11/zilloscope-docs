# YAML options

Every YAML option of the core’s components, by block. This page is written by hand from the components’ schemas
(`components/*/__init__.py`); when in doubt, the schema is authoritative. The options of the types (effects, screens,
views): [Types](/dev/reference/types). Where each block goes: [The YAML files](/dev/build/yaml-layout).

The blocks of the shared YAML are read by the device, the simulator and the mirrors; those of the hardware YAML, by the
device alone.

## `zilloscope:`

The core’s block, in the shared YAML.

| Option | Default | Role |
|---|---|---|
| `project` | required | the display’s name: lowercase letters, digits and `_`, 24 at most; the mirror module’s |
| `display_id` | required | the ESPHome display the frame goes to |
| `width`, `height` | required | the size (1 to 1,024), checked against the types’ |
| `time_id` | | the time source |
| `screens` | required | a type per slot: `splash`, `waiting`, `notification`, `ota`, `stream_waiting`, `stream_remote`, `offline`, **all of them** |
| `capabilities` | none | the enabled capabilities and their options (below) |
| `default_mode` | the first | the mode at start |
| `splash` | `true` | `false`: no start screen (it stays declared) |
| `waiting_min_ms` | 3000 | without a start screen, the waiting screen’s shortest time |
| `seed` | `0x4D5A4C4F` | the seed of all randomness, shared with the mirrors |
| `e131_universe` | 1 | the stream mode’s first E1.31 universe (1 to 63,999) |
| `ha_grace` | `5min` | without Home Assistant for this long, its values become `unavailable`; `0s`: never |
| `max_brightness` | `100%` | the panels’ brightness at 100 % in Home Assistant |
| `full_white_watts` | 0 | the estimated power of a white frame at full brightness; 0: no estimate |
| `power_gamma` | 1.0 | the LED driver’s gamma, for the estimate (0.1 to 5) |
| `max_watts` | 0 | the driver’s power limit, in watts; 0: none |
| `ota_light_id` | | the display’s addressable light (ESP32): the OTA screen is pushed to it from a task |
| `effect_timing` | `false` | a measurement build: the render time in the log, every 10 s; the device only, outside the fingerprint |
| `icons_dir` | `../../assets/icons` | the folder of the icons the types name, from the YAML’s folder: the project’s `assets/icons/` |
| `icons` | `source: compiled` | where an icon comes from when its option does not say: `source` `compiled` (from `icons_dir`, built into the firmware and the mirrors), `url` (downloaded), `storage` or `sd` (kept on the display, sent from its page), [below](#the-tiles-mode); `base_url`: the address of the downloaded icons' files |
| `homeassistant_url` | | Home Assistant's address for a picture it serves (a media player's cover): by default `http://<the address Home Assistant connects from>:8123`; give it for HTTPS, another port or a proxy |

**The core’s entities**, each by its option (an ESPHome entity block: `name`, `icon`…):

| Option | Platform | Role |
|---|---|---|
| `mode_sensor` | `text_sensor` | the current mode |
| `effect_sensor` | `text_sensor` | the current effect |
| `display_state_sensor` | `text_sensor` | the display state, for the mirrors ([Display state](/dev/reference/display-state)) |
| `display_notification_sensor` | `text_sensor` | the text of the notification shown |
| `brightness_number` | `number` | the brightness, 0 to 100 % of `max_brightness`, kept across restarts |
| `display_switch` | `switch` | on, off |
| `notification_text`, `notification_type`, `notification_button` | `text`, `select`, `button` | a notification sent from Home Assistant; all three, or none |
| `mode_next_button`, `mode_prev_button` | `button` | the next, previous mode |
| `next_effect_button`, `previous_effect_button` | `button` | the next, previous effect |
| `item_sensor` | `text_sensor` | the item a mode shown item by item (`tiles`, `media`) shows, empty in another mode |
| `item_next_button`, `item_prev_button` | `button` | the next, previous item |
| `item_rotation_switch` | `switch` | the items' rotation; off, the item shown stays; kept across restarts |

The core’s services (`mode`, `start_effect`, `notify`…): [Services](/user/home-assistant/services).

## The capabilities

In `zilloscope: capabilities:`, each enabled capability, with its options:

```yaml
zilloscope:
  capabilities:
    rtc: {}
    motion:
      on_tap: next_effect
    speaker:
      notifications: [warning, alert]
      quiet_hours: { from: "22:00", to: "08:00" }
```

| Capability | Option | Default | Role |
|---|---|---|---|
| `mic`, `rtc`, `sd` | | | no option |
| `light` | `curve` | | the automatic brightness curve: 1 to 8 points `{lux, brightness}`, by increasing lux; Home Assistant’s brightness number becomes its ceiling |
| | `smoothing` | `10s` | the measurement’s smoothing |
| | `hysteresis` | `5%` | the gap before changing |
| | `floor` | `0%` | the lowest brightness |
| `motion` | `on_tap` | | `next_effect`: a tap on the frame goes to the next effect, in the effects mode |
| `presence` | `when_absent: after` | required in `when_absent` | the time without anyone before acting (1 s at least) |
| | `when_absent: action` | `screen_off` | the action: darken, the switch staying on |
| `speaker` | `notifications` | every type | the notification types that sound |
| | `quiet_hours` | | `{from, to}`: the hours without sound |

## Capability bindings

In the hardware YAML, a `zilloscope_<capability>:` block binds each enabled capability to an ESPHome component. All
of them have:

| Option | Role |
|---|---|
| `present` | a `binary_sensor` (diagnostic): is the capability present |
| `calibration` | the values to use while the assistant has kept nothing (those it would keep) |
| `setup_state` | a `text_sensor` (diagnostic): where the setting comes from (`set YYYY-MM-DD`, `from YAML`, `not set`); for a capability that has a calibration |

| Block | Options | `calibration` |
|---|---|---|
| `zilloscope_rtc` | `time_id` (required): an ESPHome clock; an RTC that can `write_time` lets the assistant set it | |
| `zilloscope_light` | `sensor_id` (required): a lux sensor | `points`: `"lux:percent,…"`, 2 to 8 points |
| `zilloscope_mic` | `sensor_id` (required): a sound level in dBFS (`sound_level`) | `floor`, `ceiling`: in dBFS |
| `zilloscope_motion` | `motion_id` (required): an inertial unit; `tap_threshold` (`0.5g`, 0.05 to 8 g) | `rotation` (nine numbers), `tap_threshold` |
| `zilloscope_presence` | `binary_sensor_id` (required): a presence sensor | `after`: in seconds or a duration; 0: never |
| `zilloscope_sd` | `clk_pin`, `cmd_pin`, `d0_pin` (required), `d3_pin` (optional): the card in one-line SDMMC | |
| `zilloscope_speaker` | `media_player_id` (required): a `speaker` media player; `sounds`: per notification type (`info`, `warning`, `alert`, `text`), `file` (an ESPHome audio file) or `url` | `volume`: in percent |

## `zilloscope_mode:`

A list of modes, one platform each. All have `name` (required, seen by Home Assistant: lowercase letters, digits and
`_`, 24 at most; neither `stream` nor `none`).

| Platform | Options |
|---|---|
| `zilloscope_mode_clock` | `view` (required): a `clock` view |
| `zilloscope_mode_weather` | `view` (required): a `weather` view; `entity_id` (required): a `weather.*` entity; `low_entity_id`, `high_entity_id`: the sensors of the day’s low and high |
| `zilloscope_mode_effects` | none |
| `zilloscope_mode_paint` | none; needs `zilloscope_paint:` |
| `zilloscope_mode_tiles` | `view` (required): a `tiles` view; `items` (required): the values shown in turn (below); `dwell` (`8s`), `transition` (`slide_left`), `transition_ms` (`400ms`), `show_on_change` (`false`), `reload_entity_id`: an entity whose change fetches the downloaded icons again |
| `zilloscope_mode_media` | `view` (required): a `media` view; `players` (required, 1 to 8): the media players shown (below); `dwell` (`8s`), `transition` (`slide_left`), `transition_ms` (`400ms`), `show_volume` (`true`), `cover` (`false`: `true` downloads each player's cover, `entity_picture`, at the view's size; a view that draws none ignores it) |
| `zilloscope_mode_flights` | `view` (required): a `flights` view; `entity_id` (`sensor.zilloscope_flights_display_feed`): the sensor whose `contract` attribute gives the aircraft; `cards` (`3`, 1 to 16), `dwell` (`6s`), `transition` (`slide_up`), `transition_ms` (`400ms`), `blend` (`1s`, `0s`: none) |

A view with options is written `view: { type: zillominee_clock, style: analog }`.

### The tiles mode

A list of Home Assistant values shown in turn, each item for its `dwell`, a transition from one to the next. An item
whose values are all unavailable, or whose `show_if` is false, is skipped. With `show_on_change: true`, a value that
changes brings its item on screen while its change animates. A `countdown` counts on the display's clock, and shows
nothing until the display has the time. The views: Megazillo's `megazillo_tiles` and the Zillominee's `zillominee_tiles`
(one value at a time, an item's rows in turn).

```yaml
zilloscope_mode:
  - platform: zilloscope_mode_tiles
    name: social
    view: megazillo_tiles
    items:
      - label: YouTube                        # one row: its options at the item's level
        entity_id: sensor.my_channel_views
        icon: youtube_views_48.gif            # its file in assets/icons/, at the view's size
        format: { compact: true, decimals: 2, locale: fr }
      - label: Claude
        icon: claude_usage_48.gif
        show_if: { entity_id: binary_sensor.claude_active, state: "on" }
        rows:
          - label: Session
            entity_id: sensor.claude_usage_session
            style: gauge
            min: 0
            max: 100
            thresholds: [ { above: 70, color: "#ff9000" }, { above: 90, color: "#ff2020" } ]
            detail: { entity_id: sensor.claude_reset_session, format: { countdown: true, duration: units } }
```

| Option | Where | Role |
|---|---|---|
| `label`, `icon` | item | its title; its icon by the name of its file in the display's `icons_dir` (`youtube_views_48.gif`, a GIF or a PNG at the view's size); or `{ name, source, file }`: `source` `compiled`, `url`, `storage` or `sd`; `name` the name of its file (`compiled`: in `icons_dir`; `url`: under `base_url`), or for `storage` and `sd` the name it was sent under from the display's page, without an extension; `file` the address to fetch instead (a whole one, or a file under `base_url`), or the name it is kept under on the display |
| `name` | item | the name Home Assistant chooses it by (the `item` service, the `item_sensor`); its `label` by default, then `item <n>`; one per item |
| `dwell`, `transition` | item | its own time on screen; the transition that brings it (`cut`, `slide_left`, `slide_up`, `fade`, `wipe`, `dissolve`) |
| `show_if` | item | `entity_id` (and `attribute`) with `state`, `states`, or `above` and/or `below` |
| `rows` | item | its rows, as many as the view shows at most; without them, the item is one row |
| `entity_id`, `attribute` | row | the value: the entity's state, or one of its attributes |
| `format` | row | `locale` (`en`, `fr`), `decimals`, `scale`, `compact`, `thousands`, `duration` (`units`, `clock`), `countdown`, `prefix`, `suffix` |
| `states` | row | a text per state (`{ on: Open }`) |
| `label`, `unit` | row | its label; its unit (`auto`: the entity's `unit_of_measurement`) |
| `color`, `thresholds` | row | its colour; the colour of the highest `above` below the value |
| `style`, `min`, `max` | row | `value` or another style of the view (`gauge` and `bar` need `min` and `max`) |
| `on_change`, `milestone` | row | the animation of a change, among the view's (`roll` when it has it): `none`, `roll`, `count` (the mode counts the text from the value before, for the view's `change_ms`; the gauge and the thresholds' colour follow), `flash`, `bounce`, `celebrate` (needs `milestone`: a change up past a multiple of it) |
| `detail` | row | a second value, smaller: `entity_id`, `attribute`, `format`, `states` |

`esphome config` refuses what the view does not draw: more rows than it shows, another style or animation, an icon
when it has none, a missing icon file or one of another size; and a `transition_ms` not shorter than an item's
`dwell`; a compiled or downloaded icon named without its file's extension, a kept one named with one, a downloaded
icon without an address (neither a whole `file` nor `base_url`), a name both compiled and downloaded, and an icon kept
on the display without its page (`zilloscope_web:`). The page's `storage:` (for `storage`) and the memory card
(`zilloscope_sd:`, for `sd`) are in the hardware's YAML: without them, the icon is never found and nothing is drawn.

**Downloaded icons.** An icon can also come from an address instead of the firmware: `source: url`, for one icon or
for every icon of the display (`zilloscope: icons: source: url`). The device downloads it (ESP32, http or https), and
so does each mirror (the simulator's page through its server, the card from the browser): the same file decoded by the
same code, so the same pixels as the compiled icon (a GIF, a PNG or a baseline JPEG, resized to the view's size when it is not: the
log of the device and of the simulator then warns, `a 32 x 32 image, resized to 48 x 48`, as a resized icon loses its
sharp pixels). It is
fetched at the start, when its mode is entered, and when the mode's `reload_entity_id` changes (an `input_text`, an
automation's `input_button`…); a server that sends an ETag answers the next requests with a 304 and nothing is
fetched again. Until it arrives nothing is drawn in its place, and a file that cannot be fetched or decoded keeps the
image held (the device's log says why). The address of a file served by Home Assistant (`/config/www/icons/`) is
`http://<home assistant>:8123/local/icons/<file>`; a mirror loads it from the card's page, so another site must allow
it (CORS: GitHub's `raw.githubusercontent.com` does).

```yaml
zilloscope:
  icons:
    base_url: http://homeassistant.local:8123/local/icons/   # where the files are, for source: url

zilloscope_mode:
  - platform: zilloscope_mode_tiles
    name: social
    view: megazillo_tiles
    reload_entity_id: input_button.reload_icons             # fetched again when it changes
    items:
      - entity_id: sensor.my_channel_views
        icon: { name: my_logo.gif, source: url }             # base_url + my_logo.gif
      - entity_id: sensor.github_stars
        icon: { name: stars, source: url, file: https://example.org/stars.png }   # a whole address
```

**Icons kept on the display.** `source: storage` (the flash of its page's `storage:`) or `source: sd` (the memory
card, `zilloscope_sd:`): the file is sent from the **Icons** section of the page's Home tab, under the icon's name (or
`file:`), a GIF or a PNG of 60 KB at most, and kept as it is; the display decodes it where it shows it, at the view's
size (another size is resized, with the same warning in the log). Sent again under its name, it replaces the one shown at once, on the display and on the page. The page's mirror
reads it from the display; a card asks the add-on's relay, which reads it on the display (the card's `relay` option:
`http://<ha>:8771/icon/<display>?url=storage:<name>`); a card without `relay` draws nothing in its place. A card
learns of a new file at its next fetch (the start, the mode entered, `reload_entity_id`).

```yaml
zilloscope_web:
  storage: 512KB

zilloscope_mode:
  - platform: zilloscope_mode_tiles
    name: home
    view: megazillo_tiles
    items:
      - entity_id: sensor.my_channel_views
        icon: { name: my_logo, source: storage }              # sent from the page under "my_logo"
```

### The media mode

What Home Assistant's media players play: title, artist, album, state, progress, and the volume for 2 s when it
changes (`show_volume`). The players that play (or buffer) are shown in turn, each for its `dwell`; when none plays,
those paused; none paused either, the view's "nothing playing" screen. A player chosen from Home Assistant (the item
service, by its `name`, else its entity id) that plays nothing shows that screen too.

```yaml
zilloscope_mode:
  - platform: zilloscope_mode_media
    name: media
    view: megazillo_media
    dwell: 10s
    players:
      - entity_id: media_player.living_room
      - entity_id: media_player.everywhere
        name: Everywhere        # shown, and chosen from Home Assistant by it; else its friendly_name is shown
        dwell: 12s              # a player may have its own dwell and transition
```

The progress is computed at each step without state, from `media_position`, `media_position_updated_at` and
`media_duration`: the device, the simulator and the mirrors show the same second at the same step. Megazillo's view is
`megazillo_media` (option `clock`: the time on the "nothing playing" screen), the Zillominee's `zillominee_media`
(the same option, no cover); the test display
(`tests/esphome/devices/testbed.yaml`) has `test_media`.

### The flights mode

The aircraft around the home, from the [Zilloscope Flights integration](/user/home-assistant/flights-integration):
its Display Feed sensor's `contract` attribute (the flights contract `v1`). The mode moves each aircraft along its
track to the step's time and blends it from the previous reading over `blend`; the view draws a radar, cards or both.
The cards take turns, each for its `dwell`: the tracked aircraft first (the integration chooses it), then the closest,
at most `cards`. A reading older than 150 s is not shown, and the view says why there is nothing to show (no reading
yet, the source unreachable or limited, the integration's Reading switch off, no aircraft).

```yaml
zilloscope_mode:
  - platform: zilloscope_mode_flights
    name: flights
    view: test_flights
    cards: 3
    dwell: 6s
    transition: slide_up
```

Without state, in integer arithmetic: the device, the simulator and the mirrors draw the same aircraft at the same
step. Megazillo's view is `megazillo_flights`, with two options that combine, `radar` and `card` (both `true` by
default, not both `false`): both, the radar 64 x 64 and the cards; `card: false`, the radar alone on the whole width;
`radar: false`, the card alone as a departure board. The Zillominee's is `zillominee_flights`: the card (the default) or the radar (`radar: true`), not both; the test display
(`tests/esphome/devices/testbed.yaml`) has `test_flights`.

## `zilloscope_effects:`

A list of effects, in the order they play. Each entry is **a type** with its `name` (required, like a mode) and its
options:

```yaml
zilloscope_effects:
  - fire: { name: fire }
  - fire: { name: fire_coarse, block: 4 }
```

**The name seeds** the effect’s randomness: changing it changes its pictures.

## `zilloscope_paint:`

The drawing mode, the page’s drawing tab, and its entities and services (`paint_clear`, `paint_show`).

| Option | Platform | Role |
|---|---|---|
| `clear_button` | `button` | clears the drawing |
| `image_count_sensor` | `sensor` | the number of kept images |

## `zilloscope_web:`

The display’s page ([The web channel](/dev/architecture/web-channel)).

| Option | Default | Role |
|---|---|---|
| `esphome_ui` | `true` | ESPHome’s interface in a tab of the page |
| `ws_port` | 81 | the web channel’s WebSocket port |
| `brightness_light` | | the light whose brightness is the display’s (otherwise the core’s number) |
| `mirror` | `false` | the display live in the Home tab: the mirror module embedded; hardware YAML only |
| `gallery` | | the address of the add-on’s gallery for this display |
| `storage` | | images kept on the display: the size of a LittleFS partition (`512KB`, `4MB`); a new partition table, flashed over USB once |
