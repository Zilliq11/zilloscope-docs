# The simulator

`tools/simulator.py` builds, runs, stops and tests the displays’ simulators. Each display has its instance: a Node
process that runs the simulated device, serves its page and answers ESPHome’s native API. What it is:
[Simulator and mirror](/dev/architecture/simulator-and-mirror); its page: [The simulator page](/dev/tools/simulator-page).

## With the agent

```text
Start the Megazillo simulator.
How are the simulators doing?
Rebuild the Zillominee simulator and run the mirror tests.
Stop all the simulators.
```

The `simulator` skill goes through the commands of this page. Step by step: [Your first
simulator](/dev/start/first-simulator).

## The commands

```sh
python3 tools/simulator.py list                          # the displays: ports, mDNS, build date
python3 tools/simulator.py status                        # the running instances: state, mode, fps, HA
python3 tools/simulator.py <project> [sim|web] build     # gen_config --check, then the WebAssembly
python3 tools/simulator.py <project> run [--watch] [--mdns|--no-mdns]
python3 tools/simulator.py <project> stop | restart | status | logs [n]
python3 tools/simulator.py <project> test [config|native|mirror|all] [seconds]
python3 tools/simulator.py all stop
```

| Command | Role |
|---|---|
| `build` | the configuration checked against the device’s, then the simulated device (`sim`) and the mirror (`web`) |
| `run` | starts the instance **detached**: it outlives the terminal and the agent’s session; pid and log in `web/simulator/.state/<project>/` |
| `--watch` | the instance restarts by itself when `build` remakes its WebAssembly |
| `test config` | the simulator’s configuration against the device’s |
| `test mirror` | the mirror against the simulated device, step by step, in virtual time |
| `test native` | the native tests |

The outputs are short: `OK`, or `FAILED` and the useful lines; the full log stays in the tools’ cache. In `docker`
mode, the instance is a container `zs-sim-<project>` of the tools’ image.

**`npm run dev -- <project>`**, in `web/`, runs the same server in the foreground, without the script.

## Ports and mDNS

Each display has its ports in `projects/<project>/esphome/devices/<project>.simulator.json`:

| Key | Role | Megazillo |
|---|---|---|
| `port` | the simulator’s page | 8773 |
| `api_port` | ESPHome’s native API, for Home Assistant | 6054 |
| `web_port` | the display’s page (with `zilloscope_web`) | 8783 |
| `e131_port` | E1.31 | 5588 |
| `mac` | the device’s identity in Home Assistant | |
| `mdns` | the announcement on the network | `false` |

**The MAC identifies the device** for Home Assistant: two simulators with the same MAC are taken for each other.
`new_display.py` gives each project its own. **mDNS** makes Home Assistant discover the device; it is off by default,
`--mdns` turns it on. Without it, you add the device to Home Assistant by the PC’s address and its API port
([The simulator in Home Assistant](/dev/start/simulator-in-ha)).

## What the network reaches

| What | Who |
|---|---|
| the pages (simulator, display) and the files under `web/` | the whole network, except the simulators’ state (`.state/`, Home Assistant’s keys) and what is outside `web/` |
| the page’s WebSocket `/ws` | a client that is not a browser (the tools); the simulator’s page itself; the origins listed in `ZS_SIM_ORIGINS` (Home Assistant’s, whose card has the test bench) |
| the native API | like an ESPHome device: encrypted with the key Home Assistant sets |

A WebSocket is not bound by CORS: without this origin check, any page open in a browser of the network could drive
the simulator. A card whose bench stays silent (`/ws: origin … refused` in the log) opens Home Assistant by an address
missing from `ZS_SIM_ORIGINS`.

## What it keeps

In `web/simulator/.state/<project>/`, from one restart to the next:

| What | Where |
|---|---|
| the encryption key Home Assistant set | `api_key` |
| the extensions’ declared settings, the assistants’ results | `settings/<extension>.txt` |
| the images kept by the display (`.zsi`) | `storage/flash`, `storage/sd` |
| the pid and the log | at the folder’s root |

`ZS_WEB_STORAGE` gives the image storage another size, `ZS_STORAGE_DIR` another folder, `ZS_SD_STORAGE` the size of
the simulated SD card. `ZS_HA_URL` (or `homeassistant_url` in the `simulator.json`) is Home Assistant's address for the
pictures it serves (a media player's cover, `cover: true`); without it, the simulator takes the address its API
client "Home Assistant" connects from, as the device does: give it in a container, where that address is the
container network's.
