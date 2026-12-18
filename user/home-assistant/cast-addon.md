# The Cast add-on

The Zilloscope Cast add-on is optional. A display works without it; for each display, it adds:

- **a DLNA player** (`media_player.megazillo`), to cast a video, a picture, an animated GIF, a camera stream or the
  cover of a song, from Home Assistant or a phone app;
- **an E1.31 relay**, which receives pixel streams, chooses the source shown by priority, sends it on to the display
  and passes its frames to the [cards](./card).

A single add-on serves every display of the house. It runs on Home Assistant OS or Supervised, on an **amd64**
processor (PC, virtual machine) or an **aarch64** one (Raspberry Pi 4 or 5, Home Assistant Green or Yellow; not tried
yet on a real one), not on a 32-bit system. Its programs are built for your Home Assistant's processor only: say
which one in `ZS_HA_ARCH` (`/setup` reads it from Home Assistant).

In Home Assistant 2026, add-ons are called **apps**: **Settings → Apps**.

## Installing it

The add-on is not published in an add-on repository yet: it is installed as a local app.

1. Get the `zilloscope_cast/` folder, built from the repository: see
   [The Cast add-on, tools side](/dev/tools/cast-addon) in the developer guide.
2. Copy it into Home Assistant's `addons` folder, with the **Samba share** app (`addons` share) or **Terminal & SSH**
   (`/addons/zilloscope_cast/`).
3. Open **Settings → Apps → Install app**, then the menu **⋮ → Check for updates**. Zilloscope Cast appears in the
   **Local apps** section.

   ![The app store, its menu and Zilloscope Cast under Local apps](/media/home-assistant/cast-store-en.webp)

