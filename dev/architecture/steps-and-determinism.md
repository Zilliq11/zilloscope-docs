# Steps and determinism

The device, the simulator and the mirrors draw **the same pixels at the same step**, without sending frames to each
other. It all rests on three rules: time cut into shared steps, randomness that comes only from generators seeded the
same way everywhere, and computations that give the same result on every processor.

## The step

The display advances in **33 ms steps** (`kStepMs`, `types.h`), numbered from the Unix epoch: the step of a date is
`epoch_ms / 33`. Two machines that have the same time are therefore at the same step, without talking to each other.
The number fits in 32 bits and wraps to zero about every four and a half years: animations only use differences of
steps, so the wrap does not show.

The time shown during a step is the time at its **start**, not the time it is computed at: a step can straddle a
second, and the device and its mirrors do not compute it at the same moment.

**The step is not the loop.** The step always lasts 33 ms, everywhere. The device’s loop, on the other hand, runs
continuously, without the 16 ms pause ESPHome usually makes between two passes: at each pass, it checks whether a new
step has started, and draws it at once. A pass too long that missed one runs it at the next. Without this continuous
loop, a pass that ended just before a step slept past it, and the frame came up to 16 ms late.

## Randomness

Each scene (the start, the waiting, an effect, a mode) gets its own generator, an `Rng` (xorshift32,
`zilloscope_gfx/rng.h`), seeded by the configuration’s seed, the scene’s name and its start step:

| Scene | Seeded by |
|---|---|
| an effect, the start or waiting screen | (seed, name, start step): it keeps a state, and a mirror replays it from its start |
| a mode, the other screens | (seed, name, step): they keep nothing from one step to the next |

**Randomness comes only from there**: never `rand()`, never the machine’s clock. The same draw therefore falls at the
same step everywhere.

## Computations

The same floating point computation can give a different result from one processor to another. The core guards
against it:

- everything is compiled with `-ffp-contract=off` (no fused multiply-add by one compiler and not by the other);
- no `std::sin`, `std::cos` nor `std::exp` outside the core: the `fx` kit’s **sine table** (`fx::isin`,
  `fx::sin_phase`), or a table written out;
- `fx::floor` instead of `std::floor`, and in the inner loops `fx::sqrt` and `fx::divide`: exact and without a library
  call.

## The late mirror

A mirror that opens in the middle of an effect only receives its name and its start step. It **replays** the effect
from that step up to the present step, then follows it. It replays only **the last minute** (`kMaxCatchUpSteps`,
1,820 steps):

- an effect therefore keeps **no state older than a minute**: what moves is computed from the time elapsed and a seed
  drawn at the start, and a state that accumulates (particles) renews itself;
- the catch-up is spread over several browser frames, so as not to freeze it; only the step reached is shown.

`tests/join_test.cpp` checks that a mirror arriving after 4,000 steps draws the same thing as the device.

## The time jump

When the time changes at once (the clock set, the device stalled for a while), the controller does not replay the
missed steps beyond the minute: it **shifts** the scenes, so that they go on where they were. The cumulated shift is
published in the display state (`shift`), and the mirrors apply it the same way.

## The live effect

A **live** effect draws what the display senses (motion, sound): a mirror cannot compute it alone. The device then
sends a **snapshot** of the effect’s state, then the values sensed at each step; the mirror loads the snapshot and
replays the following steps with these values. Without this channel, the mirror shows a placeholder instead. In
detail: [Live effects in the mirrors](/dev/architecture/live-effects).

## What checks it

| Check | What it compares |
|---|---|
| the pixel witnesses (`tests/witness_test.cpp`) | the frames of a scenario of each project with the recorded ones |
| `simulator.py <name> test mirror` | the simulator and its mirror, step by step: `0 / N steps differ` |
| `tests/join_test.cpp` | a late mirror |
| `tests/live_effects_test.cpp` | a live effect followed from a snapshot |

The rules that follow for the code: [The rules](/dev/custom/component-rules).
