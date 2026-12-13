# Effects

An effect is a type of the `effects` mode, created by the registry from its name and its options. It draws on **its
own canvas**, the whole of it, at each step, and its state depends on nothing but (seed, effect name, start step): a
late mirror can replay it.

## The class

```cpp
class Effect {
 public:
  virtual const char *type() const = 0;
  virtual void start(Canvas &canvas, Rng &rng) {}
  virtual void render(Canvas &canvas, uint64_t now_ms, uint32_t dt_ms, Rng &rng) {}
  virtual void draw_step(Canvas &canvas, const EffectContext &ctx);   // by default: render()
  virtual EffectCapabilities capabilities() const { return {}; }
  // live effect
  virtual bool saves_state() const { return false; }
  virtual void save_state(ByteWriter &out) const {}
  virtual bool load_state(ByteReader &in) { return false; }
  virtual void render_unavailable(Canvas &canvas, const EffectContext &ctx, CapabilityMask missing);
};
```

| Method | Role |
|---|---|
| `start(canvas, rng)` | once, at the start: draw the seed, build the tables |
| `render(canvas, now_ms, dt_ms, rng)` | draw a step; `now_ms` since the effect’s start, a multiple of 33 ms |
| `draw_step(canvas, ctx)` | draw a step, for an effect that uses capabilities |

Effects are **time based**: their speed does not depend on the frame rate.

## An effect that uses capabilities

An effect that uses capabilities says so in `capabilities()`, as in its Python declaration
(`register_effect(…, extensions=)`), and draws through `draw_step`. Its `EffectContext` gives the capabilities present
at this step and their values (`Sensed`):

| `EffectCapabilities` | Meaning |
|---|---|
| `required` | without one of them, the effect shows the **unavailable screen** (`render_unavailable`): **NO**, then the name of what is missing |
| `optional` | it runs without them, minus what depends on them |
| `live` | those whose values it draws: the mirrors do not receive them without the live channel |

The controller **restarts** the effect at the step where one of its capabilities appears or goes: its state never
depends on when it changed, and a mirror replays it from that step.

## A live effect

A **live** effect draws what the display senses (the marbles of `marbles`, on Megazillo, roll with the tilt) and keeps
a state a mirror cannot compute. If it can write that state and read it back (`saves_state`, `save_state`,
`load_state`, `live_state.h`), a mirror follows it all the same: it loads a snapshot the device took at a step, then
replays the following steps with the sensed values. Without that, the mirrors show a placeholder. In detail:
[Live effects in the mirrors](/dev/architecture/live-effects).

## The rules

- the time given, never a clock of its own;
- randomness from the `Rng` received, only, one draw per statement (the order of a call's arguments is open);
- a memory shorter than a minute;
- the kit’s sines, not the library’s.

Why: [Steps and determinism](/dev/architecture/steps-and-determinism). And fast: each effect has a render budget per
step ([Fast on the ESP32](/dev/custom/component-performance)).

## Where they live

Effects are drawn for a size: they go in the projects (`projects/<name>/esphome/components/<name>_effects/`), a pair
`<type>.cpp` / `<type>.h` and a `register_<type>` function each. The device compiles only those its YAML names.

Writing one: [An effect, step by step](/dev/custom/component-effect).
