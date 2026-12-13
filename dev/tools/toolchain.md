# The build tools

Building needs ESPHome (and its Python), Emscripten, Node, Rust and CMake. They run **on the machine** or in **the
repository’s Docker image**, as you choose: `ZS_TOOLCHAIN`, which `/setup` writes into `.env`.

| `ZS_TOOLCHAIN` | Where | Default on |
|---|---|---|
| `local` | on the machine, the tools’ venv first on the `PATH` | Linux, WSL |
| `docker` | in the image `docker/toolchain/Dockerfile` | Windows, macOS (only the image is supported there) |

## Two kinds of scripts

| Kind | Scripts | In `docker` mode |
|---|---|---|
| the tools | `build_wasm.py`, `run_tests.py`, `build_card.py`, `build_addon.py`, `gen_config.py` | the whole script runs again in the image, and returns its exit code |
| the machine’s | `doctor.py`, `deploy_card.py`, `deploy_addon.py`, `ha_api.py`, `simulator.py`, `new_display.py`, `parity.py`, `toolchain.py` | they stay on the machine (they copy to Home Assistant, keep instances, read the machine) and run a tool in the image when needed |

The launcher only uses Python’s standard library: it starts on a machine that has only Python, Git and Docker.

## `toolchain.py`

```sh
python3 tools/toolchain.py build-image          # builds the image of the expected tag (long the first time)
python3 tools/toolchain.py tag [--published|--named]  # the expected tag; its copy on ghcr.io; its readable names
python3 tools/toolchain.py run <command>        # runs a command with the build tools
python3 tools/toolchain.py shell                # a shell in the image
python3 tools/toolchain.py version              # the image's version (and the newest published), its tools
python3 tools/toolchain.py prune [--volumes]    # removes the older tags; --volumes, the caches too
```

`run` works in both modes: in the image in `docker` mode, on the machine in `local` mode. ESPHome builds there in
`build/esphome/`:

```sh
python3 tools/toolchain.py run esphome config projects/megazillo/esphome/devices/megazillo-waveshare.yaml
python3 tools/toolchain.py run esphome compile projects/megazillo/esphome/devices/megazillo-waveshare.yaml
```

**The image’s tag** is a digest of the files it is made from: `docker/toolchain/Dockerfile`,
`tools/toolchain.versions`, `tools/requirements.lock`, `integrations/zilloscope-flights/requirements_test.lock` and
`addon/rust-toolchain.toml`, then the architecture it is built for, the machine's: `zilloscope-toolchain:<digest>-amd64`
or `-arm64`. When one of them changes, the tools want the new image instead of building with an old one.

**The published image.** GitHub Actions builds the image and publishes it on ghcr.io, under the same tag
(`ghcr.io/docteurzoidberg/zilloscope-toolchain:<digest>-<arch>`, workflow `.github/workflows/toolchain-image.yml`),
when a push to `main` changes one of its files. In `docker` mode, a machine without the image downloads it from there
(several GB, once), then builds nothing; a tag not published yet (your own change of the `Dockerfile`, a fork) is
built here with `build-image`. A push to a `ci/` branch builds and checks the image without publishing it.

**Its version.** Each publication also carries a name people read: its version, `IMAGE_VERSION` of
`tools/toolchain.versions` (`ghcr.io/docteurzoidberg/zilloscope-toolchain:1.0-amd64`), and `latest-amd64` (or
`latest-arm64`) for the newest. The image says it in its label `org.opencontainers.image.version`. `toolchain.py
version` and `doctor.py` show the version this copy of the repository wants; `version` also reads the newest published
one, and says when yours is older (then `git pull`). Raise `IMAGE_VERSION` with any change of the image's files: the
publication refuses a version already published for other contents. After each publication, the older images are
deleted from ghcr.io; the last two of each architecture stay.

## The versions

| Tool | Its version is in |
|---|---|
| ESPHome and the Python packages | `tools/requirements.txt`, pinned in `tools/requirements.lock` |
| Rust | `addon/rust-toolchain.toml` |
| Emscripten, Node, Debian, rustup | `tools/toolchain.versions` |
| the Home Assistant integrations’ tests: their Python 3.14 (the image’s comes from python-build-standalone, Debian having 3.13) | `HA_PYTHON` in `tools/toolchain.versions` |
| the integrations’ tests’ packages | `integrations/zilloscope-flights/requirements_test.txt`, pinned in `requirements_test.lock` next to it |

The same versions hold for the machine and the image: `doctor.py` compares the machine’s.

## The same files in both modes

The machine’s tools and the image build the same files, byte for byte: each display’s configuration and
WebAssembly, the card’s folder, the add-on’s programs (a guarantee of `SPECS.md`). The build date is the last
commit’s (`SOURCE_DATE_EPOCH`), and the add-on’s paths are rewritten, so that neither the moment nor the folder
shows in a file.

```sh
python3 tools/parity.py              # builds in the image, then on the machine, and compares
python3 tools/parity.py --mirror     # and test mirror in both modes
python3 tools/parity.py --no-addon   # without the add-on's programs, the longest part
```

It needs the image and the machine’s tools, and builds everything twice: a few minutes. Run it after a change of
the image (its `Dockerfile`, the files of its tag) or of a build flag. A difference names the file; `--keep` leaves
both copies in `build/parity/`.

## `doctor.py`

```sh
python3 tools/doctor.py
```

What the machine has for the repository’s tools, what is missing, and the command to run to get it. It changes
nothing. `--json` gives the form `/setup` reads, `--offline` does not try to reach Home Assistant. In `docker` mode,
it runs in the image.

The installation step by step: [Installing the tools](/dev/start/install), [The /setup skill](/dev/start/setup).
