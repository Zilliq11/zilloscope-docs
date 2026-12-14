# The Cast add-on

The Zilloscope Cast add-on is built on the PC, then copied to Home Assistant, which builds its image. What it does:
[The Cast add-on](/dev/architecture/addon); its use: [The Cast add-on](/user/home-assistant/cast-addon).

## With the agent

```text
Update the Cast add-on.
Add the Zillominee to the add-on's displays.
```

The `cast-addon` skill runs everything below: rebuilding the two programs while bumping the version, copying them to
Home Assistant, installing the update, setting the `displays` option and checking the relay. `/setup` writes it only
for a Home Assistant that has a Supervisor ([The repository’s skills](/dev/agent/skills)).

## Building

```sh
python3 tools/build_addon.py [--quick] [--bump] [--arch amd64|aarch64]
```

It builds the two programs, the E1.31 relay and the cast (the Cargo workspace of `addon/`, built in `build/rust/`), as
static binaries (musl) for the processor of your Home Assistant, then gathers the add-on as Home Assistant reads it in
`build/addon/zilloscope_cast/`: the files of `addon/zilloscope_cast/` and the binaries in `bin/<arch>/`. The add-on's
`Dockerfile` installs the ones of its machine (the Supervisor's `BUILD_ARCH`), and says how to build them when they are
missing.

**The architecture** is `--arch`, else `ZS_HA_ARCH` in `.env`, else `amd64`: `amd64` for a PC or a virtual machine,
`aarch64` for a Raspberry Pi 4 or 5 or a Home Assistant Green or Yellow (no 32-bit). Only that one is built, and
aarch64 is cross-compiled on your machine, without emulation: the first time, `build_addon.py` installs Rust's
`aarch64-unknown-linux-musl` target (`rustup target add`; the Docker image has both targets already). GitHub's ARM
runners build both and start the aarch64 programs (`.github/workflows/toolchain-parity.yml`).

| Option | Effect |
|---|---|
| (none) | the tests and `clippy` first |
| `--quick` | without the tests |
| `--bump` | first raises the version in `config.yaml`: Home Assistant only offers the update if it changes |

## Copying to Home Assistant

```sh
python3 tools/deploy_addon.py
```

It copies `build/addon/zilloscope_cast/` into Home Assistant’s `/addons/zilloscope_cast/`, never the Rust sources.
Only the files that changed go, in a fixed order: **the binaries first, `config.yaml` last**. It is `config.yaml`’s
version that makes the add-on be rebuilt: a copy cut halfway leaves the old version whole. Only the programs of
`ZS_HA_ARCH` go; with the token, Home Assistant's Supervisor is asked for its processor first, and programs built for
another one are refused. The copy goes through
`ZS_HA_COPY`, as for the card.

Then, in Home Assistant: install it the first time, or update it. `ha_api.py` does it too, with the token of
`ZS_HA_TOKEN`:

```sh
python3 tools/ha_api.py addon info              # version, state, displays
python3 tools/ha_api.py addon logs [lines]
python3 tools/ha_api.py addon update            # reloads the Supervisor, then installs the new version
python3 tools/ha_api.py addon restart | rebuild
```

## The `displays` option

Each display has, in the add-on’s `displays` option, an entry for the device and one for its simulator: their size,
their E1.31 universe, their ports, the gallery. `addon_options.py` writes them from the projects’ files, without
copying anything by hand:

```sh
python3 tools/addon_options.py [project…]          # the entries, as JSON: a new installation's option
python3 tools/addon_options.py check [project…]    # compares with the add-on's options in Home Assistant
```

| Value | Comes from |
|---|---|
| the size, the device’s universe | the shared YAML (`width`, `height`, `e131_universe`) |
| the simulator’s ports | `<project>.simulator.json` (`e131_port`, `web_port`), at the address `ZS_PC_HOST` |
| the gallery | `zilloscope_web: gallery:` of the device’s YAML |

The entries are named `<project>` and `<project>_sim`: the addresses the cards open (`ws://<ha>:8771/ws/<name>`).
`check` only reads; to replace the options: `ha_api.py addon options --write FILE`.
