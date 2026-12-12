# The registry

The registry links the **name** of a type in the YAML to the **code** that creates it. It has two sides: Python,
where each component declares its types when it is imported, and C++, where each component registers them before the
configuration.

## The Python side

`components/zilloscope/registry.py`: a component that brings types declares them when it is imported.

```python
registry.register_effect("fire", "megazillo::register_fire",
                         sizes=registry.exactly(192, 64), schema=FIRE_SCHEMA,
                         sources=["fire.cpp"], component=__name__)
```

| Function | Declares |
|---|---|
| `register_screen(name, register, sizes=, schema=, slots=)` | a screen; `slots=` keeps it for some slots |
| `register_notification(name, register, …)` | a notification screen |
| `register_view(mode_type, name, register, …, extensions=)` | the view of a mode type |
| `register_effect(name, register, …, extensions=)` | an effect |
| `register_mode_platform(platform, mode_type, register, …)` | a mode platform |
| `register_extension(name, …)` | an extension ([Extensions and capabilities](/dev/architecture/extensions)) |

Each declaration gives:

- the **C++ function** that adds it to the registry, called once by the generated code;
- the **sizes** it accepts (`registry.exactly(w, h)`, or a range), checked against the display’s size;
- the **schema** of its options, which also serves the simulator’s test bench (`option_kind` for a custom validator,
  `needs()` for an option that needs a capability);
- the **extensions** it uses, required or optional (`extensions={"motion": registry.REQUIRED}`).

In the YAML, a type is chosen by its name, or by a mapping with `type:` and its options:

```yaml
waiting: zillominee_waiting
waiting: { type: zillominee_waiting, speed: 2 }
```

## Finding the components

A component that brings types **is not declared in the YAML**:

- `discover()`: an unknown type makes the local external components import;
- `auto_load()`: the components that name types (`zilloscope`, `zilloscope_mode`, `zilloscope_effects`) load those
  that bring them;
- `source_filter()`: a type that has its own sources (`sources=`, `component=__name__`) is compiled only when used.
  The device compiles only the effects its YAML names; the simulator compiles all of them, for its test bench.

## The C++ side

`components/zilloscope/registry.h`: the registry holds one factory per kind of type.

```cpp
registry.effects().add<PlasmaEffect>("plasma");  // PlasmaEffect(params), or PlasmaEffect() without options
registry.effects().add("fire", [](const Params &params, Registry &) -> std::unique_ptr<Effect> {
  // a lambda when the factory does more than build the type
  return std::unique_ptr<Effect>(new FireEffect(int(param_int(params, "block", 2)), fx::Pace(params)));
});
```

| Access | Factory |
|---|---|
| `screens()`, `notifications()` | the screens, the notification screens |
| `modes()`, `effects()` | the mode platforms, the effects |
| `views<V>()` | the views of a mode type (`ClockView`, `WeatherView`…) |
| `extensions()` | the extensions’ implementations |

Each component registers its types **explicitly**, through a `<component>_register(Registry &)` function, never
through a static initialiser, which a linker may drop. A type already registered keeps the first one.

## The options

The options reach the constructor **as text**, `Params` (`params.h`), as the YAML gives them: the code generated for
the device and the simulator’s configuration pass the same text, read the same way.

| Function | Reads |
|---|---|
| `param_text` | a text |
| `param_int` | an integer, decimal or hexadecimal after `0x` |
| `param_float` | a float; a value that is not finite gives the default |
| `param_bool` | `true`, `1`, `yes`, `on` or their opposites |
| `param_color` | a colour |

A type’s options in detail: [Options](/dev/custom/component-options).
