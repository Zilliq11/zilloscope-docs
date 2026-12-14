# An extension

An **extension** is what a component brings to the core besides types (effects, modes, views, screens): entities and
services for Home Assistant, settings, rules applied at each step, a tab of the display’s page. The **capabilities**
(`light`, `mic`, `motion`, `presence`, `rtc`, `sd`, `speaker`) are extensions bound to hardware. This page follows
the writing of an extension with real examples:

- `presence`, a capability: `components/zilloscope_presence/`;
- `test`, an extension without hardware, the tests’ own: `tests/esphome/components/zilloscope_test_extension/`;
- `paint`, a complete extension without hardware (a mode, a feature of the web channel, entities, services, a tab):
  `components/zilloscope_paint/`, and the core itself, the extension `core` ([Two extensions of the
  core](#two-extensions-of-the-core)).

| Step | Where | What you get |
|---|---|---|
| 1. The declaration | the component’s `__init__.py` | the name, the options, the entities, the services, the settings, the tab |
| 2. The extension’s C++ | `<name>_extension.h`, `.cpp` | what it does, without any platform |
| 3. The binding (capability) | `<name>_esphome.h`, hardware YAML | the hardware’s presence and values |
| 4. The YAML | shared YAML | the extension compiled, its entities named |
| 5. The tests | native tests, simulator, `api_check.py` | the same extension everywhere |

The commands on this page run at the root of the `zilloscope-sdk` repository.

## With the agent

```text
Add a BH1750 light sensor to the Zillominee.
An extension that counts the day's notifications.
```

For new hardware, the agent first offers a study, then writes what this page describes, following the extensions
rule of `CLAUDE.md`: [A capability or an extension](/dev/agent/extensions).

## What an extension brings

An extension is **declared once, in Python**, in the component that brings it. The generated code gives it to the
device’s C++, `tools/gen_config.py` gives it to the simulator and the mirrors: nothing is copied by hand from one side
to the other.

| It declares | What it becomes |
|---|---|
| its options | a block of the shared YAML, which the simulator reads too |
| its settings (`settings=`) | `Params` given to its C++ when the controller creates it; they enter the fingerprint |
| its entities (`registry.Entity`) | Home Assistant entities, made by the core, one generic class per platform |
| its declared settings (`Entity(setting=True)`) | entities whose value the display keeps (NVS on the device) |
| its services (`registry.Service`) | Home Assistant actions, through the generic service adapter |
| its tab (`registry.Tab`) | a tab of the display’s page |
| its dependencies (`requires=`) | a YAML refused when it lacks a required extension |

A **capability** is **compiled** when it is named in `zilloscope: capabilities:`. An extension **without hardware**
is when its component’s block is in the shared YAML (`zilloscope_test_extension:`).

## 1. The declaration

### A capability

Each capability has its flat component, `components/zilloscope_<capability>/`. It declares the extension with
`capability.declare`, which adds the `present` entity for it and the name of its C++:

```python
from esphome.components.zilloscope import capability, zilloscope_ns
import esphome.config_validation as cv

CONF_WHEN_ABSENT = "when_absent"
CONF_AFTER = "after"
CONF_ACTION = "action"

# Its options in the shared YAML: zilloscope: capabilities: presence: { … }
OPTIONS = cv.Schema({
    cv.Optional(CONF_WHEN_ABSENT): cv.Schema({
        cv.Required(CONF_AFTER): cv.All(cv.positive_time_period_milliseconds,
                                        cv.Range(min=cv.TimePeriod(seconds=1))),
        cv.Optional(CONF_ACTION, default="screen_off"): cv.one_of("screen_off", lower=True),
    }),
})


def settings(presence):
    """What its C++ gets of its block: the absence that darkens the display, none without a rule."""
    absent = presence.get(CONF_WHEN_ABSENT)
    if not absent:
        return {}
    after = absent[CONF_AFTER]
    return {"absent_off_ms": int(getattr(after, "total_milliseconds", after))}


capability.declare("presence", label="PRESENCE", options=OPTIONS, settings=settings, component=__name__)
```

- `label`: the name the unavailable screen shows when an effect waits for the capability.
- `options`: the schema of its block in the shared YAML.
- `settings`: a function of that block that returns `{key: value}`. The values travel as text and reach the C++ as
  `Params`. Nothing is returned when the YAML sets nothing.
- `entities`, `services`: as for an extension without hardware, below.

The C++ is named `zilloscope::<name>_extension_register`, in `<name>_extension.h` of the same component.

::: warning A new capability
The capabilities also have their bit in a mask. `components/zilloscope/capabilities.h` holds their list, **in the
order of their names**, with the values they sense (`Sensed`). `tests/tools/test_core_tables.py` checks that this
list follows the declarations. The simulator brings its own hardware: the Capabilities card of its page, and
`zs_sensed` in `sim/port/sim.cpp`.
:::

### An extension without hardware

`registry.register_extension` declares all the rest. The test extension has two sensors, a number, a declared setting,
a service and a tab:

```python
from esphome.components.zilloscope import registry

EXTENSION = registry.register_extension(
    "test",
    register="zilloscope_test::test_extension_register",
    entities=(
        registry.Entity("echo", "text_sensor", icon="mdi:message-reply-text"),
        registry.Entity("level", "number", icon="mdi:counter", min=0, max=10, step=1),
        registry.Entity("echo_length", "sensor", icon="mdi:ruler", unit="bytes"),
        registry.Entity("threshold", "number", icon="mdi:tune-vertical", entity_category="config", min=0, max=100,
                        step=5, setting=True, initial=20),
    ),
    services=(registry.Service("test_echo", (("text", "string"),)),),
    tab=registry.Tab("Test", "The test extension's tab: an extension brings a tab to the display's page."),
)

CONFIG_SCHEMA = registry.extension_schema(EXTENSION)
```

- The name: lowercase letters, digits and `_`, 24 characters at most.
- `registry.extension_schema` makes the block’s schema: its options, and an option per entity.
- `to_code` has nothing to do: the core registers the extension, adds it to the controller and makes its entities and
  services.

### The entities

`registry.Entity(key, platform, …)`: the key names the entity in the YAML, and the C++ publishes it by that name.

| Platforms | Direction | The C++ gets |
|---|---|---|
| `binary_sensor`, `sensor`, `text_sensor`, `event` | the extension publishes | nothing |
| `number`, `switch`, `select`, `text` | Home Assistant sets | the value as text (`on_control`) |
| `button` | Home Assistant presses | `"press"` |

The declaration’s defaults (`icon`, `entity_category`, `device_class`, `unit`, `accuracy_decimals`, `min`, `max`,
`step`, `options`, `max_length`, a switch’s `restore_mode`) change in the YAML as for any ESPHome entity. An entity the
YAML does not name does not exist.

The core declares its own entities the same way: the extension `core` (`CORE_ENTITIES` in
`components/zilloscope/__init__.py`), whose entities are the options of the `zilloscope:` block (`mode_sensor`,
`brightness_number`, `display_switch`…). The device makes them with the same generic classes, the simulator announces
them with the extensions’, and both hand Home Assistant’s commands to the same platform-free code
(`components/zilloscope/core_entities.h`).

### The declared settings

A `number`, `switch`, `select` or `text` entity with `setting=True` is a **declared setting**: the display keeps its
value and gives it back to the extension at each start.

- Its first value: the `initial_value` the YAML gives its entity, else the declaration’s `initial=`, else the
  platform’s own (the minimum, `false`, the first option, `""`).
- A value set by Home Assistant or by the display’s page is kept at once: in the device’s NVS (ESPHome’s preferences),
  in `web/simulator/.state/<project>/settings/<extension>.txt` in the simulator.
- It is kept under a **version** taken from what its values can be (platform, bounds, step, options). Changing its
  bounds or options forgets the old value: the extension starts again from the first one.
- A kept text holds 123 characters at most.

| Setting (`settings=`) | Declared setting (`setting=True`) |
|---|---|
| fixed at build time, by the YAML | changed at any time, by Home Assistant or the page |
| in the fingerprint: the mirrors know it | out of the fingerprint: must not change the pixels |
| received by the constructor (`Params`) | received by `on_control`, at the start then at each change |

### The services

`registry.Service(name, ((argument, type), …))`, a type among `bool`, `int`, `float` and `string`. The name is unique
among all the display’s services, the core’s included (`mode`, `notify`…: the extension `core` declares them the
same way, `CORE_SERVICES`, and the controller runs them). Home Assistant calls it `esphome.<device>_<name>`.

### The tab

`registry.Tab(label, description, name=…)` gives the extension a tab of the display’s page, named by the extension
unless `name` says otherwise (the page’s address opens it: `#<name>`). `/zilloscope/info` lists the page’s tabs in
`tabs`, in their order, and the page shows those and no other: the core’s **Home** (`name="home"`), the other
extensions’ by name (paint’s **Paint**), then **Setup** when an extension has an assistant. If the
page has a view for a tab (`VIEWS` in `web/embed/src/views.ts`), it shows that view; otherwise a generic one with its
description.

### The dependencies

| Who | How | If the extension is missing |
|---|---|---|
| an extension | `requires={"sd": registry.OPTIONAL}` | `REQUIRED`: the YAML is refused; `OPTIONAL`: accepted |
| an effect, a view | `register_effect(…, extensions={"motion": registry.REQUIRED})` | the same, at build time |
| a mode platform | `register_mode_platform(…, extensions=…)` | the same |
| an option of a type | `registry.needs("light", cv.boolean)` | the YAML that gives the option is refused |

An effect or a mode **uses** extensions; it does not declare any. An effect that requires `motion` is refused on a
display without it; an optional extension that is missing leaves the effect running without it.

## 2. The extension’s C++

The extension derives from `zilloscope::Extension` (`components/zilloscope/extension.h`). Like the rest of the core,
this code depends on no platform: it runs as it is on the device, in the simulator and in the tests.

```cpp
#pragma once
#include <cstdint>

#include "../zilloscope/extension.h"
#include "../zilloscope/params.h"

namespace zilloscope {

class Registry;

class PresenceExtension : public Extension {
 public:
  explicit PresenceExtension(const Params &params);
  void on_step(const StepContext &context, StepRequests &requests) override;
  void on_display_power(bool on, const StepContext &context) override;

 private:
  uint32_t absent_off_ms_{0};  // 0: never
  bool off_{false};
  uint32_t last_seen_step_{0};
};

void presence_extension_register(Registry &registry);

}  // namespace zilloscope
```

The registration function enters the extension under its name. The controller creates it with its settings:

```cpp
void presence_extension_register(Registry &registry) {
  registry.extensions().add<PresenceExtension>("presence");
}
```

| Method | When | For |
|---|---|---|
| constructor | when the controller creates it | reading its settings (`param_int`, `param_text`…) |
| `on_control(key, value)` | Home Assistant or the page sets an entity; a declared setting at the start | reacting to a value |
| `on_service(service, args)` | one of its services is called | `true` if it is its own |
| `on_step(context, requests)` | at the start of each step | its rules |
| `on_display_power(on, context)` | Home Assistant’s switch | counting again after a switch on by hand |
| `sounds(type, context)` | a notification shows | `true`: it sounds (a `SOUND` event) |
| `correct(values)` | each time the platform gives its measures | correcting them before the effects (`motion`’s rotation) |
| `publish(key, value)` | whenever it wants | the state of one of its entities, as text |

`publish` takes values as text: `"true"`/`"false"` for a `binary_sensor` or a `switch`, a decimal number for a
`sensor` or a `number`, the text for the others, the event type for an `event`.

### The step’s rules

At the start of each step, the controller asks each extension, in its order (the capabilities’, then the others),
what it wants of the step:

- `StepContext`: the step, the capabilities present at this step and at the one before, their values (`Sensed`), the
  time shown, Home Assistant’s switch, the capabilities the running effect uses.
- `StepRequests`: a brightness limit (the lowest wins), the darkness, events, actions (`StepAction::NEXT_EFFECT`).

The controller then applies the requests **in a fixed order**: the limits, the darkness, the events, the actions. It
keeps the composition: the brightness is the lowest of the limits and of Home Assistant’s number. The rule of
`presence`:

```cpp
void PresenceExtension::on_step(const StepContext &context, StepRequests &requests) {
  if (absent_off_ms_ == 0)
    return;
  const CapabilityMask bit = capability_bit(Capability::PRESENCE);
  if (!(context.present & bit) || !(context.was_present & bit) || context.sensed.presence) {
    last_seen_step_ = context.step;
    off_ = false;
  } else if (uint64_t(context.step - last_seen_step_) * kStepMs >= absent_off_ms_) {
    off_ = context.display_on;  // switched off by hand: not its darkness
  }
  requests.off = requests.off || off_;
}
```

::: tip Determinism
A rule reads only its context: never the system’s clock, never `millis()`. A mirror plays none: it reads the state the
device publishes (brightness, capabilities present). The brightness, the darkness and the running effect therefore
reach the mirrors with nothing more.
:::

### The setup assistant

An extension may offer an assistant of a few steps, led from the **Setup** tab of the display’s page: measure, let the
user act, then keep a result (a calibration, for instance). It declares it in Python
(`register_extension(…, setup=True)`, or `capability.declare(…, setup=True)`): the display’s page then has the Setup
tab, the `setup` feature of its web channel (`components/zilloscope_web/setup_feature.h`). Its C++ returns it from
`setup()`, a `SetupProcedure` (`components/zilloscope/setup.h`):

| Method | For |
|---|---|
| `info()` | the description, as data: title, steps (instruction, live values, buttons and sliders), the result’s keys, version |
| `begin(context)` | a session starts |
| `on_step(step, context, values)` | at each step: measuring, giving the live values |
| `on_command(step, key, value)` | a button (`"press"`) or a slider of the step: its value a number already within the slider’s `min` and `max` (the controller refuses any other) |
| `ready(step)` | the step’s condition: the session goes no further until it is met |
| `result()` | after the last step: the result, as text by key |
| `use(values)` | the result in use: the one kept, else the YAML’s `calibration:`, else none; `kept_number` (`setup.h`) reads a number of it, within bounds |

The controller leads one assistant at a time: begin, command, next, cancel (the result before comes back), apply
after the last step, reset (the YAML’s values come back). It keeps the result with the declared settings, under the
procedure’s **version**: a result kept under another version is not read back. During the session, the display shows
the core’s setup screen (the title, the step, the instruction, a bar of the steps) instead of the mode, and the
mirrors draw it from the display state.

The Setup tab draws each assistant from its description, with no code of the extension’s own: the instruction, the
live values (about four times a second: a change of step or of the step’s condition comes at once), the step’s
buttons and sliders (a slider starts at the live value of the same key, when the step gives one), then “Cancel” and “Next”, “Apply” at the last step, available only once the step’s condition is met. Outside a
session, a card per assistant tells where the result comes from, and gives the `calibration:` line to copy into the
binding to keep it after an erase of the flash. An assistant without result keys is a **check**: nothing is kept,
its card says so (“a check, nothing kept”, no “Reset”) and its last button is “Done”; `rtc`’s
(`components/zilloscope_rtc/rtc_setup.h`) is the example, which has the binding read and write the chip, in its
loop.

A result acts in the extension, before the values the effects get (`correct`), or through what the controller
already publishes (the brightness): the mirrors never have to recompute it. The assistant itself measures the values
from before the correction (`context.raw`) and the peaks the platform measures faster than the steps (`context.peaks`,
such as `motion.jolt`, the binding’s strongest jolt; `Controller::raw_peak`). `motion`’s assistant
(`components/zilloscope_motion/motion_setup.h`) is the complete example. The test extension has one of two steps (`TestProcedure`).

## 3. A capability’s binding

On the device, a capability binds to a generic ESPHome component in the **hardware YAML**: a sensor, a
`binary_sensor`, the `motion` component… The chip behind it remains ESPHome’s business: another radar changes the
hardware YAML, never the core.

```python
PresenceBinding = zilloscope_ns.class_("PresenceBinding", capability.CapabilityBinding)

CONFIG_SCHEMA = capability.binding_schema(
    PresenceBinding, {cv.Required(CONF_BINARY_SENSOR_ID): cv.use_id(binary_sensor.BinarySensor)}
)
FINAL_VALIDATE_SCHEMA = capability.final_validate("presence")


async def to_code(config):
    var = await capability.register_binding(config, "presence")
    cg.add(var.set_sensor(await cg.get_variable(config[CONF_BINARY_SENSOR_ID])))
```

- `binding_schema` adds the display’s id and the optional `present` entity.
- `final_validate` refuses a binding whose capability is not enabled in the shared YAML.
- `register_binding` makes the component, registers the extension (the binding brings it: a capability enabled but
  not bound has none) and makes the `present` entity.

A capability whose extension has an assistant gives its binding a calibration:
`capability.binding_schema(…, calibration={"offset": cv.float_})`, a key of the result and its validator. The binding
then takes two options:

- `calibration:`: the values the extension uses while no result is kept. In the hardware YAML, they survive an erase of
  the flash;
- `setup_state:`: a diagnostic text sensor, which tells where the result comes from: `set 2026-12-07`, `from YAML` or
  `not set`.

The binding’s C++ (`<name>_esphome.h`, left out of the WebAssembly) tells whether the capability is there and what it
senses:

```cpp
class PresenceBinding : public CapabilityBinding {
 public:
  PresenceBinding() : CapabilityBinding(::zilloscope::Capability::PRESENCE) {}
  void set_sensor(binary_sensor::BinarySensor *sensor) { this->sensor_ = sensor; }
  void setup() override {
    this->sensor_->add_on_state_callback([this](bool someone) { this->update_(true, someone); });
    this->update_(this->sensor_->has_state(), this->sensor_->has_state() && this->sensor_->state);
  }

 protected:
  void update_(bool known, bool someone) {
    this->sensed_().presence = someone;  // taken at the next step
    this->set_present_(known);
  }
  binary_sensor::BinarySensor *sensor_{nullptr};
};
```

## 4. The YAML

In the shared YAML, a capability is enabled with its options:

```yaml
zilloscope:
  capabilities:
    presence:
      when_absent: { after: 10min }
```

An extension without hardware, by its component’s block, which also names its entities:

```yaml
zilloscope_test_extension:
  echo: { name: Test echo }
  level: { name: Test level }
  echo_length: { name: Test echo length }
  threshold: { name: Test threshold, initial_value: 25 }
```

A capability’s binding goes in the hardware YAML, with its `present` entity if wanted:

```yaml
zilloscope_presence:
  binary_sensor_id: radar_presence
  present:
    name: Presence sensor present
```

## 5. The tests

- **Native test**: the extension is created in a test `Registry`, as in `tests/controller_test.cpp`
  (`test_extensions`, the capabilities’ rules; `test_setup`, the assistant) and `tests/settings_store_test.cpp` (the
  declared settings, an assistant’s result kept in the simulator’s file).
  `python3 tools/run_tests.py` runs them with the rest.
- **Setting functions**: `tests/registry/test_extension_settings.py` calls each capability’s `settings` function.
- **Simulator**: `python3 tools/simulator.py <project> build`, then the **Extensions** card of its page shows the
  entities and their values, and sets the declared settings and the other writable entities.
- **Device and simulator agree**: `python3 tools/simulator.py <project> test config` compares the settings and the
  added extensions both sides give.
- **What Home Assistant sees**: `web/simulator/tools/api_check.py --port <api> --reference
  tests/api-reference/<project>.json` on a running simulator; `--write-reference` after a deliberate change.

```sh
python3 tools/run_tests.py
python3 tools/simulator.py testbed build
python3 tools/simulator.py testbed test config
```

## Two extensions of the core

### The core, an extension

The core declares itself as an extension, `core` (`registry.CORE_EXTENSION`, `components/zilloscope/__init__.py`):

| It declares | Where | Implemented by |
|---|---|---|
| its entities, `CORE_ENTITIES` | the options of the `zilloscope:` block (`mode_sensor`, `brightness_number`…) | `CoreEntities` (`core_entities.h`), shared by the device and the simulator |
| its services, `CORE_SERVICES` | `mode`, `notify`, `start_stream`… | the controller (`Controller::call`) |
| its tab | `registry.Tab("Home", …, name="home")`, always first | the page’s home view |

It is not added as the other extensions: the controller is its implementation, and
`Controller::extension_service("core", …)` calls `call()`. A `<service>_button` of the core calls the service of that
name.

### paint, a complete extension without hardware

`components/zilloscope_paint/` brings everything an extension can: a mode type, a feature of the web channel, a tab,
entities and services, and the display’s images. Its declaration:

```python
EXTENSION = registry.register_extension(
    "paint",
    register="zilloscope::paint_extension_register",
    entities=(
        registry.Entity("clear_button", "button", icon="mdi:eraser"),
        registry.Entity("image_count_sensor", "sensor", icon="mdi:image-multiple"),
    ),
    services=(registry.Service("paint_clear", ()), registry.Service("paint_show", (("name", "string"),))),
    tab=registry.Tab("Paint", "Draw on the display, keep and show images"),
    component=__name__,
)
```

- **Its block and its mode.** The block `zilloscope_paint:` compiles it; its mode stays in `zilloscope_mode:` (its
  place among the modes), through a platform of its own, `zilloscope_mode_paint`, declared with
  `extensions={"paint": registry.REQUIRED}`: the mode without the block is refused. The block without the mode is
  refused by the component’s final validation. The mode platform does not load `zilloscope_paint` (no `AUTO_LOAD`):
  loading it would compile the extension without its block.
- **What the platform has.** The component needs the web channel (`DEPENDENCIES = ["zilloscope_web"]`). Its
  extension, created by the controller, does not reach the channel nor the stores of images: it only **takes the
  requests** (`on_control`, `on_service`: `take_clear`, `take_show`) and publishes the count it is given. The paint
  feature of the channel (`PaintFeature`, `paint_feature.h`), attached by the platform with the controller and the
  storage feature, **carries them out** in the platform’s loop (`update()`): it finds the extension
  (`controller->extension("paint")`) and the mode (`find_mode_of_type`), reads the image (`StorageFeature::read_named`,
  later from a memory card), replaces the drawing, switches to the mode, sends the new drawing to every page.
- **Its binding.** On the device, `ZilloscopePaintComponent` (`paint_esphome.h`) attaches the feature at setup and
  calls `update()` in ESPHome’s loop; in the simulator, `sim/port/sim.cpp` does the same after each tick.
- **Its tests.** `tests/paint_mode_test.cpp` (`test_extension`: an image shown by its name, the drawing cleared by the
  service and the button, the count that follows the images), `tests/paint/vectors.txt` for the drawing operations.

An extension that needs what only the platform has (a channel, a store, a socket) follows the same split: the
extension takes the requests, the platform’s object carries them out.
