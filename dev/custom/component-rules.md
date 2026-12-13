# The rules

The rules every component follows, of the core as of the projects. They are written for the agent in the
repository’s `CLAUDE.md` and `ARCHITECTURE.md`, and checked by the tests where possible; here they are for a reader.

## English

The code, the identifiers, the comments, the file and folder names, the scripts, the YAML, the commit messages, the
`CLAUDE.md` files and the READMEs are **in English**. Your exchanges with the agent can be in your language; the
documentation exists in English and in French.

## Determinism

The device, the simulator and the mirrors must draw the same pixels at the same step
([Steps and determinism](/dev/architecture/steps-and-determinism)):

- **the time given** (`now_ms`, `ctx.now_ms`, `elapsed_ms`), never `millis()` or a clock;
- **randomness from the `Rng` received**, never `rand()`; one draw per statement, never two among the arguments of
  one call (`canvas.set(rng.below(w), rng.below(h), …)`): C++ leaves their order open, and GCC takes them right to left
  on x86-64, left to right on ARM;
- **a short memory**: nothing that depends on more than a minute of the past; a state that accumulates renews itself;
- **the same floats everywhere**: no `std::sin`, `cos`, `exp`, `pow` nor `double`; the sine table of `fx.h`,
  `fx::floor`;
- **integers of the same type**: `uint32_t` is an `unsigned long` on the ESP32, an `unsigned int` elsewhere;
  `fx::min` and `fx::max` accept both;
- **the sensed values** only through `ctx.sensed`, taken at the start of the step.

## Nothing specific to a size in the core

The screens, views and effects drawn for one size go in their project. Each type declares the sizes it accepts
(`registry.exactly(192, 64)`, `registry.between(...)`), and ESPHome refuses a type on a display of another size. The
core provides no screen: each project brings all of them.

## Platform-free code

The shared code is **C++17**, without ESPHome, ESP-IDF or Emscripten: it is compiled for the device, to WebAssembly
and natively for the tests. What depends on ESPHome goes in the `*_esphome.*` files, left out of the WebAssembly.

## Flat components

ESPHome only compiles the files at the root of a component: **no subfolder**. A pair `<type>.h` / `<type>.cpp` per
effect, next to its `__init__.py`.

## No lambda in the YAML

The simulator and the mirrors could not run it. What a lambda would do goes through a declared type, an option, or an
extension.

## Extensions, the one way

What a component brings besides types (Home Assistant entities and services, settings, rules of the step, assistant,
tab of the page) is declared **by an extension**, once, in Python. Never an entity, a service or a tab written by
hand, in a binding or in the simulator ([An extension](/dev/custom/component-extension)).

## Contracts and their checks

A deliberate change of a contract between the parts (the display state, the web channel, E1.31 packets, what Home
Assistant sees) updates its check **in the same commit**: a witness recorded again, a reference list rewritten, a
version raised ([Guarantees](/dev/architecture/guarantees)).

## The firmware

A firmware is neither compiled nor flashed without deciding to: the configuration is checked without compiling
(`tools/toolchain.py run esphome config <yaml>`). A firmware is built from committed code, so that the device’s
fingerprint matches the mirror module’s.

## The documentation

A change that touches what this site describes (services, entities, YAML options, the behaviour of the modes,
effects, card, add-on, tools, projects) updates the pages concerned, in both languages
([Keeping the documentation up to date](/dev/agent/docs)).
