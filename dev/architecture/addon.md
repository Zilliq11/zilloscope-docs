# The Cast add-on

The **Zilloscope Cast** Home Assistant add-on runs, for every display at once, what can live neither in a display nor
in a card: an E1.31 relay, DLNA players, an image gallery. What the user sees of it:
[The Cast add-on](/user/home-assistant/cast-addon).

## What it contains

| Folder of `addon/` | Content |
|---|---|
| `relay/` | the E1.31 relay (Rust) |
| `cast/` | the DLNA player (Rust) |
| `common/` | what both share: the log, the options, E1.31 packets, the HTTP server and its limits |
| `zilloscope_cast/` | the add-on as Home Assistant reads it: `config.yaml`, `Dockerfile`, `run.sh`, `DOCS.md`, `apparmor.txt`, translations |

Both programs are built on your machine (static musl binaries), never in Home Assistant; only the gathered folder
`build/addon/zilloscope_cast/` is copied there. Both also run outside Home Assistant, in front of a simulator or a
display.

## The relay

```text
E1.31 senders  ──► relay ──► device (and its simulator)
(cast, pixel-cast,   │
 xLights)            └──► Home Assistant cards (WebSocket /ws/<display>)
```

- It receives E1.31 on UDP 5568. Each display has its **range of universes**; a packet outside every range is
  ignored.
- It **arbitrates** per display, as the display would (same rules, same test vectors), so that only one stream goes
  to each.
- It **forwards** the winning source’s packets to the device, renumbered from its own universe, **spread over each
  frame’s time**: a sender sends a frame in one burst (73 packets for 192 × 64), and a display on Wi-Fi drops part
  of a burst. At most `max_fps` frames of all the display’s universes a second; the excess is dropped, counted as
  `overflow` in `/status`.
- It **assembles the frames** of each display and serves them to the Home Assistant cards, which cannot receive UDP:
  a hello message, then each frame as raw RGB, at most `max_fps` a second.
- `GET /status`: what it receives and serves, per display.

## Drawing and live effects

A card that shows the **paint mode** or a **live effect** tells the relay. The relay then becomes a client of the
device’s web channel, over a single connection:

| For | It asks for | It serves the cards |
|---|---|---|
| the paint mode | the canvas, then again after the others’ strokes (`DRAWN`), every 250 ms at most | the drawing, as RGB frames |
| a live effect | the subscription to the `live` feature | the snapshot and the sensed values |

Once no card watches, it disconnects, 2 s later (the device has few WebSocket places). If it cannot get the drawing
(different versions, no paint mode), it tells the cards.

## The DLNA players

One DLNA player per display: Home Assistant casts a video, a picture or a camera to it, read by ffmpeg and sent over
E1.31 to the relay.

## The gallery

For a display with the `gallery` option, the relay keeps images for its web page: the drawing tab saves them and shows
them from any browser (`http://<ha>:8771/gallery/<display>`).

## The kept icons

A tiles mode's icon kept on the display (`source: storage` or `sd`) is served to the cards at
`http://<ha>:8771/icon/<display>?url=storage:<name>` (`/icon?url=…`: the first display). The relay reads it on the
device through its HTTP fallback (`POST /zilloscope/message`: the storage feature's `LIST`, then `GET` of the newest
icon of that name on that volume), which takes none of its WebSocket places; the file's id is the ETag, and a request
that holds it gets a 304 after the `LIST` alone. Read only, for any origin (CORS `*`). Code: `addon/relay/src/icons.rs`;
the same reading in `web/common/kept-icons.ts` for the page and the simulator.

## Security

| Setting | Effect |
|---|---|
| `allowed_sources` | the addresses (or CIDR blocks) of the machines that may send E1.31 and change things over HTTP; empty, the whole network |
| `host_names` | the other names of Home Assistant’s machine; a request by an unknown name is refused |
| `apparmor.txt` | an AppArmor profile that confines the programs, ffmpeg and ffprobe most of all |
| without root | root only serves at start (reading the options); the relay and the cast then run without it |

The add-on listens on the host’s network: keep it on a network you trust, and leave `cast` off if you do not use the
DLNA players.

Building and installing it: [The Cast add-on](/dev/tools/cast-addon).
