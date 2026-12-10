# Overview

The core is written once and runs in three places: the device, the simulator and the mirrors. This section explains
it for its own sake, for those who want to understand the SDK or code without an agent; it also helps to review what
the agent does. The map the agent reads is `ARCHITECTURE.md`, at the root of the repository.

## The layers

```text
              Python declarations (components/*/__init__.py, registry.py)
              types, extensions, capabilities, their entities, services, tabs
                    │                                   │
          ESPHome codegen (main.cpp)            tools/gen_config.py
                    │                    (zilloscope_config.h, config.json)
                    ▼                                   ▼
  ┌──────────────────────────────────────────────────────────────────────┐
  │ the core's shared logic, C++17, platform-free                        │
  │ controller, registry, modes, screens, effects, extensions, web channel│
  └──────────────────────────────────────────────────────────────────────┘
        │                       │                          │
  ESPHome binding          the simulator              the mirrors
  (*_esphome.*)            (sim/port, WebAssembly,    (sim/mirror, WebAssembly:
  the device               web/simulator)             the card, the page)
```

| Layer | What it does |
|---|---|
| **The Python declarations** | each component declares its types and its extensions there, once; ESPHome generates the device’s code from them, `tools/gen_config.py` the configuration of the simulator and the mirrors |
| **The shared logic** | the controller and everything it runs, in C++17 that knows neither ESPHome, ESP-IDF nor Emscripten; built three times from the same files |
| **The ESPHome binding** | the `*_esphome.*` files, left out of the WebAssembly build: the display, the time, the preferences, the entities’ classes, the HTTP server ([The ESPHome binding](/dev/architecture/esphome-binding)) |
| **The simulator** | the same controller in Node: it answers ESPHome’s native API and serves the display’s page ([Simulator and mirror](/dev/architecture/simulator-and-mirror)) |
| **The mirrors** | the same controller in a browser, fed by the state the device publishes: they draw the same pixels |

**Everything a display is comes from its YAML, through Python.** Nothing is copied by hand from one side to the
other: the device gets it from ESPHome’s code generation, the simulator and the mirrors from `gen_config.py`, which
checks that both make the same calls.

## The core and the projects

| | The core (`components/`) | A project (`projects/<name>/`) |
|---|---|---|
| Does | the controller, the modes, the notifications, the E1.31 stream, the web page, the capabilities, the bindings | the screens, the modes’ views, the effects |
| Draws | nothing that depends on a size | everything, for its size |
| Example | `zilloscope_mode_weather`: the weather’s data, read from Home Assistant | Megazillo’s weather view |

The rule: **nothing specific to a resolution in the core**. The core provides no screen: a project draws all of them,
otherwise its configuration is refused.

## What a component brings

| It brings | Declared by | Page |
|---|---|---|
| **types**: screens, notifications, mode platforms, views, effects | `register_screen`, `register_mode_platform`, `register_view`, `register_effect` | [The registry](/dev/architecture/registry) |
| **an extension**: Home Assistant entities and services, settings, rules of the step, setup assistant, page tab | `register_extension` (`capability.declare` for a capability) | [Extensions and capabilities](/dev/architecture/extensions) |

## The same code everywhere

The controller advances in **33 ms steps** numbered from the epoch, and all its randomness comes from generators
seeded by the configuration and the step. The device, the simulator and every mirror therefore draw the same frame at
the same step, without sending frames to each other: the mirror only receives the **display state**, one line of
text (the mode, the effect, the step they started at…), and computes the rest. That is what
[Steps and determinism](/dev/architecture/steps-and-determinism) guarantees, and what
[Guarantees](/dev/architecture/guarantees) checks.

## The core’s files

| File of `components/zilloscope/` | Role |
|---|---|
| `controller.h` | the controller: life cycle, services, steps, mirror ([The controller](/dev/architecture/controller)) |
| `registry.h`, `registry.py` | the registry of the types and the extensions |
| `screen.h`, `mode.h`, `effect.h` | the interfaces of the screens, the modes and the effects |
| `extension.h`, `setup.h`, `settings_store.h` | the extensions, their assistants, the kept settings |
| `capabilities.h` | the seven capabilities and the values they sense |
| `display_state.h` | the display state published to the mirrors |
| `types.h`, `params.h`, `inputs.h` | the step, the time, the notifications, the options, the Home Assistant inputs and their changes |
| `e131*.h` | E1.31 reception and the arbitration of the sources |
| `zilloscope_esphome.*` | the ESPHome binding |

The core’s other components: the modes (`zilloscope_mode_*`), the effects mode (`zilloscope_effects`), drawing
(`zilloscope_gfx`, `zilloscope_fx`, `zilloscope_fonts`), the web page (`zilloscope_web`), `paint` and the
capabilities (`zilloscope_clock`, `_light`, `_mic`, `_motion`, `_presence`, `_sd`, `_speaker`).
