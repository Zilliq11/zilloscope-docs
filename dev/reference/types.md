# Types

The effect, screen and view types, by project, and their options. The core brings no drawn type: each project brings
its own, for its size. This list comes from the test bench’s catalogue (`config.json`, generated from the types’
declarations). The pictures of each effect: [Effects](/user/customize/effects).

All options are optional. `speed` sets the pace (1: the original one).

## Megazillo (192 × 64)

### Effects

| Type | Options |
|---|---|
| `aliens` | `speed` (0.25 to 4) |
| `aquarium` | `depth`, `inhabitants`, `life` (booleans); `speed` |
| `aurora` | `speed` |
| `bricks` | `style` (`classic`, `duel`, `pictures`); `speed` |
| `life` | `style` (`colonies`, `mandala`, `machines`); `speed` |
| `plumber` | `hud`; `speed` |
| `bubbles` | `speed` |
| `crystals` | `speed` |
| `fire` | `block` (`1`, `2` or `4`: the cells’ size); `speed` (0.25 to 2) |
| `marbles` | `count` (4 to 80); **requires `motion`** |
| `matrix` | `style` (`megazillo`, `origin`); `speed` |
| `plasma` | `style` (`megazillo`, `lava`, `neon`); `speed` |
| `snow` | `speed` |
| `sunset` | `cycle` (boolean), `background` (`mountains`, `city`), `foreground` (`grid`, `sea`); `speed` |
| `sweep` | `speed` |
| `trees` | `speed` |
| `warp` | `hud`, `tunnel`, `colors` (booleans); `speed` |

### Screens and views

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

## Zillominee (35 × 25)

### Effects

| Type | Options |
|---|---|
| `aliens` | `speed` (0.25 to 4) |
| `aquarium` | `speed` |
| `aurora` | `speed` |
| `bricks` | `style` (`classic`, `duel`, `pictures`); `speed` |
| `fire` | `speed` (1 to 100) |
| `life` | `style` (`colonies`, `mandala`, `machines`); `speed` |
| `matrix` | `style` (`rain`, `glyphs`, `origin`); `speed` |
| `plasma` | `style` (`megazillo`, `rainbow`, `lava`, `neon`); `speed` |
| `sapin` | `speed` |
| `snow` | `speed` |
| `sunset` | `cycle`, `background` (`mountains`, `city`), `foreground` (`grid`, `sea`); `speed` |
| `warp` | `hud`, `tunnel`, `colors`; `speed` |

### Screens and views

| Type | Slot | Options |
|---|---|---|
| `zillominee_splash`, `_waiting`, `_ota`, `_stream_waiting`, `_stream_remote` | their own | |
| `zillominee_offline` | `offline` | `style` (`mast`, `unplugged`, `no_signal`), `scroller` (boolean) |
| `zillominee_notification` | `notification` | `style` (`banner`, `icon`, `big`), `scroller` |
| `zillominee_clock` | view of the `clock` mode | `style` (`digital`, `analog`); `hour_color`, `min_color`, `date_color`, `second_color` (colours, `"#RRGGBB"`); `scroller` |
| `zillominee_tiles` | view of the `tiles` mode | icons of 8 × 8, 2 rows (shown in turn), the styles `value` and `gauge`, the animations `none`, `roll`, `count` and `flash`, `change_ms` 900 |
| `zillominee_meteo` | view of the `weather` mode | `speed`; `temp_colors` (the temperature’s colours by steps: an ascending list of `{below: °C, color}`, the last one without `below`) |

## testbed (192 × 64)

The core’s test project (`tests/esphome/devices/testbed.yaml`): simple types for the tests and the extension models.

| Type | Kind | Options |
|---|---|---|
| `fill` | effect | `color` |
| `sparks` | effect | |
| `glow` | effect | `sd` optional |
| `roll` | effect | requires `motion` |
| `tilt` | effect | requires `motion`, `light` optional |
| `test_screen` | screen (any slot) | `color`, `label`, `duration_ms` |
| `test_notification` | notification | |
| `test_clock`, `test_weather` | views | |
| `test_tiles` | view of the `tiles` mode | icons of 16 × 16, 2 rows, the styles `value` and `gauge`, the animations `none`, `roll` and `flash` |

## The modes

The mode platforms are the core’s: `zilloscope_mode_clock`, `zilloscope_mode_weather` (options `entity_id`,
`low_entity_id`, `high_entity_id`), `zilloscope_mode_effects`, `zilloscope_mode_paint`
([YAML options](/dev/reference/yaml#zilloscope-mode)).