4. Open it, then **Install**.
5. In the **Configuration** tab, describe your displays (below), then save.

   ![The add-on's Configuration tab, with two displays](/media/home-assistant/cast-config-en.webp)

6. In the **Info** tab, **Start**. The **Log** tab tells what the add-on understood of its options.

   ![The add-on's Info tab, started](/media/home-assistant/cast-info-en.webp)

For a new version, copy the new folder in place of the old one, then **Check for updates**: the update appears in
**Settings**. The options are kept.

## Describing the displays

One entry per display in `displays`:

```yaml
displays:
  - name: Megazillo
    target: megazillo.local
    width: 192
    height: 64
    universe: 1
  - name: Zillominee
    target: zillominee.local
    width: 35
    height: 25
    universe: 101
    device_universe: 1
```

| Option | Default | Role |
|---|---|---|
| `name` | — | the name of the DLNA player; in lowercase, the end of the relay's address for the card (`/ws/megazillo`) |
| `target` | none | the display, `host` or `host:port` (port 5568 by default; an IPv6 address within `[ ]` before a port); empty, the relay sends it nothing; anything else (a URL, a port that is not a number) stops the add-on with a message naming the display |
| `width`, `height` | — | the size of the display, in pixels |
| `universe` | — | the display's first E1.31 universe **at the relay's input** |
| `device_universe` | `universe` | the first universe of the packets sent on to the display: the one set in its firmware (`e131_universe`) |
| `cast` | yes | a DLNA player for this display |
| `priority`, `fps`, `fit` | those of the common options | the casting settings of this display |
| `web` | `target`'s host, port 80 | the display's web page (`host[:port]`, not a URL: no `http://`; `zilloscope_web`): the relay takes from it the paint mode's drawing, and what the card replays of a live effect (see [The card](./card#live-effects)), while a card shows them |
| `gallery` | no | an image gallery for the display's web page: the **Images** drawer of its [Paint](../web/paint#keeping-images) tab saves images to it and shows them, from any browser; the display gets it through `zilloscope_web: gallery:` (`http://<ha>:8771/gallery/<name>`); kept in the add-on's data, so in Home Assistant's backups |

A display takes one universe per 170 pixels: Megazillo, 192 × 64 pixels, takes 73 universes, from 1 to 73; the
Zillominee, 35 × 25, takes 6. Each display has its own range, without overlap: this is why the Zillominee starts at
101 at the relay's input, then receives its packets from universe 1 (`device_universe`).

Two ranges that overlap, two displays with the same name, or an option the add-on does not know in an entry (a
misspelt `device_universe`): the add-on refuses to start, and the log tells why.

From a clone of the repository, `python3 tools/addon_options.py` writes these entries from the displays' own files
(size, `e131_universe`, the simulators' ports, the gallery the device's page names): two per project, the device and
its simulator. `python3 tools/addon_options.py check` compares the add-on's entries with those files (with the
`ZS_HA_TOKEN` of `.env`), and says what differs.

## Common options

| Option | Default | Role |
|---|---|---|
| `listen_port` | 5568 | the UDP port where the relay receives E1.31 streams (the standard port) |
| `multicast` | no | the relay also receives the universes' multicast |
| `ws_port` | 8771 | the port of the cards (`ws://…:8771/ws/<name>`) and of the relay's state (`/status`); another one goes in the `.env` of `zilloscope-sdk` too (`ZS_RELAY_PORT`), for the generated dashboards, and `addon_options.py check` compares them |
| `max_fps` | 30 | the frames per second sent to the cards, and to each display, at most (the relay spreads a frame's packets over its time) |
| `allowed_sources` | empty | the machines that may send streams and change things (see Security); empty, the whole network |
| `host_names` | empty | other names of Home Assistant's machine your cards or pages use to reach the add-on (`ha.lan`); its addresses, `localhost` and the `.local` names are always known |
| `cast` | yes | the DLNA players; off, the add-on is only the relay |
| `priority` | 150 | the E1.31 priority of what is cast, from 0 to 200 |
| `fps` | 30 | the frames per second of a cast |
| `fit` | `fit` | how a picture of another shape fills the display: `fit` (black bars), `fill` (cropped), `stretch` (distorted) |
| `http_port` | 8772 | the port of the first DLNA player; the next ones take 8773, 8774… in the order of the displays |

The add-on uses the host's network: these ports, and UDP port 1900 of DLNA discovery, must be free on Home
Assistant's machine.
A DLNA player's port cannot be `ws_port` nor `listen_port`, and a display's universes must end by 63999, the
last of E1.31: the add-on refuses to start otherwise, and its **Log** tab says why.

### Restarts and watchdog

A part of the add-on that stops by itself (the relay, the casting, one display's player) is started again alone:
the others go on. After 5 stops in 10 minutes, the add-on stops. Turn on **Watchdog** in its **Info** tab to have
Home Assistant start it again then, and whenever the relay stops answering. The watchdog checks port 8771: keep
`ws_port` at 8771 if you turn it on.

### Security

The add-on trusts your local network, as E1.31 and DLNA do: none of its ports asks for a password. Without
`allowed_sources`, any machine of the network can send a stream to a display (at a priority above 150, it takes the display), read the relay's state
(`/status`), follow a display's frames, cast a media to a DLNA player, and read or change a gallery.

`allowed_sources` narrows this to the machines it lists, by address or CIDR block, such as `192.168.1.0/24`. The
others' streams are dropped (counted as `refused` in `/status`), and they can no longer change a gallery or command a
DLNA player; they can still read. Home Assistant's own machine is always allowed.

Inside its container, the add-on uses root only at start, to read its options: the relay and the casting then run
under users of their own, ffmpeg (which reads the media cast) under the casting's, and none of them can write in
`/data` but the relay in its gallery. An AppArmor profile confines them further, ffmpeg most of all. Their ports
are therefore 1024 or above.

A web page of another site, opened in a browser of your network, cannot follow a display's frames (Home Assistant's
pages can, under any of its names or its address), read the relay's state, change a gallery (only the display's
own page can), have a player open a file of the add-on (only `http` and `https` addresses
are played), or send commands to the DLNA players: what a browser sends for a page is refused. Nor can a site make
its own name point at Home Assistant's machine to pass for it: the add-on answers only for its addresses, `localhost`,
the `.local` names and those of `host_names`. Keep the add-on on a network you trust, and turn `cast` off if you do not use the DLNA players.

A gallery keeps 500 images and 50 MB per display at most, each the size of the display.

## Streaming images

Once the add-on is installed, its DLNA players and its relay are used in the "Streaming images" part:

- [Sending pixels (E1.31)](/user/streaming/e131): xLights, pixel-cast and the other senders, to the relay;
- [Several sources](/user/streaming/priorities): priorities, when several senders aim at the same display;
- [Relay and DLNA](/user/streaming/relay-and-dlna): the DLNA players, from Home Assistant or a phone, and the relay
  for the card.
