# Overview

Each display serves its own web page. It is **built into its firmware** and served by the display itself, by
ESPHome's built-in web server: neither Home Assistant, nor the add-on, nor any other server is needed. It drives the
display without going through Home Assistant, and it does what Home Assistant does not: drawing on the display,
setting up its optional hardware, reading its logs.

## Opening the page

Open the display's address in a browser of the same network: `http://megazillo.local/` for Megazillo,
`http://zillominee.local/` for the Zillominee, or its IP address. Nothing to install: the page comes with the
firmware, and a firmware update updates it too.

At the top of the page: the display's name and size, a button per tab, a heart that beats at each answer of the
display, and the choice of theme, light or dark.

## Where the page lives

| Part | What serves it |
|---|---|
| the page itself, at `/` | ESPHome's built-in web server (`web_server_base`); Zilloscope's page takes the place of ESPHome's, which moves to the **ESPHome** tab |
| the page's channel (the display live, drawing, the assistants) | a WebSocket, on a second HTTP server of the ESP32, on port 81; as a fallback, HTTP requests on ESPHome's server |
| the **Logs** and **ESPHome** tabs | ESPHome's `web_server` (the entities' states, the logs), with `esphome_ui`; ESPHome's interface is taken from the installed ESPHome at compile time, and served by the display |

The page and the live display are compiled into the firmware: the picture the page shows comes from the same code as
that of the LEDs.

## The tabs

The display says itself which tabs it has, depending on what its firmware holds.

| Tab | What it does | When it is there |
|---|---|---|
| **Home** | the display live, and what drives it day to day | always |
| **Paint** | drawing on the display, keeping images and showing them again: see [Drawing](./paint) | with the paint extension |
| **Setup** | setting up the optional hardware: see [The Setup tab](./setup) | when a capability has a setup assistant |
| **Logs** | the display's logs | with `esphome_ui` (the default) |
| **ESPHome** | the display's entities and their states | with `esphome_ui` (the default) |

An address ending in `#setup` (`http://megazillo.local/#setup`) opens the **Setup** tab straight away; `#paint` does
the same for the **Paint** tab.

## The Home tab

![The Home tab of Megazillo's page: the display live, the quick buttons, the modes](/media/web/home-dark.webp){.zs-dark}
![The Home tab of Megazillo's page: the display live, the quick buttons, the modes](/media/web/home-light.webp){.zs-light}

At the top, **the display live**: the page draws the same pixels as the display, with its own code, as the Home
Assistant card does. This needs `mirror: true` in the display's YAML; without it, the page shows the mode and the
effect in large type. In the `paint` mode, a link leads to the **Paint** tab, which shows the drawing.

Below, four **quick buttons**:

| Button | One click |
|---|---|
| power | turns the screen on or off |
| brightness | raises the brightness by 10 %, and starts again from 0 after 100 % |
| mode | moves to the next mode |
| effect | moves to the next effect, in the `effects` mode |

Then **sections that fold**; the page remembers which ones are open:

| Section | What it holds |
|---|---|
| **Modes** | a button per mode |
| **Effects** | a button per effect, and **stop** to stop the current effect |
| **Brightness and power** | the screen's switch and the brightness slider |
| **Notification** | a type, a text, **Send**: the notification shows at once |
| **Icons** | with the page's `storage:`: the tiles mode's icons the display keeps (`source: storage` or `sd`), each with its size and a delete button; a GIF or a PNG sent under the icon's name (suggested from the file's), on a volume when the memory card is there. One sent again under its name is shown at once |
| **Device** | the display's name, its project, its size, its fingerprint, the state of the page's link and its delay |

## The Logs tab

![The Logs tab of the Zillominee's page: log lines, coloured by level](/media/web/logs-dark.webp){.zs-dark}
![The Logs tab of the Zillominee's page: log lines, coloured by level](/media/web/logs-light.webp){.zs-light}

ESPHome's logs, line by line, coloured by their level. A level can be hidden (error, warning, info, config, debug…),
the lines filtered by a text, paused, and downloaded into a file. The logs are read only while the tab is open.

## The ESPHome tab

![The ESPHome tab of the Zillominee's page: its entities, and its state](/media/web/esphome-dark.webp){.zs-dark}
![The ESPHome tab of the Zillominee's page: its entities, and its state](/media/web/esphome-light.webp){.zs-light}

The display's entities, as ESPHome publishes them, with their state and the means to change them. Those the **Home**
tab already drives are hidden, unless you choose to show everything. ESPHome's own interface also opens from this
tab, for what the page does not draw. Useful for a display used without Home Assistant.

## Several browsers

Every browser open on the page shows the same display, and the same drawing in the `paint` mode. When the page cannot
open its WebSocket (port 81), it carries on over HTTP, a little slower.

## Who can connect

The page and its HTTP requests are those of ESPHome's `web_server`: its `auth:` (a password) and its rule on other
sites apply. The WebSocket follows the same rule: a browser may open it only from the display's own page (a page of
another site is refused); a program that is not a browser, such as the Cast add-on, may. With a password on
`web_server`, the page gets a token from the display, behind that password, and the WebSocket asks for it.

Anyone on your network can still reach the display: keep it on a network you trust.

## Configuring it

The page's options (its port, the live display, the gallery, the images kept on the display) are described in
[The web page's options](../customize/web-page).
