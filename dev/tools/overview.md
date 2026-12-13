# Overview

The repository’s tools are run by hand, or by the agent through its skills. They are in `tools/` (Python) and in
`web/` (Node), and run from the root of `zilloscope-sdk`. The Python scripts work on Linux, WSL, macOS and Windows.

## Who calls whom

```text
shared YAML ──► gen_config.py ──► build/generated/<project>/ (zilloscope_config.h, config.json)
                     │
                     ▼
               build_wasm.py ──► build/wasm/<project>_sim.mjs ──► simulator.py, npm run dev
                     │       └─► build/wasm/<project>_web.mjs ──► build_card.py ──► deploy_card.py ──► Home Assistant
                     │
run_tests.py ──► tests of the tools, the registry, native, Rust, web
build_addon.py ──► build/addon/zilloscope_cast/ ──► deploy_addon.py ──► Home Assistant
```

## The commands

| Command | What it does | Page |
|---|---|---|
| `tools/doctor.py [--json] [--offline]` | what the machine has, and what is missing | [The build tools](/dev/tools/toolchain) |
| `tools/parity.py [--mirror] [--no-addon]` | the same files built on the machine and in the image | [The build tools](/dev/tools/toolchain) |
| `tools/toolchain.py build-image \| tag \| run \| shell \| version \| prune` | the build tools, on the machine or in the Docker image | [The build tools](/dev/tools/toolchain) |
| `tools/simulator.py <project> build \| run \| stop \| status \| logs \| test` | the simulators | [The simulator](/dev/tools/simulator) |
| `tools/gen_config.py <yaml> [--check]` | the configuration of the simulator and the mirrors | [Configuration and WebAssembly](/dev/tools/config-and-wasm) |
| `tools/build_wasm.py [project…] [sim\|web]` | the WebAssembly of the simulated device and the mirror | [Configuration and WebAssembly](/dev/tools/config-and-wasm) |
| `tools/gen_protocol.py [--check]` | the web channel’s numbers, in the three languages | [Generated files](/dev/reference/generated-files) |
| `npm run embed` (in `web/`) | the display’s page | [The display’s page](/dev/tools/web-page) |
| `tools/run_tests.py [--strict] [--record-witness]` | all the tests | [Tests](/dev/tools/tests) |
| `npm run card`, `tools/deploy_card.py` | the card and the mirror modules, copied to Home Assistant | [The card](/dev/tools/card) |
| `tools/build_addon.py`, `tools/deploy_addon.py`, `tools/addon_options.py` | the Cast add-on | [The Cast add-on](/dev/tools/cast-addon) |
| `tools/deploy_integration.py` | the Home Assistant integrations, copied to Home Assistant | [The integrations](/dev/tools/integrations) |
| `tools/ha_api.py` | Home Assistant’s API: the card’s resource, the add-on, a restart, an integration’s state | [The Cast add-on](/dev/tools/cast-addon), [The integrations](/dev/tools/integrations) |
| `tools/new_display.py <name> --size WxH` | a new display’s skeleton | [A new display](/dev/tools/new-display) |
| `tools/make_font.py` | a TTF font into a bitmap font | [Fonts](/dev/tools/fonts) |
| `tools/bench_effects.py`, `tools/measure_effects.py` | the effects’ render time | [Fast on the ESP32](/dev/custom/component-performance) |
| `record.ts`, `make_gif.py`, `npm run illustrate` | recordings and illustrations | [Recordings](/dev/tools/recording) |
| `stream.ts`, `api_check.py` | a test E1.31 stream; what Home Assistant sees | [Test stream and API](/dev/tools/stream-and-api) |

## The skills that run them

The agent goes through its skills, which know in what order to run these tools and what to check afterwards
([The skills](/dev/agent/skills)):

| Skill | Tools |
|---|---|
| `simulator` | `simulator.py`, `build_wasm.py`, `api_check.py` |
| `card-deploy` | `deploy_card.py`, `ha_api.py card-resource` |
| `cast-addon` | `build_addon.py`, `deploy_addon.py`, `addon_options.py`, `ha_api.py addon` |
| `integration-deploy` | `deploy_integration.py`, `ha_api.py restart`, `ha_api.py integration` |
| `new-display` | `new_display.py`, then the simulator and the card |
| `new-effect` | `bench_effects.py`, `measure_effects.py`, `run_tests.py`, `simulator.py test mirror` |
| `setup` | `doctor.py`, `toolchain.py` |

## The settings

The tools read `.env` at the root of the repository (its keys are in `.env.example`), written by `/setup`: Home
Assistant’s address (`ZS_HA_HOST`) and token (`ZS_HA_TOKEN`), how to copy files to it (`ZS_HA_COPY`), the PC’s
address (`ZS_PC_HOST`), the simulator’s allowed origins (`ZS_SIM_ORIGINS`), the documentation’s repository
(`ZS_DOCS`), the build tools’ mode (`ZS_TOOLCHAIN`). An environment variable takes precedence over `.env`.
