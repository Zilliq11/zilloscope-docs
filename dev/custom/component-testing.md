# Testing

A component is first tried by eye, in the simulator’s test bench, then checked by the repository’s tests. The
commands run at the root of `zilloscope-sdk`.

| What | Command | What it checks |
|---|---|---|
| the simulator’s test bench | `tools/simulator.py <project> run`, **Test bench** card | the effect, screen or view on screen, with its options |
| the native and tool tests | `tools/run_tests.py` | the core, the pixel witnesses, the late mirror, the contracts |
| the mirror | `tools/simulator.py <project> test mirror` | the WebAssembly mirror against the simulated device, step by step |
| the configuration | `tools/simulator.py <project> test config` | the simulator configured like the device |
| the illustration | `npm run illustrate -- <project>` in `web/` | the documentation site’s images |

## With the agent

```text
Run the tests.
Rebuild the Megazillo simulator and run the mirror tests.
```

The `new-effect` skill goes through these tests at the end of its steps, and the `simulator` skill builds, starts and
tests the simulators. The bench itself is for looking at: the agent gives you the address of the simulator’s page.

## The simulator’s test bench

The simulator compiles **all** the types of the project’s components, even those the YAML does not use: a new type
can be tried before it enters the configuration.

```sh
python3 tools/simulator.py megazillo build
python3 tools/simulator.py megazillo run
```

In the simulator’s page, the **Test bench** card redefines an effect by its type, a screen by its slot, or a mode’s
view, with a form drawn from its options ([Options](/dev/custom/component-options)). The trial applies to the
simulated device and to the page’s mirror, stays after a `restart`, and goes with `back to the YAML`. The **time** row
changes the time shown (`23:59:50` to see midnight), the **E1.31** row sends a test stream, the **Capabilities** card
gives the sensed values (tilt, taps, sound, light, presence) and inserts the SD card.

## The native tests

```sh
python3 tools/run_tests.py
```

It runs the tools’ and the registry’s tests, builds and runs the shared code’s native tests (`tests/*.cpp`), then the
add-on’s Rust tests and the TypeScript tests of `web/`. A suite that cannot run here (no `cargo`, no
`web/node_modules`) is skipped and listed at the end; `--strict` makes that a failure.

| Test | What it checks |
|---|---|
| **the pixel witnesses** (`witness_test.cpp`) | the frames of a scenario of each project (`projects/<project>/tests/witness/`), compared with the recorded ones |
| **the late mirror** (`join_test.cpp`) | each effect of the YAML, joined after 4,000 steps by a fresh mirror: the same frame (the short memory) |
| **live effects** (`live_effects_test.cpp`) | an effect followed from a snapshot taken at any step draws the device’s frames |
| the controller (`controller_test.cpp`) | the life cycle, the services, the extensions, the stream mode |
| the assistants (`*_setup_test.cpp`) | each capability’s assistant |
| the contracts | the vectors shared with the page and the relay (web channel, paint, E1.31) |

**A deliberate change of the pixels** (an effect added to the YAML, a screen redrawn) changes the witness. Record it
again, and say so in the commit:

```sh
python3 tools/run_tests.py --record-witness
```

`--sanitize` builds the native tests with AddressSanitizer and UndefinedBehaviorSanitizer, more slowly.

## The mirror

```sh
python3 tools/simulator.py megazillo test mirror
```

The test replays the simulated device and a mirror side by side, in virtual time, as the page sees them (the mirror
draws 250 ms in the past, the state reaches it 3 ms after it is published), and compares their frames step by step,
mode by mode. Expected: `0 / N steps differ` for each mode. A differing step means the mirror no longer computes what
the device shows (the time, randomness, a state not published).

A live effect is followed through the `live` feature: the mirror joins 12 s after the effect started, with the last
snapshot and the values since. In `web/`, you can target one mode or the live effects alone:

```sh
npx tsx simulator/test/mirror-replay.ts 300 effects
npx tsx simulator/test/mirror-replay.ts 60 live
```

## What Home Assistant sees

On a running simulator, `api_check.py` compares the entities and services announced with the project’s reference
list:

```sh
~/esphome/venv/bin/python web/simulator/tools/api_check.py --port <api> --reference tests/api-reference/<project>.json
```

Expected: `identical`. A deliberate change rewrites the list (`--write-reference`), in the same commit.

## The illustration

An effect, a screen or a view shown in the documentation site has its entry in `illustrations/<project>.yaml`. The
images are drawn from the simulator, only those that changed:

```sh
cd web && npm run illustrate -- megazillo
```

They go into the `zilloscope-docs` repository (`public/media/<project>/`), and are committed there.
