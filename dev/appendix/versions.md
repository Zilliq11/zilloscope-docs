# Versions

## The validated tools

The versions the repository is built and tested with. They hold for the machine as for the tools’ Docker image;
`tools/doctor.py` compares the machine’s.

| Tool | Version | Where it is set |
|---|---|---|
| ESPHome | 2026.11.3 (the displays’ YAML asks for 2026.11.0 at least) | `tools/requirements.txt`, pinned in `tools/requirements.lock` |
| Emscripten (emsdk) | 6.0.6 | `tools/toolchain.versions` |
| Node | 22.18.0 in the image; 22.12 at least on the machine | `tools/toolchain.versions`, `web/package.json` |
| Rust | 1.100.1 | `addon/rust-toolchain.toml` |
| Debian (image) | trixie, by its digest | `tools/toolchain.versions` |
| Python of the integrations’ tests | 3.14.11 in the image (python-build-standalone 20261211); 3.14.2 at least on the machine | `tools/toolchain.versions` |
| Home Assistant (integrations’ tests) | 2026.12.2 (`pytest-homeassistant`) | `integrations/zilloscope-flights/requirements_test.txt`, pinned in `requirements_test.lock` |
| esp-hub75 (Megazillo) | 0.4.2 and later changes, from Megazillo’s fork for now ([why](/dev/build/hub75#the-number-of-colours)) | `megazillo-waveshare.yaml` |

A version that changes goes through these files, and the Docker image’s tag changes with them
([The build tools](/dev/tools/toolchain)).

## The contracts’ versions

The core has no version number yet: its changes are in the git history of `zilloscope-sdk`. What carries a version
is **the contracts between the parts**, raised when a change makes them incompatible:

| Contract | Version | Where |
|---|---|---|
| the display state | 2 (its first field) | `display_state.h`; an added field goes at the end, without changing the version |
| the web channel | 2 (the first byte of each message) | `protocol.json` |
| the mirror module’s calls | 3 (`zsm_abi`) | `sim/mirror/mirror.cpp`, `web/common/mirror.ts` |
| the add-on | the version of `config.yaml`, raised at each update (`build_addon.py --bump`) | `addon/zilloscope_cast/config.yaml` |

A device, a card or a relay of another version says so instead of going wrong: the card refuses a module of another
version, the relay a device of another version of the channel.

## The displays

Each project gives its own version in its hardware YAML (`esphome: project: version:`), read by Home Assistant as the
firmware’s.
