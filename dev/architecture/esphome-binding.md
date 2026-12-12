# The ESPHome binding

The core’s logic does not know ESPHome. What ties it to it is in the `*_esphome.*` files: one per component that needs
it, left out of the WebAssembly build. The simulator has its own binding (`sim/port/`), which makes the same calls to
the controller.

## What `zilloscope_esphome` does

`components/zilloscope/zilloscope_esphome.h` is the only file of the `zilloscope` component that knows ESPHome. It:

| Role | How |
|---|---|
| configures the controller | the code ESPHome generates calls `set_screen`, `add_mode`, `add_effect`, applied in `setup()` |
| makes the entities and the services | those of each extension, the core included, from their Python declarations (`extension.py`, a generic class per entity platform, the generic service adapter) |
| gives the time | from ESPHome’s `time` component; the steps count from the epoch, `millis()` gives the fraction |
| runs the loop | continuously, without ESPHome’s 16 ms pause between two passes (`HighFrequencyLoopRequester`): each pass checks whether a new 33 ms step has started and draws it at once; a missed step is run at the next pass |
| gives the inputs | it subscribes to the Home Assistant values the modes read |
| copies the frame | each canvas drawn goes to the display (ESPHome’s `display`: `hub75`, or a matrix of addressable LEDs) |
| receives E1.31 | itself, over UDP on port 5568: ESPHome’s `e131` component drops packets while its light effect is not running |
| runs the OTA | the update screen while the OTA blocks ESPHome’s loop |

## The measurement

With `effect_timing: true` in the `zilloscope:` block (for a measurement build only), the binding writes to the log,
every 10 s, the running effect’s render time (outside the effects mode, the mode shown, `mode:<name>`: its view’s)
and the number of passes that had to catch up more than one step.
`tools/measure_effects.py` reads these lines ([Fast on the ESP32](/dev/custom/component-performance)).

## The schemas

Each component validates its YAML block with an ESPHome schema (`config_validation`), in its `__init__.py`. The schema
also checks what the C++ does not check again: the sizes a type accepts, the extensions it requires, every screen slot
filled. The device, the simulator and the mirrors only receive configurations that passed it.

## The brightness

The brightness is a percentage of `max_brightness`, kept across reboots. The binding receives it from Home Assistant or
the page, gives it to the controller (which applies the extensions’ limits to it), then applies it to the panels
through a writer the display provides (`set_brightness_writer`; for `hub75`, its brightness). With `brightness_light`
in the `zilloscope_web:` block, the display’s brightness is an ESPHome light’s.

## Flat components

ESPHome only compiles the files at the root of a component: **no subfolder** in a component. A capability’s component
thus has its binding next to its extension (`zilloscope_presence/presence_esphome.h`).

## No lambda

A display’s YAML holds **no lambda**: the simulator and the mirrors could not run it. Anything a lambda would do goes
through a declared type, an option or an extension.

The YAML files of a display: [The YAML files](/dev/build/yaml-layout).
