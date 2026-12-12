# Guarantees

The repository keeps a list of what must **stay true** between the device, the simulator, the mirrors, the page, the
card and the add-on, and of the **check** of each guarantee: `SPECS.md`, at the root. A change that breaks a guarantee
is refused by its check; a **deliberate** change of a contract updates its check **in the same commit** (a witness
recorded again, a reference list rewritten, a version raised).

## The pixels

| Guarantee | Check |
|---|---|
| 33 ms steps from the epoch, randomness through the `Rng` alone, no floating point that depends on the platform | the pixel witnesses (`tests/witness_test.cpp`); `run_tests.py --record-witness` after a deliberate change |
| the device, the simulator and the mirrors draw the same pixels at the same step | `simulator.py <project> test mirror` (0 steps differ), the late mirror of `tests/join_test.cpp` |
| a live effect is followed from a snapshot and the step-by-step values | `tests/live_effects_test.cpp`, `tests/join_test.cpp` |
| the simulator is configured like the device | `tools/gen_config.py --check` (in `simulator.py build` and `test config`): the `main.cpp` ESPHome generates against the simulator’s calls |

## The fingerprint

| Guarantee | Check |
|---|---|
| the display publishes a fingerprint of its configuration and of its pixels’ code | `registry.py`; field 5 of the display state |
| a mirror module is built for one fingerprint; the card says so when the display publishes another | the card; `tools/deploy_card.py` shows each module’s fingerprint |
| a firmware is built from committed code | by hand: build from a clean tree, then compare the device’s fingerprint with the module’s |

## The contracts between the parts

| Contract | Its source | Check |
|---|---|---|
| the display state | `display_state.cpp` | `test_core_tables.py`: `web/common/display-state.ts` has the same fields |
| the mirror module’s calls, versioned | `sim/mirror/mirror.cpp`, `web/common/mirror.ts` | `mirror.test.ts`; the card refuses a module of another version |
| the web channel | `protocol.json` | `gen_protocol.py --check`, `test_protocol.py`, the vectors of `tests/web-channel/` |
| paint’s drawing operations | `paint.h`, `web/common/paint.ts` | `tests/paint/vectors.txt` |
| the text of a value by a format (the tiles mode’s) | `value_format.h`, `wall_time.h` | `tests/format/vectors.txt`, natively and in WebAssembly |
| the glyphs of a UTF-8 text (letters without accents, thin spaces, `?`) | `canvas.h` | `tests/glyphs/vectors.txt`, natively and in WebAssembly |
| a transition from one picture to the next (the tiles mode's) | `transition.h` | `tests/transitions/vectors.txt` natively and in WebAssembly; the test display's witness (`tests/esphome/witness/tiles.txt`) |
| a PNG, a GIF or a JPEG decoded, at the size asked, whole or its centred square (remote icons, cover art); a JPEG gives libjpeg-turbo's pixels, reduced in its DCT when it is large, the same when it is decoded as it downloads (`ByteReader` over a `ByteStream`) | `image_decoder.h` | `tests/image-decoding/vectors.txt` natively and in WebAssembly, made by `tests/image-decoding/make_vectors.py` (a JPEG's pixels are Pillow's decoding); `tests/image_decoder_test.cpp` |
| the history of a Home Assistant value (the one before its last change, the step it changed at, none for the first) | `inputs.h` | `tests/input-history/vectors.txt` natively and in WebAssembly; `controller_test` |
| an icon drawn at a time; the icons a display compiles in, the same for the device, the simulator and the mirrors, in the fingerprint | `icon.h`, `icons.py` | `tests/icon-drawing/vectors.txt` natively and in WebAssembly; `gen_config.py --check`; `tests/registry/test_compiled_icons.py` |
| the icons a display downloads: declared alike on the device and in the simulator, fetched by each at the start, at its mode's entry and when `reload_entity_id` changes (conditionally: a 304 keeps it), decoded into the icon the compiled path makes of the same file; each shows it from when it arrives there | `remote_icons.h`, `remote_icon.h`, `remote-icons.ts` | `tests/image-decoding/icons.txt` natively and in WebAssembly; `tests/controller_test.cpp`; `web/common/remote-icons.test.ts`; `gen_config.py --check`; the test display's witness (`tests/esphome/witness/tiles.txt`) |
| a mode's pictures (the media mode's covers): asked again only when the picture changes (the `cache=` of Home Assistant's proxy, not its token), none when the address is missing, the download fails or the image cannot be decoded; an address relative to Home Assistant completed by the device and the simulator, fetched by a card from its own origin | `remote_icons.h`, `picture.h` | `tests/media_test.cpp`; `web/common/remote-icons.test.ts` |
| the icons a display keeps (`source: storage`, `sd`): the same file read by the device from its storage and by each mirror through the display (the page's channel, the relay's HTTP fallback), its id as the ETag; one sent anew reloaded at once by the device and the page's mirror | `storage_icons.h`, `storage_feature.h`, `kept-icons.ts`, `addon/relay/src/icons.rs` | `tests/storage_feature_test.cpp`; `save_icon` of `tests/web-channel/vectors.txt` (the display, the page); `web/common/kept-icons.test.ts`; the relay's tests |
| the flights contract, version 1 (the flights mode's input, written by the Zilloscope Flights integration): its text read alike everywhere; an aircraft moved along its track for the age of the reading, the closest approach to the home, in integer arithmetic; the home's position in no text, firmware nor card | `flights_contract.h`, the integration's `contract.py` | `tests/flights/vectors.txt` natively, in WebAssembly and by the integration's tests, made by `tests/flights/make_vectors.py` from the integration's own implementation |
| the flights mode: the sky its view draws is a function of the step's time, its wall clock and the contract's value and the one before it; a reading older than 150 s not shown; the aircraft moved to the step's time and blended from the previous reading; the cards in turn from the epoch; the radar kit in integer arithmetic | `flights_mode.h`, `zilloscope_mode_flights/radar.h`, `angle.h` | `tests/flights_test.cpp`, `tests/gfx_test.cpp`, the test display's witness (`flights.txt`), `test mirror` |
| E1.31 packets and arbitration | `e131*` | `tests/e131-packets/`, `tests/e131-arbitration/`, shared with the Rust |
| the relay and the cards | `addon/relay/` | `tests/relay-card/vectors.txt` |

**Shared vectors** are the key: one file of messages is read by the C++, TypeScript and Rust tests. A side that
changes alone makes the other’s tests fail.

## The extensions

| Guarantee | Check |
|---|---|
| everything a component brings besides types is declared by an extension | review; `tests/registry/` |
| each declared extension has its implementation | `test_core_tables.py` |
| the core’s entities and services are those of the `core` extension, each with its handler | `test_core_tables.py`, `tests/controller_test.cpp` |
| a type that requires a missing extension is refused at build time | `tests/registry/`, `esphome config` |
| a capability is present only if its binding says so | `tests/controller_test.cpp` |
| a declared setting is kept under a version of its possible values | `tests/settings_store_test.cpp` |

## What Home Assistant sees

| Guarantee | Check |
|---|---|
| a display’s entities and services only change through deliberate changes | `api_check.py --reference tests/api-reference/<project>.json` against a running simulator, `<project>-device.json` against the device; `--write-reference` in the same commit |
| a refused service changes nothing, and the log says so | `tests/controller_test.cpp` |

## Running the checks

```sh
python3 tools/run_tests.py --strict
python3 tools/simulator.py <project> build
python3 tools/simulator.py <project> test mirror
```

The reference lists need a running simulator or the device: they are not in `run_tests.py`. The tests in detail:
[Tests](/dev/tools/tests).
