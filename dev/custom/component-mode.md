# A mode and its view

A mode has two parts. In the **core**, the mode’s **platform** holds its data: the time, values from Home Assistant.
In each **project**, a **view** draws them for the display’s size. This page follows the core’s `weather` mode and
Megazillo’s `megazillo_weather` view. The principle: [Screens, modes and views](/dev/architecture/screens-modes-views).

| Part | Where | Example |
|---|---|---|
| the view’s interface and the data | `components/zilloscope_mode_<name>/<name>_mode.h` | `WeatherView`, `WeatherData` |
| the mode’s class | `<name>_mode.h`, `<name>_mode.cpp` | `WeatherMode` |
| the ESPHome platform | `components/zilloscope_mode_<name>/zilloscope_mode.py` | the options `entity_id`, `low_entity_id`, `high_entity_id` |
| each project’s view | `projects/<project>/esphome/components/<project>_screens/` | `megazillo::WeatherView` |

A new mode type is therefore a component of the core and a view in **every** project that uses it.

## With the agent

```text
Redo Megazillo’s weather view, with a three-day forecast.
A countdown mode, set from Home Assistant.
```

For a new mode, the agent first offers a study, then writes what this page describes:
[A mode, a view, a screen](/dev/agent/modes-and-screens). This page serves to review its work, or to write it
yourself.

## 1. The data and the view’s interface

The mode defines what it passes to the view, and the interface each project implements:

```cpp
struct WeatherData {
  std::string condition;   // Home Assistant condition ("sunny", "partlycloudy"...), empty if unknown
  float temperature{NAN};  // NAN if unknown, like low and high
  float low{NAN};
  float high{NAN};
};

class WeatherView {
 public:
  static constexpr const char *kViewKind = "weather";
  virtual ~WeatherView() = default;
  virtual void render(Canvas &canvas, const WeatherData &weather, const ViewContext &ctx) = 0;
};
```

`kViewKind` is the kind of this mode’s views, the one of `register_view` on the Python side. An unknown datum has a
value that says so (`NAN`, an empty string): the view then shows something else (“NO WEATHER DATA”), never an
invented value.

## 2. The mode’s class

```cpp
class WeatherMode : public Mode {
 public:
  WeatherMode(std::unique_ptr<WeatherView> view, const Params &params);
  const char *type() const override { return "weather"; }
  void render(Canvas &canvas, const ModeContext &ctx) override;
  std::vector<InputSpec> inputs() const override;
 private:
  void named() override;  // makes keys_
  std::unique_ptr<WeatherView> view_;
  std::string entity_, low_entity_, high_entity_;
  enum Key { CONDITION, TEMPERATURE, LOW, HIGH, KEY_COUNT };
  std::string keys_[KEY_COUNT];  // "<name>.condition"...
};
```

| Method | Role |
|---|---|
| the constructor | receives its view, already created, and reads its options (`param_text(params, "entity")`…) |
| `named()` | its name is set (right after it is made): where it makes its input keys, once |
| `inputs()` | declares the Home Assistant values it reads |
| `render(canvas, ctx)` | at each step: reads its inputs from `ctx.inputs`, fills its data, calls the view |
| `mirrored()` | `true` by default; `false` for a mode the mirrors cannot compute (`paint`’s drawing) |

**The inputs.** Each `InputSpec` ties a key `<mode name>.<field>` to an entity, and possibly to one of its
attributes. The keys are made once, when the mode is named:

```cpp
void WeatherMode::named() {
  keys_[CONDITION] = name() + ".condition";
  keys_[TEMPERATURE] = name() + ".temperature";
  // LOW, HIGH...
}

std::vector<InputSpec> WeatherMode::inputs() const {
  std::vector<InputSpec> specs;
  if (!entity_.empty()) {
    specs.push_back({keys_[CONDITION], entity_, ""});               // its state
    specs.push_back({keys_[TEMPERATURE], entity_, "temperature"});  // its attribute
  }
  // low_entity, high_entity...
  return specs;
}
```

The ESPHome binding subscribes to these values; the simulator offers them in its page, with their starting values in
`inputs` of its `simulator.json`. The mode reads them from `ctx.inputs`: `usable(key)` (the text, or nothing for
`unavailable` and `unknown`), `number(key)` (`NAN` if it is not a number).

**Determinism.** A mode draws from the `ModeContext` alone: the step’s time (`now_ms`), the time of day (`clock`), the
inputs, and a generator drawn from (seed, mode name, step). It keeps **no state** from one step to the next: a mirror
that arrives midway draws the same frame.

**The C++ registration.** `add_view_mode` (`registry.h`) creates the view named by the `view` option, then the mode
(from its view, its view and options, or its view, options and the registry's icons, as its constructor takes them):

```cpp
void zilloscope_mode_weather_register(Registry &registry) {
  add_view_mode<WeatherMode, WeatherView>(registry, "weather");
}
```

## 3. The ESPHome platform

`zilloscope_mode.py`, in the mode’s component, declares it as a platform of `zilloscope_mode:`:

```python
registry.register_mode_platform(
    platform_name(__name__), "weather", "zilloscope::zilloscope_mode_weather_register", _params
)

CONFIG_SCHEMA = mode_schema(
    "weather",
    {
        cv.Required(CONF_ENTITY_ID): cv.entity_id,
        cv.Optional(CONF_LOW_ENTITY_ID): cv.entity_id,
        cv.Optional(CONF_HIGH_ENTITY_ID): cv.entity_id,
    },
)


async def to_code(config):
    await add_mode(config)
```

| Element | Role |
|---|---|
| `register_mode_platform(platform, type, function, params)` | the platform, the mode’s type, the C++ function that registers it, and the function that makes its options (`_params`: the YAML’s keys to those the C++ reads) |
| `mode_schema(type, options)` | the common schema (`name`, `view`, which must be a view of this kind) plus the mode’s options |
| `add_mode(config)` | the generated code: registers the type and its view, then adds the mode to the controller |

## 4. The project’s view

The view implements the interface for the project’s size, and keeps nothing from one step to the next:

```cpp
void WeatherView::render(Canvas &canvas, const WeatherData &weather, const ViewContext &ctx) {
  canvas.clear();
  draw_weather_icon(canvas, 32, 30, weather.condition, ctx.now_ms);
  if (std::isnan(weather.temperature)) {
    canvas.text(128, 18, fonts::PIXELMIX_8, "NO WEATHER DATA", kDimKhaki, 1, Align::CENTER);
  } else {
    // the temperature, large, in amber...
  }
  // the condition, the day's low and high, the colour line
}
```

It is registered twice, like an effect:

```cpp
registry.views<zilloscope::WeatherView>().add<WeatherView>("megazillo_weather");
```

```python
registry.register_view("weather", "megazillo_weather", _REGISTER, sizes=_SIZE)
```

A view can have options of its own (`schema=`): the colours of the Zillominee’s clock view, for example
([Options](/dev/custom/component-options)).

## 5. In the YAML

```yaml
zilloscope_mode:
  - platform: zilloscope_mode_weather
    name: weather            # the name Home Assistant sees
    entity_id: weather.home
    view: megazillo_weather
```

The component that brings the view is not declared: `zilloscope_mode` loads it from the view’s name. Then, as for an
effect: the simulator’s test bench (the view can be tried there alone), the tests, the dashboard
([Testing](/dev/custom/component-testing)).
