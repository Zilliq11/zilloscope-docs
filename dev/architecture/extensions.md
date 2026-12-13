# Extensions and capabilities

An **extension** is everything a component brings to the core besides types: Home Assistant entities and services,
settings, rules applied at each step, a setup assistant, a tab of the display’s page. It is **the only way** to bring
them: never an entity, a service or a tab written by hand, neither in a binding nor in the simulator.

## The contract

| Side | Where | What it does |
|---|---|---|
| The declaration | Python, `registry.register_extension` | the name, the options, the entities (`registry.Entity`), the services (`registry.Service`), the settings, the tab (`registry.Tab`), the extensions required (`requires=`) |
| The implementation | C++, a class derived from `zilloscope::Extension` (`extension.h`) | receives the commands, publishes the states, says what it wants of each step |
| The entities and services | the platform | `extension.py` makes them on the device, the generated tables in the simulator; both identical |

The extension is declared **once**; the generated code hands it to the device’s C++, `tools/gen_config.py` to the
simulator. The controller creates an instance of each extension the display compiles whose implementation is
registered.

## The `Extension` class

| Method | Called when |
|---|---|
| `on_control(key, value)` | Home Assistant or the page sets one of its entities (the value as text; a button: `press`) |
| `on_service(service, args)` | one of its services is called |
| `on_step(context, requests)` | at the start of each step: what it wants of this step |
| `on_display_power(on, context)` | Home Assistant switches the display on or off |
| `sounds(type, context)` | a notification of this type starts: should it sound? |
| `correct(sensed)` | the sensed values arrive: a setting corrects them before the effects see them |
| `setup()` | its setup assistant, if it has one |

It publishes the state of its entities with `publish(key, value)`, as text.

## The step’s rules

At the start of each step, on the device and in the simulator (a mirror plays none: it reads the published state),
the controller asks each extension what it wants (`StepRequests`), in a fixed order (the capabilities, then the
others), then applies the requests:

| Request | Effect |
|---|---|
| `brightness_limit` | a brightness limit; the lowest wins, along with Home Assistant’s number |
| `off` | the display darkened, the switch staying on |
| `events` | events emitted in order (a sound to play…) |
| `actions` | actions played in order (`NEXT_EFFECT`) |

## The settings

- **The YAML’s settings** (`settings=` of the declaration) reach the extension as `Params` when the controller
  creates it.
- **Declared settings** (an entity with `setting=`: a `number`, `switch`, `select` or `text`) are kept by the display
  (`settings_store.h`; on the device, its NVS memory), under a version of their possible values: changing their bounds
  or their options forgets them.

## The core, an extension

The core is itself the `core` extension: its entities (`CORE_ENTITIES`: mode and effect sensors, display state,
brightness, switch, notification, buttons), its services (`CORE_SERVICES`) and its Home tab are declared like those of
any extension, and implemented by the controller.

## The capabilities

A **capability** is an extension bound to hardware. There are seven of them (`capabilities.h`):

| Capability | Hardware | What it senses |
|---|---|---|
| `rtc` | a battery-backed clock | the time without Home Assistant |
| `light` | a light sensor | `lux` |
| `mic` | a microphone | `sound_level` (dBFS), `loudness` (0 to 1) |
| `motion` | an inertial unit | `acceleration` (in g), `taps` |
| `presence` | a presence sensor | `presence` |
| `sd` | a microSD card | a volume of images |
| `speaker` | a speaker | (the notifications’ sounds) |

- **Enabled** at build time: `zilloscope: capabilities:` in the shared YAML, declared by `capability.declare`.
- **Bound** to the hardware: a `zilloscope_<capability>` component in the hardware YAML, plugged into an ordinary
  ESPHome component.
- **Present** or not, at each step: the binding says so. A capability enabled but not bound is never present.

The sensed values (`Sensed`) are taken at the start of the step, rounded, and given to the effects. Whether each
capability is present is published in the display state, for the mirrors.

## Who uses what

Effects, views and modes **use** extensions (`extensions=`); they never declare one. A required extension the display
does not compile makes the YAML refused; an optional one that is missing leaves the type running without it. An
extension can bring types of its own and require another one (`requires=`).

## The models

| Example | What it shows |
|---|---|
| `tests/esphome/components/zilloscope_test_extension/` | an extension without hardware: entities, a declared setting, a service, a tab, an assistant |
| `components/zilloscope_presence/` | a capability: options, rules of the step, binding |
| `components/zilloscope_paint/` | a complete extension: a mode, a feature of the web channel, entities, services, a tab |

Writing one, step by step: [An extension](/dev/custom/component-extension).
