# What you need

Before starting, what it takes to build a display, install it and use it.

| For | You need | See |
|---|---|---|
| the display | the hardware of a project (Megazillo, the Zillominee…), assembled | [Projects using Zilloscope](../projects/) |
| Home Assistant | an installation, whichever it is: the display's time, the weather and the card come from it | [Adding the device](../home-assistant/device) |
| the firmware | a PC with ESPHome and the [Zilloscope repository](https://github.com/docteurzoidberg/zilloscope-sdk), or later Home Assistant's ESPHome Device Builder app | [Flashing the display](../firmware/flash) |
| the first flash | a USB data cable (not a charge-only one); to flash from a web page, Chrome or Edge | [Flashing the display](../firmware/flash#the-first-flash) |
| the network | the display and Home Assistant on the same local network, in 2.4 GHz Wi-Fi for the display | [Troubleshooting](../appendix/troubleshooting#the-display) |
| the display's page | a browser on the same network; nothing to install | [The web page](../web/overview) |
| optional, extra hardware | depending on the project: a microSD card in FAT32, a speaker, sensors, a battery for the clock | [Optional hardware](../capabilities/overview) |
| optional, casting | the Zilloscope Cast add-on: Home Assistant OS or Supervised, on an amd64 or aarch64 processor (64 bits) | [The Cast add-on](../home-assistant/cast-addon) |
| optional, pixel streams | an E1.31 sender: xLights, pixel-cast… | [Sending pixels](../streaming/e131) |

## The order of the steps

1. [Flash the display](../firmware/flash) with its project's firmware.
2. [Add it to Home Assistant](../home-assistant/device): it gets the time and shows its mode.
3. [Install the card](../home-assistant/card) and the [dashboard](../home-assistant/dashboard).
4. If needed, [customize its modes and effects](../customize/modes), then [update it](../firmware/update).
