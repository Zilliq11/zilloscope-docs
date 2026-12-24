# A new display

`tools/new_display.py` creates the skeleton of a new display project in `projects/<name>/`: everything the core needs
to validate it, build its simulator and its mirror, and show it in Home Assistant, before a single screen is drawn.
The whole path, with the agent: [A new display](/dev/agent/new-display).

```sh
python3 tools/new_display.py <name> --size 64x32 [--title "My display"] [--dry-run]
```

`--dry-run` shows what would be written. Nothing is overwritten: the command stops if `projects/<name>/` exists.

## What it writes

| File | Content |
|---|---|
| `esphome/components/<name>_screens/` | a temporary screen for every slot (its name, a colour, the status line, a dot drawn by the step’s generator), a notification screen and a clock view, for this size only |
| `esphome/components/<name>_effects/` | an example effect (`gradient`), with its sources and its registration function: the device only compiles the effects its YAML names; and `pen.h`, the core’s pen of pixel art at this size, which the effect draws with |
| `esphome/devices/<name>.yaml` | the shared YAML: the screens, the `clock` and `effects` modes, the dashboard’s entities |
| `esphome/devices/<name>.simulator.json` | free ports for the simulator (page, API, E1.31) and its own MAC, mDNS off |
| `CLAUDE.md`, `README.md` | the project’s instructions for the agent, and its presentation |

The project builds and runs in the simulator at once:

```sh
python3 tools/simulator.py <name> build
python3 tools/simulator.py <name> run
```

## What follows

What the script does not write, to do next (the `new-display` skill runs it):

1. **draw** the project’s screens, clock view and effects in place of the temporary ones
   ([A screen](/dev/custom/component-screen), [An effect, step by step](/dev/custom/component-effect));
2. **the hardware YAML**, `<name>-<chip>.yaml`, which includes the shared YAML
   ([The hardware](/dev/build/hardware), [The YAML files](/dev/build/yaml-layout));
3. **the simulator in Home Assistant**, the card and the dashboard ([The simulator in Home Assistant](/dev/start/simulator-in-ha));
4. **the add-on’s entry** (`addon_options.py`) and the E1.31 sending targets.
