# Names and settings

The rest of what can be set without code: the names seen by Home Assistant, the brightness, the start, E1.31, Home Assistant's absence. The
settings are in the `zilloscope:` section of the project's shared YAML, except the device's name, in its hardware
YAML.

## The device's name

```yaml
esphome:
  name: megazillo
  friendly_name: Megazillo
```

`name` is the ESPHome name: it gives the display's address (`megazillo.local`), the prefix of its services
(`esphome.megazillo_mode`) and that of its entities. `friendly_name` is the name shown in Home Assistant.

## Entities

Each entity is optional: without its line, it does not exist. Its `name` gives its name in Home Assistant.

| Key | Entity |
|---|---|
| `mode_sensor`, `effect_sensor` | the mode and the effect shown |
| `display_state_sensor` | the display state, which the [card](../home-assistant/card) reads: to keep |
| `display_notification_sensor` | the text of the notification shown |
| `brightness_number` | the brightness, from 0 to 100 % |
| `display_switch` | the screen on or off |
| `notification_text`, `notification_type`, `notification_button` | a notification sent by hand; the three together, or none |
| `mode_next_button`, `mode_prev_button`, `next_effect_button`, `previous_effect_button` | buttons to go to the next or previous mode or effect |

```yaml
zilloscope:
  mode_sensor:
    name: Current Display Mode
  brightness_number:
    name: Brightness
```

A changed name changes the entity's identifier in Home Assistant: think of the dashboards and the automations that
use it.

## Brightness

| Key | Role |
|---|---|
| `max_brightness` | the LEDs' real brightness when Home Assistant asks for 100 %; 60 % on Megazillo |
| `full_white_watts` | the estimated power of an all-white frame at full brightness, to estimate the power drawn |
| `power_gamma` | for that estimate, the gamma the LED driver applies (1: none, the default; 1.8 on the Zillominee) |
| `max_watts` | for that estimate, the most the LED driver lets the display draw, in watts, when it caps the current (0: no cap, the default) |

`max_brightness` protects the power supply and the eyes: 100 % in Home Assistant never goes beyond this ceiling.

## The start

| Key | Role |
|---|---|
| `splash` | the start screen at power-on; `false` to do without it (yes by default) |
| `waiting_min_ms` | without a start screen, the shortest time of the waiting screen, in milliseconds (3000 by default) |

## E1.31

| Key | Role |
|---|---|
| `e131_universe` | the first universe of pixel streams (1 by default): see [Sending pixels](../streaming/e131) |

## When Home Assistant is gone

| Key | Role |
|---|---|
| `ha_grace` | how long the display keeps Home Assistant's values once Home Assistant is gone (`5min` by default; `0s`: always) |

When Home Assistant stops or restarts, the display keeps showing the last values it received. Once Home Assistant has
been gone for `ha_grace`, every one of them becomes "unavailable", and each mode shows what it shows without its data:

- the weather: no weather data;
- the tiles: `--` for a value, and an item whose values are all unavailable is skipped;
- the media: nothing playing;
- the flights: no aircraft (their reading is already too old after 150 s).

A restart of Home Assistant usually takes less than the delay: the display then changes nothing. Once Home Assistant
is back, it sends its values again and every mode shows them at once, without the animation of a change (no digits
rolling, no milestone). The clock goes on: the display keeps the time.

```yaml
zilloscope:
  ha_grace: 10min
```

## Capabilities

The optional hardware (clock, light sensor, accelerometer, presence, memory card, speaker, microphone) is enabled in
the `zilloscope:` section too, under `capabilities:`: see [Capabilities](../capabilities/overview), a page per
capability.

## After a change

1. [Update](../firmware/update) the display.
2. Copy the card's new module to Home Assistant: a change of the screens, the modes, the effects or their settings
   changes the configuration's fingerprint, and the card would otherwise say "built from another configuration".

New screens, new effects and new views belong to the developer guide: see
[The components’ code](/dev/custom/component-effect).
