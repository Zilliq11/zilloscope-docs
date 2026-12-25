# Tests

Every test of the repository, what each one guarantees, and how to read a failure. The guarantees themselves:
[Guarantees](/dev/architecture/guarantees); testing a component step by step: [Testing](/dev/custom/component-testing).

## With the agent

```text
Run the tests.
Run the mirror tests of Megazillo.
```

The skills that change code (`new-effect`, `new-icon`, `integration-deploy`) run `run_tests.py` among their steps,
and the `simulator` skill runs the mirror tests. A pixel witness is recorded again (`--record-witness`) only for a
deliberate change of pixels, stated in the commit; for an optimisation that changes pixels, the `new-effect` skill
asks for your agreement first.

## `run_tests.py`

```sh
python3 tools/run_tests.py [--strict] [--record-witness] [--sanitize]
```

It runs, in order:

| Suite | What it checks |
|---|---|
| the tools’ tests (`tests/tools/`) | the Python scripts: the add-on’s options, dashboards, tables copied from the core, `/setup`… |
| the registry (`tests/registry/`), with ESPHome’s Python | the declarations of the types and the extensions, the expected refusals |
| the icons (`tests/icons/`), with ESPHome’s Python | the tiles mode’s icons: the style’s rules, each GIF what its module of `tools/icons/` draws |
| the native tests (`tests/*.cpp`), built in `build/native/` | the controller, the stream mode, E1.31, the web channel and its features, paint, the tiles mode, the drawing kit, the brick breaker's rules (`brick_game_test.cpp`: every level cleared in time), the field of rocks (`rock_game_test.cpp`: every wave cleared in time, few ships lost), the Game of Life (`life_test.cpp`: known patterns, the colonies, the light), the platform game's levels (`plumber_level_test.cpp`: every one can be won), the shooter’s raids (`shooter_raid_test.cpp`: few ships lost, a boss that ends in time), the trains (`train_ride_test.cpp`: any of them in any landscape, a frame drawn alone the same as the one played), the bombers’ rounds (`bombers_round_test.cpp`: one winner, in time, each colour as often), the screen savers (`screensavers_test.cpp`: each one drawn alone the same as played, their turn, the corner, the way out of the maze), the marble run (`marble_run_test.cpp`: no marble leaves its way nor touches another), the fireworks (`fireworks_show_test.cpp`: a frame drawn alone the same as the one played, no step with too many sparks, every kind of shell), the racer’s stages (`racer_stage_test.cpp`: no vehicle ever touches ours, the grand prix always ends first, a frame drawn alone the same as the one played), the gold runner’s games (`gold_runner_test.cpp`: every one won in time, nobody inside a brick, a mirror that joins late shows the same), the light bikes’ rounds (`lightbikes_round_test.cpp`: one winner, in time, nobody through a wall, each colour as often, a mirror that joins late shows the same), the speedster’s runs (`speedster_run_test.cpp`: the gate reached in time, the hare never under the ground nor stuck, every ring of the pipe and no bomb, a frame drawn alone the same as the one played), the games of the falling blocks (`blocks_game_test.cpp`: one winner, in time, no piece over another, the grey lines sent are the ones received, each side as often, a frame drawn alone the same as the one played), the soldier’s games (`demons_game_test.cpp`: every map whole, the gate reached in time with every demon dead, nobody in a wall, a frame drawn alone the same as the one played), the tiny racers’ races (`tiny_racers_test.cpp`: one winner, in time, nobody off the road, nothing lying on it, each driver as often, a frame drawn alone the same as the one played), the muncher’s levels (`muncher_level_test.cpp`: every maze whole, without a dead end, every crumb eaten in time with a life left, or for one level in eight the last life lost with little left to eat, nobody through a wall, whoever is caught comes home, a frame drawn alone the same as the one played), the warp (`warp_ludicrous_test.cpp`: the usual jump the same as before its option `ludicrous`, a flight that never goes back, whole tartans, a frame drawn alone the same as the one played), the artillery’s battles (`artillery_battle_test.cpp`: one winner, in time, each team as often, nobody inside the ground nor in the air, the points only go down, no shell without an end, a frame drawn alone the same as the one played), the crossing’s rounds (`crossing_round_test.cpp`: every animal home in time, nobody under a vehicle nor in the water, whoever is bumped starts again, as many animals as asked, a frame drawn alone the same as the one played), the dungeon’s levels (`dungeon_plan_test.cpp`: a way to the stairs with its door, its chest and its two fights, in time, nobody through a wall nor a shut door, nobody dies, a frame drawn alone the same as the one played), the storm (`storm_test.cpp`: lightning in every round, never more flashes than strikes, no two signs that say the same, the three places in turn, a frame drawn alone the same as the one played), the VU meters (`vu_meter_test.cpp`: the needle, the peak, the lamps and the tape each in its time, no sound level that breaks them, a mirror that takes a snapshot draws the same frames), Megazillo’s demo (`demo_chapters_test.cpp`: every chapter of its two styles in turn, a chapter kept alone, any words or none in its scrollers, a frame drawn alone the same as the one played), the levels of Megazillo’s rescue (`rescue_cave_test.cpp`: every gnome home in time, nobody inside the rock, in the air nor in the water, a job given once, every kind of job seen, a frame drawn alone the same as the one played), the koi pond’s days (`koi_pond_test.cpp`: nothing jumps from one step to the next, the season changes behind the mist, lanterns by night only, every carp at every meal, a frame drawn alone the same as the one played), the Solar System (`orrery_test.cpp`: every body in turn, nothing jumps from one step to the next, no map painted late, a frame drawn alone the same as the one played), the jobs of the getaway (`getaway_job_test.cpp`: the paint shop reached in time, the road block leapt over, the police always behind, nobody under a vehicle, no jump of the view, a frame drawn alone the same as the one played), the songs of the fretboard (`fretboard_test.cpp`: the notes in order, none on a string still held, a score that only goes up, the blue neck during a chorus, nothing seen through the neck, a frame drawn alone the same as the one played), the war room (`war_room_test.cpp`: every missile goes from a land to another one, in time and on the display, the film dark at its cuts and white at the blast, in each style a frame drawn alone the same as the one played), the ducks (`ducks_test.cpp`: every pose and every costume has room in its picture, every option is seen, in each style a frame drawn alone the same as the one played), the llamas (`llamas_test.cpp`: every visit over in time, every coat seen, no llama of the herd that jumps from one place to another, the young one’s laps ending behind its mother, in each style a frame drawn alone the same as the one played), the beach (`beach_test.cpp`: Nessie once a minute, in each of her outfits, never still nor back, in each scene a frame drawn alone the same as the one played), the assistants, the core’s contracts (`contracts_test.cpp`: the format of values, the glyphs of a text, an icon drawn, the history of the inputs, the transitions, the image decoder, the icons made from images, the flights contract), the image decoder's robustness (`image_decoder_test.cpp`), the pixel witnesses, the late mirror |
| the core’s contracts in WebAssembly (`contracts_test.cpp` built by Emscripten in `build/wasm/`, run by Node) | the same vectors as natively: the device’s compiler and the mirrors’ agree |
| the add-on’s Rust tests (`cargo test` in `addon/`), then `clippy` and `cargo fmt --check` | the relay, its web channel client, its messages to the cards, its gallery, the arbitration; the cast |
| the Home Assistant integrations’ tests (`pytest` in `integrations/<name>/`), with their own venv | Zilloscope Flights: its sources, its sensors, its configuration flow, the flights contract on the shared vectors |
| the web tests (`npm test` in `web/`) and the type check (`npm run check`) | the page, the card, the simulator |

