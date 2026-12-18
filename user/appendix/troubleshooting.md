# Troubleshooting

Common problems, sorted by what you see. The names are Megazillo's.

Two logs help almost every time:

- **the display's**, in the **Logs** tab of its [page](../web/overview), or in the **ESPHome Device Builder** app
  (the device's **LOGS** button): a refused service shows there as `Service start_effect refused`;
- **the add-on's**, in **Settings → Apps → Zilloscope Cast → Log**.

## The display

### It does not appear in Devices & services

Home Assistant discovers ESPHome devices by mDNS, on the local network.

- The display and Home Assistant must be on the same network; a guest network or a separate VLAN blocks discovery.
- Add it by hand: **Add integration → ESPHome**, with its IP address and port `6053`. The IP address can be read in
  your router, or in the display's log at start.

See [Adding the device](../home-assistant/device).

### The encryption key is refused

The key is the firmware's (`api: encryption: key:`), to be copied whole, without spaces. If the firmware was
flashed again with another key, delete the device from Home Assistant, then add it again.

### It stays on the waiting screen

The waiting screen lasts as long as the display does not have the time. It gets it from Home Assistant, once added:

| The screen shows | What is missing |
|---|---|
| `SYNCING TIME` | the time: the display is not added to Home Assistant yet, or does not connect to it (key, network) |
| `STARTING` | nothing: the time is there, the default mode is coming |

![Megazillo's waiting screen](/media/megazillo/screens/waiting.webp)

### The screen is black

| Cause | What to do |
|---|---|
| the screen is off | turn on **Display** (`switch.megazillo_display`) |
| the brightness is at 0 % | raise **Brightness** |
| the `effects` mode without an effect, after `stop_effect` | start an effect: `start_effect`, or `next_effect` |
| the `stream` mode held by `start_stream`, without a stream | `stop_stream`, or choose another mode |

The **Current Display Mode** and **Current Display Effect** entities tell which case it is: see
[Entities](../home-assistant/entities).

### A service does nothing

Home Assistant shows no error when the display refuses a service: the display's log tells it. The causes: an
unknown mode or effect name, or one written in uppercase (`Fire` instead of `fire`), `next_effect` outside the
`effects` mode, a notification without text. See [Services](../home-assistant/services#a-refused-service).

### The weather mode shows "--"

The weather entity set in the firmware does not exist in your Home Assistant (`weather.home` on Megazillo). The
entity's name is changed in the firmware: the display must be flashed again.

### Every mode lost its data at once

Home Assistant has been gone for longer than `ha_grace` (5 minutes by default): stopped, restarting, or out of the
network. The display shows its modes without their data until Home Assistant connects again, then shows its values at
once. See [When Home Assistant is gone](../customize/settings#when-home-assistant-is-gone).

### A notification does not show

- The screen is off, or the brightness at 0 %: the notification goes by unseen.
- The text is empty: the service is refused.
- Other notifications wait before it: they go one by one, and beyond 16 waiting, the oldest is dropped.

See [Notifications](../home-assistant/notifications).

### An update was interrupted

During an update (OTA), the screen shows `UPDATING` and its progress, then `UPDATED` before restarting. An update
cut on the way (network, compilation stopped) shows `FAILED`: the display keeps its firmware from before and comes
back to its mode after a few seconds. Simply start the update again.

![Megazillo's update screen](/media/megazillo/screens/ota.webp)

## The card

### Home Assistant does not know the card

The dashboard says that the `zilloscope-card` element does not exist: the resource is not declared, or the browser
has not loaded it yet. Check the resource `/local/zilloscope/zilloscope-card.js?v=…` (**Settings → Dashboards → ⋮ →
Resources**), then reload the browser's page. See [Installing the card](../home-assistant/card#installing-the-card).

### The card shows a message

| Message | What to do |
|---|---|
| `Megazillo: no such device with a display_state sensor` | the `device` option matches no device that publishes the display's state: check the device's name, or give the entity with `entity` |
| `sensor.megazillo_display_state: not found` | the entity of the `entity` option does not exist, or it is disabled in Home Assistant |
| `…: waiting for the device's display state` | the display has not published its state yet: wait for the end of its start |
| `megazillo: mirror module not loaded (…); tried again in 30 s` | the `megazillo.js` module is missing from `/config/www/zilloscope/`: copy it with the card. The card tries again after 30 s, then 1, 2, 4 minutes; **retry** tries at once |
| `megazillo: mirror module not loaded (…): a mirror module of version 1, this code calls version 2 …` | the card was updated without the modules built with it: copy the modules too (`deploy_card.py` copies the card and the modules together) |
| `megazillo: the card's module (…) was built from another configuration or code than the device (…)` | the module copied to Home Assistant does not come from the same code as the firmware: copy the module built with the display's firmware. The card reads it again by itself (after a minute, then less and less often while the file stays the same, up to an hour): no need to reload the page |
| `relay: … does not answer: no such display at the relay …` | the `relay` address names no display of the add-on (its name in lower case after `/ws/`), or the add-on is not running |
| `relay: … serves a display of 192 × 64 …, not this 35 × 25 one` | the `relay` address is another display's: its frames are not shown. Give the display's own address |
| `paint mode: the relay cannot show the drawing: protocol version 1 on the device, 2 in the relay …` | the display and the Cast add-on do not have the same version: update the one that is older. The add-on tries again on its own, up to once a minute |
| `paint mode: the relay cannot show the drawing: …` (another reason) | the add-on cannot reach the display's web page: check the display is on the network, and the add-on's `web` option |
| `this browser's clock is 5 s ahead of the display's: the mirror follows it that late (set the clocks by NTP)` | the clock of the tablet or computer showing the card is ahead of the display's: the card shows the display that late, so that the animation stays smooth. Set both clocks by NTP (the display takes Home Assistant's). Beyond 10 s the card no longer follows, and the animation jumps |

### The card shows the offline screen

The display is unavailable in Home Assistant: it is off, out of Wi-Fi, or restarting. The screen tells since when.
The card picks up as soon as the display is back.

![Megazillo's offline screen, in the card](/media/megazillo/screens/offline.webp)

### The card still shows the old version

After a new `zilloscope-card.js`, browsers keep the old one as long as the resource's address does not change: raise
its version number (`?v=2`, then `?v=3`…), then reload the page.

### During a stream, the card does not show its frames

The card computes by itself everything the display shows, except pixel streams, which come from outside.

- Without the `relay` option, the card shows a screen that announces the stream: this is normal. See
  [Pixel streams](../home-assistant/card#pixel-streams).
- With `relay`, the sender must aim at the relay (Home Assistant's address, port 5568), not at the display.
- A Home Assistant page in HTTPS refuses a `ws://` address: open the dashboard by Home Assistant's local HTTP
  address.

## Pixel streams

### The display ignores an E1.31 stream

| Cause | What to do |
|---|---|
| the sender sends in multicast | aim at the display's address (unicast); or go through the relay, with its `multicast` option |
| the port is not the right one | UDP port 5568 |
| the universes are not the right ones | the display's first universe (`e131_universe`, 1 by default); through the relay, the display's universe at the relay's input |
| another source has a higher priority | lower it, or raise your sender's; the relay's state lists the sources |
| the priority is above 200 | a priority from 0 to 200 |
| `stop_stream`, or another mode chosen during the stream | the current stream is ignored until it ends: stop the sender, then start it again |

### A stream shows stripes, or parts of the screen lag behind

A large display (Megazillo: 73 universes) on Wi-Fi loses part of the packets that a sender sends in one burst for
each frame; the parts of the screen whose packets are lost keep the previous image. Send through the relay, which
spreads each frame's packets over the frame's time, or have the sender spread them (pixel-cast: `--spread 0.8`). The display's log tells, every 10 s during a stream, the
datagrams received and the universes lost (`E1.31: … lost …`).

See [Sending pixels](../streaming/e131) and [Several sources](../streaming/priorities).

## The Cast add-on

### It does not appear among the apps

- The folder must be `addons/zilloscope_cast/`, with its `config.yaml` at the root.
- After the copy, **Settings → Apps → Install app → ⋮ → Check for updates**.
- The add-on exists for amd64 and aarch64 processors only: on a 32-bit system, it is not offered.

### It does not start

The add-on's log tells why:

| Log | What to do |
|---|---|
| `Megazillo (universes 1-73) and Zillominee (universes 50-55) overlap: give each its own range` | give each display its own range of universes (`universe`) |
| `two displays named Megazillo` | give each display a different name |
| `a program ended by itself: the add-on stops` | one of the two programs stopped; the lines before tell which, and why (a port already taken, for instance) |

### No DLNA player in Home Assistant

- The player must be added once: **Settings → Devices & services**, discovered device **DLNA Digital Media
  Renderer**.
- Discovery goes through multicast (UDP 1900): it does not cross separate networks.
- The `cast` option off, for the add-on or for the display, starts no player.

### A cast does not show on the display

- `target` is empty, or does not reach the display: the relay sends it nothing.
- `device_universe` is not the first universe set in the display's firmware (`python3 tools/addon_options.py check`
  says it).
- Another source sends to the same display with a higher priority than the cast's (150): the highest wins. The
  relay's state, `http://homeassistant.local:8771/status`, lists the sources.
- A song without a cover shows nothing: the player answers "nothing to show".

See [The Cast add-on](../home-assistant/cast-addon).

## The web page and the optional hardware

### The display's page does not open

- Try its IP address instead of `megazillo.local`: some devices (Android, for one) do not find `.local` names.
- The page is in the firmware: a display whose YAML has no `zilloscope_web` has none.
- With a password on `web_server`, the browser asks for it first.

### The Paint tab has no Display tab

The display has no room for images: its YAML has no `storage` option, or its firmware with `storage` was sent over
the network, without the new partition table. Its log then says `No image storage: partition …`. Flash it once
**over USB**: see [Images kept on the display](../customize/web-page#images-kept-on-the-display).

### An effect shows "NO …"

The effect needs an absent [capability](../capabilities/overview): `NO MOTION` for the IMU, `NO SD CARD` for the
memory card… The capability's `present` entity confirms it in Home Assistant. Check its binding in the hardware YAML,
and the hardware itself; the effect comes back as soon as the capability does.

### The microSD card is not read

- It must be **FAT32**: exFAT, common on cards of 64 GB and more, is not read, and the display never formats a card.
  The log says `A card that cannot be mounted (…): FAT32 only, never formatted here`, and the **SD** assistant of the
  Setup tab, unreadable.
- After an **Eject**, the display mounts it again only once it has been taken out and put back.

See [Memory card](../capabilities/sd).

### An assistant does not start, or Next stays greyed out

- **Start** is greyed out while another assistant runs, perhaps from another browser: it shows at the top of the
  **Setup** tab, where **Cancel** stops it. An assistant does not start during a notification or an update either.
- **Next** stays greyed out until the step's condition is met (`waiting for the step's condition`): staying still
  long enough, tapping harder… See [The Setup tab](../web/setup).

## The simulator

The simulator is a development tool: to add it to Home Assistant and troubleshoot it, see
[The simulator in Home Assistant](/dev/start/simulator-in-ha) in the developer guide.
