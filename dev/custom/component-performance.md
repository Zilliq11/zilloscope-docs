# Fast on the ESP32

An effect draws at each 33 ms step, on the device and in its mirrors. On the device, the step also carries the rest of
the loop: the LED output, the network. A too slow effect makes missed steps be caught up at the loop’s next pass, and
the picture stutters; the mirrors see nothing (the same pixels, late). This page sums up the core’s sheet,
[`components/zilloscope_fx/PERFORMANCE.md`](https://github.com/docteurzoidberg/zilloscope-sdk/blob/main/components/zilloscope_fx/PERFORMANCE.md),
which keeps all the measurements; the agent reads it before writing an effect (`new-effect` skill).

## The budget

| Display | Chip | Pixels | Aim | Why |
|---|---|---|---|---|
| Zillominee | ESP32 at 240 MHz | 875 | **under 8 ms** | at 8 ms, no step missed; at 14 ms, 3 %; at 24 ms, all of them |
| Megazillo | ESP32-S3 at 240 MHz | 12,288 | **under 12 ms** | the panels take 13.7 ms a frame (16.4 at worst; measured in 8 bits, a little more in the 10 bits it runs in), the core’s tick about 3 ms, the rest 1.5 ms: about 14 ms are left |

The Zillominee’s measurements date from before the continuous loop (2026-12-06): it leaves more room for an effect,
to measure again. On Megazillo, all 33 effects hold 30 frames a second without a late step; the heaviest (`life`, the
Game of Life's colonies) draws in 8.9 ms in the loop.

**A cost per pixel is paid 14 times on Megazillo**: 1 µs per pixel makes 12 ms per frame. An effect ported from a
small display is redrawn for its size, not scaled up.

**The PSRAM’s bandwidth** is Megazillo’s other limit: the DMA reads the frames from it at every refresh of the panels.
At a 20 MHz HUB75 clock, an effect that worked the PSRAM hard (the plasmas, the bubbles) starved it: the output
stopped, the panels stayed dark until a restart, and the loop measured nothing wrong. Megazillo therefore runs at
16 MHz; an effect that moves a lot of memory is watched on the panels, not only timed.

## What costs

| What | Cost on the ESP32 | Instead |
|---|---|---|
| integer add, multiply, shift; a table read | about a cycle | the pixel loop’s material |
| float add, multiply | a few cycles | fine, in moderation |
| float division, `std::sqrt` | tens of cycles | a table of inverses or distances; compare squares |
| `double`, a constant without `f` | computed in software | `0.5f`; never `double` |
| `std::sin`, `cos`, `exp`, `pow`, `atan2` | hundreds of cycles, and not the same float everywhere | forbidden: the sine table |
| `canvas.set(x, y, c)` per pixel | a call and a bounds check | write `canvas.data()` |
| per pixel, a loop over N objects | N times the pixel count | each object drawn only within its reach |
| supersampling n × n | everything paid n² times | one sample per pixel |

## What speeds it up

In the order to try them; most keep the pixels identical:

1. **`hot.h` on the first line**: the file is compiled with `-O2` in a `-Os` firmware, without changing a pixel.
2. **Take out of the pixel loop what does not depend on the pixel**: per frame, per row, per column, per diagonal, a
   table filled before the loop.
3. **Tables built once in `start()`**: sines, distances, inverses, colours.
4. **Integers in the loop**, in fixed point; the floats stay outside.
5. **Only where it matters**: each object within its reach, row by row; a square root avoided when the square
   decides.
6. **What changes slowly, at a lower resolution**: one colour per 4 × 4 block.
7. **Write the canvas directly** (`canvas.data()`, or the pen, `fx::Pen`).
8. **Stateless, by hashing**: a particle’s position computed from the time and a hash of its cycle costs nothing to
   replay.
9. **Last, a coarser grid**: it changes the picture.

**The lava lamp example** (Megazillo): thirteen blobs of wax, a metaball field. Every pixel, every blob, in floats
with a division: 14.6 ms. Each blob within its reach, row by row, the distances in integers, the inverse from a table,
the colour from a 1,024-level table, the canvas written directly: **5.8 ms**, at full resolution.

## The measurement, in three stages

From the cheapest to the heaviest:

| Stage | Command | What it tells |
|---|---|---|
| 1. the PC | `tools/bench_effects.py <project> [effect…]` | whether the frames changed since the last commit, and the time before and after; the PC is 40 to 200 times faster: it compares two versions, it does not give the budget |
| 2. a board of the chip | `tools/bench_effects.py <project> [effect…] --port /dev/ttyUSB0` | the computation’s time alone on the chip, and whether it draws the same frames as the PC; about 15 % under the time in the device’s loop |
| 3. the display | `effect_timing: true`, then `tools/measure_effects.py <yaml> [effect…]` (`--mode <mode>…` for a mode’s view) | the render time in the real loop, and the passes that caught up steps |

The second stage flashes the board: a test board, never a display in service. The third needs a measurement firmware
flashed, then the usual firmware put back, built from the last commit. Megazillo has a file for that firmware,
`megazillo-timing.yaml`, with every effect of the project in it: compiled, it also says whether everything fits in the
flash. The first two in detail:
[An effect, step by step](/dev/custom/component-effect#_4-measuring-it).

## Checking

An optimisation of an existing effect keeps its pixels. The rule that keeps them: compute once what depends only on a
row, a column or the frame, **with the same float expression, its terms in the same order**. Then `bench_effects.py`
says `same` for every effect, the pixel witnesses do not move, and `test mirror` shows no difference.

An optimisation that teaches something new is added to the core’s sheet.
