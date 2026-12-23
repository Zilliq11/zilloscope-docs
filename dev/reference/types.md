# Types

A **type** is a drawing that a project’s code provides and that its YAML names. The core brings none: each project has
its own, for its size.

| Kind | Where the YAML names it | Registered by |
|---|---|---|
| effect | the `zilloscope_effects:` list | `registry.register_effect` |
| screen | a slot of `screens:`, under `zilloscope:` | `registry.register_screen` |
| notification | the `notification` slot of `screens:` | `registry.register_notification` |
| view | `view:`, in a mode | `registry.register_view` |

Writing a type: [An effect](/dev/custom/component-effect), [A screen](/dev/custom/component-screen).

## By project

Each project’s types and their options are on its pages:

| Project | Size | Its types |
|---|---|---|
| Megazillo | 192 × 64 | [effects](/user/projects/megazillo-effects#type-options), [screens and views](/user/projects/megazillo#screen-and-view-types) |
| Zillominee | 35 × 25 | [effects](/user/projects/zillominee-effects#type-options), [screens and views](/user/projects/zillominee#screen-and-view-types) |
| testbed | 192 × 64 | [below](#testbed-192-×-64) |

The list taken from the code is the test bench’s, in the simulator’s page (`config.json`, generated from the types’
declarations).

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

The modes come from the core: their platforms and their options are in
[YAML options](/dev/reference/yaml#zilloscope-mode).
