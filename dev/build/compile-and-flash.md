# Compile and flash

A firmware is compiled with ESPHome, through the repository’s build tools ([The build tools](/dev/tools/toolchain)).
The first flash goes over USB; the following ones, over the network. The user guide:
[Flashing the display](/user/firmware/flash).

::: warning Decide before flashing
With the agent, a firmware is neither compiled nor flashed without asking for it. Check the configuration first,
without compiling.
:::

## Check, then compile

```sh
python3 tools/toolchain.py run esphome config projects/megazillo/esphome/devices/megazillo-waveshare.yaml
python3 tools/toolchain.py run esphome compile projects/megazillo/esphome/devices/megazillo-waveshare.yaml
```

`config` validates the hardware YAML with the schemas of the core and the project: the sizes, the extensions
required, the screen slots. `compile` builds the firmware in `build/esphome/`. With `mirror: true`, the build also
builds the mirror module with Emscripten, to embed it.

**From committed code.** The fingerprint the device publishes covers the YAML and the drawing code. A firmware built
from a modified tree publishes a fingerprint no committed mirror module has: the card reports it. After a trial,
rebuild the usual firmware from the last commit (a `git worktree` of `HEAD` if the tree has changes).

## The first flash, over USB

```sh
python3 tools/toolchain.py run esphome upload projects/megazillo/esphome/devices/megazillo-waveshare.yaml --device /dev/ttyACM0
```

| Board | Port |
|---|---|
| ESP32 with a USB bridge (DevKit) | `/dev/ttyUSB0` |
| ESP32-S3 through its own USB | `/dev/ttyACM0` |

Under WSL, the board goes through `usbipd` (`usbipd bind`, once, in an administrator PowerShell, then `usbipd attach
--wsl --busid <id>`). The ESP32-S3’s USB disappears at each reset: `--auto-attach` reattaches it by itself.

**In Docker mode** (`ZS_TOOLCHAIN=docker`), the container has no USB port (`tools/toolchain.py` passes none, and
Docker Desktop has no USB on Windows and macOS): compile in the image, then do the first flash from a browser, at
[web.esphome.io](https://web.esphome.io), with the firmware it wrote,
`build/esphome/build/<name>/build/firmware.factory.bin` (or from the host with `esptool`). The updates then go over
the network, as below.

**A new USB flash** is needed when the **partition table** changes: the first time `zilloscope_web: storage:` is
added (the images’ partition is taken from the two app partitions). An OTA only writes the firmware: it would then run
without its partition.

## Updates, over the network

```sh
python3 tools/toolchain.py run esphome upload projects/megazillo/esphome/devices/megazillo-waveshare.yaml --device megazillo.local
```

During the OTA, the display shows its **update screen** and its progress; ESPHome’s loop is blocked, the screen is
pushed at each progress step (or from a task, with `ota_light_id`). After a failure, the mode before comes back. The
mirrors see nothing during the OTA: the card shows a placeholder.

## After the flash

The drawing code or the shared YAML changed? So did the device’s fingerprint: copy the mirror module to Home Assistant
again ([The card](/dev/tools/card)).

```sh
python3 tools/deploy_card.py megazillo
```
