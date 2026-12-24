# An effect, step by step

An effect is a **type** of the `effects` mode, drawn by a display project for its size. It runs in three places: on
the device, in the simulator and in the card’s WebAssembly mirror. All three must draw **the same pixels at the same
step**. This page follows the making of an effect, from the first line of C++ to its measurement on the display’s
chip, with a real example: `sweep`, a bar of light sweeping across Megazillo
(`projects/megazillo/esphome/components/megazillo_effects/sweep.cpp`).

| Step | Where | What you get |
|---|---|---|
| 1. The class and its drawing | `<type>.h`, `<type>.cpp` | the effect in C++, without any platform |
| 2. The registration | `register_<type>`, `__init__.py` | the type known to ESPHome and the simulator, with its options |
| 3. Trying it | the simulator’s test bench | the effect on screen, before touching the YAML |
| 4. Measuring it | `bench_effects.py`, on the PC then on the chip | its frames identical everywhere, its render time |
| 5. The configuration | the project’s YAML, dashboard, tests | the effect on the display and in Home Assistant |

The commands of this page run at the root of the `zilloscope-sdk` repository.

::: tip Before designing an effect
Read the core’s sheet on fast effects, [`components/zilloscope_fx/PERFORMANCE.md`](https://github.com/docteurzoidberg/zilloscope-sdk/blob/main/components/zilloscope_fx/PERFORMANCE.md): what costs on
the ESP32 (floats, divisions, square roots, library calls), the ways to reduce that cost (tables per row and per
column, tables built once in `start()`, integers in the pixel loop, objects drawn only within their reach, direct
writes to the canvas), the sine table, and each display’s budget. On Megazillo, 1 µs per pixel already makes 12 ms
per frame.
:::

## With the agent

```text
A snow effect for Megazillo, with wind.
```

The `new-effect` skill follows these steps, after animated mock-ups you choose from:
[Writing an effect](/dev/agent/new-effect). This page says what it writes, to review it or to write it yourself.

## 1. The class and its drawing

A project’s effects are in its component `projects/<project>/esphome/components/<project>_effects/`: a pair
`<type>.h` and `<type>.cpp` per effect, **at the root of the component** (ESPHome only compiles those files).

The class derives from `zilloscope::Effect` (`components/zilloscope/effect.h`):

```cpp
#pragma once
#include "../zilloscope/effect.h"
#include "../zilloscope/params.h"
#include "../zilloscope/registry.h"

namespace megazillo {

// A bar of light sweeping across the display and back, its colour slowly turning.
class SweepEffect : public zilloscope::Effect {
 public:
  explicit SweepEffect(const zilloscope::Params &params);
  const char *type() const override { return "sweep"; }
  void start(zilloscope::Canvas &canvas, zilloscope::Rng &rng) override;
  void render(zilloscope::Canvas &canvas, uint64_t now_ms, uint32_t dt_ms, zilloscope::Rng &rng) override;

 private:
  zilloscope::fx::Pace pace_;  // the speed option (fx.h)
  uint8_t hue_ = 0;   // the first colour, drawn at the start
};

// Adds the "sweep" effect type to the registry (called by the generated configuration when the YAML uses it).
void register_sweep(zilloscope::Registry &registry);

}  // namespace megazillo
```

| Method | Called | Role |
|---|---|---|
| the constructor | when the effect is created | reads the options (`param_float`, `param_int`, `param_bool`, `param_text`, `param_color` of `params.h`) |
| `type()` | | the type’s name, the YAML’s |
| `start(canvas, rng)` | once, when the effect starts | draws the seed, prepares the tables and the buffers |
| `render(canvas, now_ms, dt_ms, rng)` | at each 33 ms step | draws **the whole** canvas |

`now_ms` is the time since the effect started, a multiple of 33 ms, on 64 bits: it stays so in every product
(`fx::tmul` and `fx::sin_phase` take it as it is).

The drawing:

```cpp
#include "../zilloscope_fx/hot.h"  // first: -O2 in a -Os firmware
#include "sweep.h"

#include <algorithm>
#include <cmath>

#include "../zilloscope_fx/fx.h"

namespace megazillo {

using namespace zilloscope;

SweepEffect::SweepEffect(const Params &params)
    : pace_(params) {}

void SweepEffect::start(Canvas &canvas, Rng &rng) { hue_ = uint8_t(rng.below(256)); }

void SweepEffect::render(Canvas &canvas, uint64_t now_ms, uint32_t dt_ms, Rng &rng) {
  const uint64_t now = pace_.at(now_ms);
  const int width = canvas.width(), height = canvas.height();
  // One way and back in 4 s; the colour turns once in 25.6 s
  const float bar = (fx::sin_phase(now, 4000) + 1.0f) * 0.5f * float(width - 1);
  const uint8_t hue = uint8_t(hue_ + fx::tmul(now, 1, 100));
  for (int x = 0; x < width; x++) {
    const float distance = std::fabs(float(x) - bar);
    const uint8_t value = distance >= 24.0f ? 0 : uint8_t(255.0f - distance * 10.0f);  // a glow 24 pixels wide
    const Rgb color = hsv(hue, 255, value);
    for (int y = 0; y < height; y++)
      canvas.set(x, y, color);
  }
}

}  // namespace megazillo
```

What this example respects, and every effect must respect (in detail in [The rules](/dev/custom/component-rules)):

- **`hot.h` on the first line**: the file is compiled with `-O2` in a `-Os` firmware, without changing a pixel.
- **Determinism**: the time comes from `now_ms`, never from `millis()` or a clock; randomness comes only from the
  `Rng` received (here, the starting colour, drawn in `start`).
- **Short memory**: a frame depends only on the seed and the time. A mirror that arrives late replays only the last
  minute.
- **The same floats everywhere**: no `std::sin`, `std::cos`, `std::exp` or `std::pow`, which do not round the same way
  on the ESP32, on the PC and in WebAssembly. Instead: `fx::sin_phase(time, period)`, `fx::isin`, `fx::wave`.
- **Integers of the same type**: on the ESP32 and the ESP32-S3, `uint32_t` is an `unsigned long`, whereas it is an
  `unsigned int` on the PC. `std::min(t, 7000u)` therefore builds on the PC and fails for the device; `fx::min` and
  `fx::max` accept two integer types.

The drawing kits save rewriting everything: `zilloscope_gfx` (the canvas, its shapes, its colours, the drawings in
letters of `drawing.h`), `zilloscope_fx` (`fx.h`: sine table, `Fb`, sprites, gradients; `pen.h`: the pen of pixel art;
`cycles.h`: draws from the time only), and the projects’ own (the Zillominee’s `kit.h`, Megazillo’s `palette.h`). The
project’s existing effects are the best models.

### An effect that uses capabilities

An effect that uses a capability (see [Capabilities](/user/capabilities/overview)) declares it in C++ as in its
Python registration, and draws in `draw_step` instead of `render`:

```cpp
// Sand that slides with the tilt (motion, required), brighter with the room's light (light, optional).
class SandEffect : public zilloscope::Effect {
 public:
  const char *type() const override { return "sand"; }
  zilloscope::EffectCapabilities capabilities() const override {
    using zilloscope::Capability;
    const auto motion = zilloscope::capability_bit(Capability::MOTION);
    const auto light = zilloscope::capability_bit(Capability::LIGHT);
    return {motion, light, motion | light};  // required, optional, live (values drawn)
  }
  void draw_step(zilloscope::Canvas &canvas, const zilloscope::EffectContext &ctx) override {
    const float tilt = ctx.sensed.acceleration[0];               // in g, taken at the start of the step
    const float lux = ctx.has(zilloscope::Capability::LIGHT) ? ctx.sensed.lux : 200.0f;
    // ...
  }
};
```

| Member | Role |
|---|---|
| `capabilities()` | `required`: without them, the effect shows its unavailable screen; `optional`: it runs without them, minus what depends on them; `live`: those whose values it **draws** |
| `draw_step(canvas, ctx)` | draws a step; `ctx.now_ms`, `ctx.rng` as in `render`, plus `ctx.has(…)` (is the capability there at this step) and `ctx.sensed` (its values, rounded) |
| `render_unavailable(canvas, ctx, missing)` | draws a step when a required capability is missing; by default the core’s screen (“NO” and the missing capabilities, `unavailable.h`), whose pieces (`draw_missing_labels`, `draw_crossed_circle`, `unavailable_color`) serve for a screen of your own |

The core keeps these effects deterministic:

- the values are only read from `ctx.sensed`, taken once at the start of the step: never the sensor itself;
- when a capability the effect uses (required or optional) appears or goes, the controller **restarts** the effect at
  that step: its state never depends on when the change happened, and a mirror replays it from that step, with the
  presence the display state gives it;
- a `live` effect draws values the mirrors do not compute: it may therefore keep a state from one step to the next
  (a small simulation: the marbles of `marbles`, in `megazillo_effects/marbles.cpp`). The mirrors follow it if it can
  **save itself** (below); otherwise, while its capabilities are there, the card shows a placeholder (“LIVE”) on a
  dark screen. Its unavailable screen, on the other hand, is mirrored;
- `ctx.sensed.acceleration` follows a phone’s axes (x to the right, y up, z toward the viewer; the accelerometer’s
  measurement, `(0, 1, 0)` upright): gravity on the canvas, whose y axis goes down, is `(-x, y)`;
- an effect that uses motion receives the taps (`ctx.sensed.taps` changes): the YAML’s `on_tap` does not play while
  it runs.

A method name of its own (`draw_step`, not `draw`): a `draw()` function of the effect would hide it.

### A live effect that saves itself

To follow a live effect, a mirror (the card, the simulator’s page) starts from a **snapshot** the device took at a
step, then replays the following steps with the values the device sensed: the same pixels, at the same step. The
device sends them through the `live` feature of its web page (`zilloscope_web`); the add-on’s relay passes them to the
cards, the simulator to its page. The snapshot keeps the step, the generator and the sensed values; the effect itself
writes and reads back its own state:

```cpp
bool saves_state() const override { return true; }

void MarblesEffect::save_state(zilloscope::ByteWriter &out) const {
  out.u16(uint16_t(marbles_.size()));
  for (const Marble &m : marbles_) {
    out.f32(m.x);
    out.f32(m.y);
    out.f32(m.vx);
    out.f32(m.vy);
  }
  out.u32(taps_);
  out.u8(taps_known_ ? 1 : 0);
}

bool MarblesEffect::load_state(zilloscope::ByteReader &in) {
  if (in.u16() != marbles_.size())
    return false;  // another count: another configuration
  std::vector<Marble> loaded = marbles_;
  for (Marble &m : loaded) {
    m.x = in.f32();
    m.y = in.f32();
    m.vx = in.f32();
    m.vy = in.f32();
  }
  const uint32_t taps = in.u32();
  const bool known = in.u8() != 0;
  if (!in.done())
    return false;
  // ... refuse a value that is not finite, then keep what was read
  marbles_ = loaded;
  taps_ = taps;
  taps_known_ = known;
  return true;
}
```

| Member | Role |
|---|---|
| `saves_state()` | true: the effect can save itself, the mirrors follow it |
| `save_state(out)` | writes, after a step, everything its following steps depend on, apart from the generator and the sensed values (the controller keeps those) |
| `load_state(in)` | reads back what `save_state` wrote, on an effect of the same type and options, started the same way; `false` if it cannot (nothing changed then) |

`ByteWriter` and `ByteReader` (`components/zilloscope/bytes.h`, the core's one way to write and read bytes) write
and read `u8`, `u16`, `u32`, `i16`, `f32` and `text`, little endian. Floats travel **bit for bit**: a simulation drifts apart from the smallest error.
Past the end, every read gives 0 and `ok()` becomes false: `load_state` checks `done()` (every byte read, none past the end)
once, at the end, and refuses a value that is not a finite number before it reaches an `int`.

`tests/live_effects_test.cpp` checks that a mirror started from a snapshot taken at any step, fed with the same
values, draws the device’s frames; `tests/join_test.cpp` counts the live effects followed this way.

## 2. The registration

The type is registered twice, under the same name.

**In C++**, a `register_<type>` function adds the factory to the registry, at the end of `sweep.cpp`:

```cpp
void register_sweep(Registry &registry) { registry.effects().add<SweepEffect>("sweep"); }
```

**In Python**, a line in the component’s `__init__.py` declares the type, its size, its options and its files:

```python
# sweep: a bar of light sweeping across the display and back.
# speed: pace of the sweep, 1 = one way and back in 4 s.
_effect("sweep", cv.Schema({cv.Optional("speed"): registry.SPEED}))
```

`_effect`, made once by `registry.effects_of("megazillo", _SIZE, __name__)`, calls `registry.register_effect` with
the type’s function `megazillo::register_sweep` and the project’s size (`registry.exactly(192, 64)`: ESPHome refuses the
effect on a display of another size) and the files `sweep.cpp` and `sweep.h`; an effect written in more files names the
others in `sources=` (Megazillo’s `screensavers`). The schema validates the YAML’s options
and gives its fields to the simulator’s test bench (see [Options](/dev/custom/component-options)).
An effect that uses a **capability** (an optional hardware function of the display: SD card, motion, presence or
light sensor, sound…, see [Capabilities](/user/capabilities/overview)) declares it, required or optional, in
`extensions=` (a capability is an **extension** of the core, and an effect can require any extension the same way),
and an option that needs it goes through `registry.needs`:

```python
registry.register_effect("sand", "megazillo::register_sand", sizes=_SIZE,
                         extensions={"motion": registry.REQUIRED, "mic": registry.OPTIONAL},
                         schema=cv.Schema({cv.Optional("tilt"): registry.needs("motion", cv.boolean)}))
```

| Declaration | On a display without the extension |
|---|---|
| `REQUIRED` | `esphome config` refuses the effect |
| `OPTIONAL` | the effect is accepted, and runs without what depends on it |
| `needs(…)` on an option | `esphome config` refuses the option written in the YAML (its default asks for nothing) |

`FILTER_SOURCE_FILES = registry.source_filter(__name__)` only lets the device compile the effects its YAML names. The
native test takes all the projects’ `.cpp` files: nothing to add there.

## 3. Trying it in the simulator

The simulator compiles **all** the project’s types, even those the YAML does not use: the effect can be tried before
it is added to the configuration.

```bash
python3 tools/simulator.py megazillo build
python3 tools/simulator.py megazillo run
```

In the simulator’s page, the **Test bench** card offers the `sweep` type and the field of its `speed` option: the
effect applies to the simulated device and to the page’s mirror, and stays there until `back to the YAML`.

## 4. Measuring it

On the device, an effect draws at each 33 ms step, with the LED output and the network in the same loop. Too slow, it
makes steps be missed and the picture stutters. The measurement goes in three stages, from the cheapest to the
heaviest; the first two are here, the third and each chip’s budget are in
[Fast on the ESP32](/dev/custom/component-performance) and in [the core’s sheet](https://github.com/docteurzoidberg/zilloscope-sdk/blob/main/components/zilloscope_fx/PERFORMANCE.md).

### On the PC

```bash
python3 tools/bench_effects.py megazillo sweep
```

```text
megazillo: 192 x 64, 1000 steps x 3 start times, on this PC (us per render; the ESP32 is 50 to 200 times slower, more so on float code)
effect  frames vs HEAD  before  after  max
sweep              new           11.6  136
```

The bench draws each effect alone, 1,000 steps from three start times (0, a day, 23 days), and compares its frames
with those of the last commit (`new` for a new effect, `same` or `CHANGED` afterwards). A name absent from the YAML is
taken as a type of the project, with its default options. The PC’s time ranks the effects, but does not tell the
ESP32’s.

### On the display’s chip: the bench firmware

The bench firmware (`tools/effect_bench/board/`) is a very plain ESP-IDF firmware, without ESPHome, without LEDs,
without network. It is built with the project’s effects and the display’s build settings: `-Os`, 240 MHz, and the
chip’s own (`sdkconfig.defaults.<chip>`). It draws each effect on the chip and sends back its times and the
fingerprint of its frames over USB.

It needs a board of the display’s chip, the one of its hardware YAML:

| Project | Chip | Bench board | Port |
|---|---|---|---|
| Zillominee | ESP32 | a bare ESP32 board (DevKit) | USB bridge: `/dev/ttyUSB0` |
| Megazillo | ESP32-S3 | its own board, while it is not in service | the chip’s USB: `/dev/ttyACM0` |

::: warning The bench flashes the board
It replaces its firmware. A test board, or the board of a display not in service yet, never a display in use.
:::

The ESP-IDF is the one ESPHome installs: compile an ESP32 display once before the first bench. Under WSL, the board
goes through `usbipd` (in an administrator PowerShell for `bind`, once per board):

```powershell
usbipd list
usbipd bind --busid <id>
```

```bash
"/mnt/c/Program Files/usbipd-win/usbipd.exe" attach --wsl --auto-attach --busid <id>
```

`--auto-attach` keeps the command running: the ESP32-S3’s USB console disappears at each reset, and comes back by
itself. Then, in another terminal:

```bash
python3 tools/bench_effects.py megazillo sweep --port /dev/ttyACM0
```

```text
building and flashing the bench firmware for the esp32s3 on /dev/ttyACM0 (log: build/effect-bench/megazillo/esp32s3.log)
flashed; the board renders 1 effect(s), 300 steps x 3 start times each...
  sweep 44fecec5 900 850.1 861
megazillo: 192 x 64, on the board's esp32s3, the computation alone (ms per render)
effect   avg   max  frames vs PC
sweep   0.85  0.86          same
```

| Column | Meaning |
|---|---|
| `avg`, `max` | a frame’s render time on the chip, in milliseconds: the computation alone, without the device’s loop (about 15 % less than in the loop, measured on the Zillominee) |
| `frames vs PC` | `same`: the chip draws exactly the PC’s frames; `DIFFERENT`: a computation does not round the same way (a library function, a `double`) |

The first build takes a few minutes; the following ones, a few seconds. Several effects are measured at once
(`bench_effects.py megazillo sweep plasma --port …`), and without a name, all those of the YAML. `--chip esp32s3`
forces the chip, `--steps N` changes the number of steps.

## 5. Adding it to the display

**The YAML**: a line in the `zilloscope_effects:` list of the project’s shared YAML
(`projects/megazillo/esphome/devices/megazillo.yaml`), at the wanted place in the list; its name is Home Assistant’s
and the seed of its randomness (see [Effects](/user/customize/effects)).

```yaml
zilloscope_effects:
  - plasma: { name: plasma }
  - sweep: { name: sweep, speed: 1.5 }
```

Then the configuration check, without compiling:

```bash
python3 tools/toolchain.py run esphome config projects/megazillo/esphome/devices/megazillo-waveshare.yaml
```

**The dashboard**: each effect of the YAML has its icon in `EFFECT_ICONS` of
`projects/<project>/home-assistant/dashboard.py` (a test checks it):

```python
    "sweep": "mdi:arrow-left-right",
```

**The tests**:

```bash
python3 tools/run_tests.py
python3 tools/simulator.py megazillo test mirror
```

| Test | What it checks |
|---|---|
| the project’s witness (`witness`) | the frames of a replayed scenario. An effect added to the YAML changes the witness: that is deliberate, record it again with `python3 tools/run_tests.py --record-witness`, and say so in the commit |
| the join (`join`) | each effect of the YAML, joined after 4,000 steps by a fresh mirror: it must draw the same thing (the short memory) |
| `test mirror` | the WebAssembly mirror against the simulator, mode by mode: `0 / N steps differ` |

The tests in detail are in [Testing](/dev/custom/component-testing). Finally, the display’s firmware is rebuilt and
uploaded (see [Flashing the display](/user/firmware/flash)), and the card’s mirror module is copied to Home Assistant
again: its fingerprint follows the code and the YAML.

## And the documentation

One more effect is documented on its project’s pages, in both languages, and nowhere else: the other pages link to them.

| Where, in this site | What |
|---|---|
| `illustrations/<project>.yaml` | one line per effect: `effects/<name>: { effect: <name> }` |
| `public/media/<project>/effects/` | its images, drawn from `zilloscope-sdk`: `npm run illustrate -- <project>`, in `web/` |
| `user/projects/<project>-effects.md` | its block, in the section of its type: the name, the options of the YAML, what it shows, the image; the number of effects and types, at the top of the page |
| the same page, “Type options” | for a new type or a new option, its line |
| `illustrations/MAP.md` | one line per image |

An effect shows in the grid of the project’s page only if it takes another one’s place there. Models:
[Megazillo’s effects](/user/projects/megazillo-effects), [the Zillominee’s effects](/user/projects/zillominee-effects).
