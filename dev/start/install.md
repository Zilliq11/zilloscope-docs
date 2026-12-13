# Installation

You need the repository, then the build tools: on your machine, or in the repository’s Docker image. With Claude
Code, `/setup` takes care of the rest with you; without an agent, everything can also be done by hand.

## Cloning the repository

```sh
git clone https://github.com/docteurzoidberg/zilloscope-sdk.git
cd zilloscope-sdk
```

## With Claude Code

You need [Claude Code](https://claude.com/claude-code) and git. Start Claude Code at the root of the repository:

```sh
claude
```

then, in Claude Code:

```text
/setup
```

`/setup` surveys what your machine has, asks you a few questions, then writes `.env`, your local instructions and the
skills that fit your machine. It installs nothing without your agreement and does not touch Home Assistant. What it
does in detail: [/setup](/dev/start/setup).

Once `/setup` is done, go on to [your first simulator](/dev/start/first-simulator).

## By hand

### The build tools

Two ways, your choice, set by the `ZS_TOOLCHAIN` key of `.env`:

| `ZS_TOOLCHAIN` | The tools | For whom |
|---|---|---|
| `local` (default on Linux and WSL) | your machine’s | Linux, WSL |
| `docker` (default, and the only choice, on Windows and macOS) | the repository’s Docker image, built once | Windows, macOS, or a machine you would rather not equip |

With `local`, you need:

| Tool | Version | For |
|---|---|---|
| Python | 3.10 or later for the tools, 3.12 or later for ESPHome’s venv | the tools, ESPHome |
| ESPHome | 2026.11.3, in a venv with `tools/requirements.txt` | the firmware, the simulator’s configuration |
| Emscripten (emsdk) | 6.0.6 | the simulator and the mirrors in WebAssembly |
| Node.js | 22.12 or later | the simulator’s server, the pages, the card |
| Rust | 1.100.1 (`addon/rust-toolchain.toml`) | the add-on, only if you rebuild it |
| Python | 3.14, in a venv of its own | the Home Assistant integrations’ tests (`integrations/`) |

The tools’ venv:

```sh
python3 -m venv ~/.venvs/zilloscope
~/.venvs/zilloscope/bin/pip install -r tools/requirements.txt
```

then `ZS_PYTHON=~/.venvs/zilloscope/bin/python` in `.env` (otherwise the tools look for `~/esphome/venv`). An emsdk
placed elsewhere than `~/sdk/emsdk` or `~/emsdk` is given by `EMSDK_DIR`.

The Home Assistant integrations’ tests run in a venv of their own, with the Home Assistant they pin:

```sh
python3.14 -m venv ~/.cache/zilloscope/venv-ha-test
~/.cache/zilloscope/venv-ha-test/bin/pip install -r integrations/zilloscope-flights/requirements_test.txt
```

The tools find it there; elsewhere, `ZS_HA_TEST_PYTHON` in `.env` names its Python. The Docker image has this venv
already, with its own Python 3.14.

With `docker`, you need Docker (Docker Desktop on Windows and macOS), then build the image once (several GB, long the
first time):

```sh
python3 tools/toolchain.py build-image
```

The image exists for **amd64** (a PC) and **arm64** (a Mac with an Apple processor, an ARM Linux machine): each
machine takes the one of its own processor, never an emulated one (`doctor.py` warns when Docker runs another).

When GitHub Actions has published the image of your tag, the tools download it instead, the first time they need it.
The image’s versions are those of the table; [The build tools](/dev/tools/toolchain) says the rest.

### `.env`

Copy `.env.example` to `.env` (out of git), readable by your account only, and put your values in it. Each key is
explained in `.env.example`; the main ones:

| Key | What it gives |
|---|---|
| `ZS_HA_HOST` | the address of your Home Assistant |
| `ZS_HA_URL`, `ZS_HA_CA` | its full address if it runs over https, and the authority of its certificate if it is a local one |
| `ZS_HA_TOKEN` | a long-lived access token, for the tools that act in Home Assistant; only if you accept a token in `.env` (over http, it passes in clear on the network) |
| `ZS_HA_COPY` | how the card and the add-on are copied to Home Assistant (`unc`, `mount`, `smb`, `ssh`, or `manual`) |
| `ZS_HA_ARCH` | the processor of Home Assistant, for the add-on's programs: `amd64` (default) or `aarch64` |
| `ZS_PC_HOST` | your PC’s address on the network, for the cards’ test bench; the one in `.env.example` is only an example, which the tools refuse |
| `ZS_TOOLCHAIN` | `local` or `docker` |
| `ZS_LANG` | `en` or `fr`: the language of the generated dashboards |

The secrets of `.env` never go into the image’s containers.

### Checking

```sh
python3 tools/doctor.py
```

says what the machine has and what is missing, with the command to run for each missing piece; it also warns when a
secret sits in a `.env` others may read. `--offline` skips trying to reach Home Assistant.

Next: [your first simulator](/dev/start/first-simulator).
