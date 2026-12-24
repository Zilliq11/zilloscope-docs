# Writing an effect

An effect is a type of the `effects` mode, drawn by a project for its size. It runs on the device, in the simulator
and in the card’s mirror, which must draw **the same pixels at the same step**. The `new-effect` skill guides its
writing, its porting, or its speeding up.

## What to ask

```text
A snow effect for Megazillo, with wind.
Port the Zillominee's aquarium effect to Megazillo.
The fire stutters on Megazillo: speed it up.
```

The agent asks for the project (its size, its chip), what the effect shows, and whether it ports something existing.
It reads the project’s effects: they are its models.

## The steps

```text
mock-ups ─► choice ─► C++ on the kits ─► registration, YAML ─► fast, measured ─► tests, mirror ─► images, docs
```

### Mock-ups first

Before any C++, the agent writes **an animated HTML page**: the display at its size and in its LED look, several
variants side by side, with pause, restart and speed. It serves it on your machine and gives you its address. You
choose one variant, or a mix that becomes options of one effect type. A second round is normal.

The mock-ups stay out of git, in `projects/<name>/docs/mockups/`, and each round is noted in
`projects/<name>/docs/mockups.md`.

### The C++

The agent writes the chosen variant on the existing **drawing kits** rather than reinventing them: the core’s canvas,
colours and drawings in letters (`drawing.h`), the `fx` kit (integer sines, sprites, paths, the pen of pixel art,
`cycles.h` for the draws), and the projects’ kits (the Zillominee’s `kit.h`, Megazillo’s `palette.h`). It follows the
rules of the core:

- the drawing depends on the time given, never on a clock of its own;
- randomness comes only from the `Rng` received;
- no `std::sin` nor `std::cos`: the kit’s sines, so that every processor gives the same pixels;
- a short memory: what moves is computed from the time elapsed and a seed, so that a late mirror catches up with the
  device.

Then it registers it (`register_effect`) and adds it to the project’s YAML.

### Fast on the ESP32

Each effect has a **render budget** per 33 ms step: under 8 ms on the Zillominee (ESP32), under 12 ms on Megazillo
(ESP32-S3, whose panels already take 13.7 ms a frame). The agent reads the core’s sheet,
`components/zilloscope_fx/PERFORMANCE.md`, before designing the effect, then measures it, from the cheapest to the
most real:

| Stage | Where | What it says |
|---|---|---|
| 1. Native bench | your PC, `tools/bench_effects.py` | the ranking of the effects, and that the pixels did not change |
| 2. Bench firmware | a test board of the display’s chip, over USB | the real time of the computation on the chip; the agent offers it |
| 3. The device | the display, with `effect_timing` | the real loop; only with your agreement, since it means flashing |

A speed-up must change **no pixel**: the pixel witnesses check it. An approximation that changes a few of them for a
large gain is offered, measured, and done only with your agreement.

### Tests, mirror, images

The simulator rebuilt, the mirror replayed without differences, the page’s test bench for the options. The agent
then draws the effect’s illustration and describes it on the project’s effects page, in both languages.

## What to check

- The chosen mock-up and the effect in the simulator look alike: the C++ is the reference from then on.
- The measured time fits the budget.
- On the device, the effect does not stutter.

To do it by hand: [An effect, step by step](/dev/custom/component-effect),
[Fast on the ESP32](/dev/custom/component-performance), [Effects](/dev/architecture/effects).