A suite that cannot run (no `cargo`, no venv for the integrations, no `web/node_modules`) is **skipped** and listed at the end. `--strict`, or the
`CI` variable, makes that a failure: it is what continuous integration runs. `--sanitize` builds the native tests
with AddressSanitizer and UndefinedBehaviorSanitizer, in `build/native-sanitize/`.

## The pixels

| Test | Guarantees | After a deliberate change |
|---|---|---|
| **the pixel witnesses** (`witness_test.cpp`) | a scenario of each project (`projects/<project>/tests/witness/`) draws the same frames as recorded | `run_tests.py --record-witness`, said in the commit |
| **the late mirror** (`join_test.cpp`) | each effect, joined after 4,000 steps by a fresh mirror, draws the same frame | nothing: it must always pass |
| **live effects** (`live_effects_test.cpp`) | an effect followed from a snapshot draws the device’s frames | nothing |
| **the mirror** (`npm run test:mirror`, `simulator.py <project> test mirror`) | the WebAssembly mirror against the simulated device, step by step: `0 / N steps differ` | nothing |

A witness that fails without a deliberate change means a pixel moved: a computation, an order of terms, a random
draw. `tools/bench_effects.py` tells which effect changed.

## The shared contracts

The same file of messages is read by the tests of several languages; a side that changes alone makes the other fail.

| Vectors | Read by |
|---|---|
| `tests/web-channel/vectors.txt`, `payloads.txt` | the C++ (the device), the TypeScript (the page), the Rust (the relay) |
| `tests/relay-card/vectors.txt` | the relay and the card |
| `tests/paint/vectors.txt` | the C++ and the page |
| `tests/format/vectors.txt`, `tests/glyphs/vectors.txt`, `tests/icon-drawing/vectors.txt`, `tests/input-history/vectors.txt`, `tests/transitions/vectors.txt`, `tests/image-decoding/vectors.txt` and `icons.txt` (and their files, made by `make_vectors.py` next to them) | the C++, natively and in WebAssembly |
| `tests/e131-packets/packets.txt` | the device, the simulator, the relay and the cast |
| `tests/e131-arbitration/` | the C++ and the relay |

**The tables copied from the core** (`tests/tools/test_core_tables.py`): what the Python, the TypeScript or the
simulator copy from the C++ (the notification types, the display state’s fields, the core’s entities and services,
the extensions and their implementations) is compared with its source.

**The web channel’s numbers**: `tests/tools/test_protocol.py` runs `gen_protocol.py --check`.

## Outside `run_tests.py`

| Test | Why apart |
|---|---|
| `simulator.py <project> test mirror` | it needs the built WebAssembly |
| `api_check.py --reference` | it needs a running simulator, or the device ([Test stream and API](/dev/tools/stream-and-api)) |
| `esphome config` | it validates a hardware YAML, without compiling |

## Reading a failure

`run_tests.py` shows the useful lines of the failing suite, and keeps the full log in the tools’ cache. A native test
gives the file and the line of the assertion; a witness, each part of the scenario that differs (`DIFF <part>: <n>
step(s)`) and the first gap; `test mirror`, the first differing steps and the box of the pixels that differ.
