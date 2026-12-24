# Relay and DLNA

The [Zilloscope Cast add-on](../home-assistant/cast-addon) adds two ways of casting to Home Assistant:

- **the E1.31 relay** receives the pixel streams of all senders, chooses the source shown by each display, sends it
  on to the display and passes it to the cards;
- **one DLNA player per display** plays a video, a picture, a GIF or the cover of a song, from Home Assistant or a
  phone, and sends it to the relay as pixels.

<svg class="zs-diagram" viewBox="0 0 760 300" role="img" aria-label="Home Assistant's Media and a phone send a media to the DLNA player of the Zilloscope Cast add-on, which sends it in E1.31 to the relay; another sender also aims at the relay; the relay sends the chosen source to the display in E1.31, and to the card by WebSocket.">
  <defs>
    <marker id="zs-arrow-relay-en" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="zs-diagram-head" d="M0 0 L10 5 L0 10 z" />
    </marker>
  </defs>
  <rect class="zs-diagram-box" x="20" y="40" width="180" height="56" rx="8" />
  <text class="zs-diagram-text" x="110" y="64" text-anchor="middle">Home Assistant Media</text>
  <text class="zs-diagram-small" x="110" y="83" text-anchor="middle">play_media, automations</text>
  <rect class="zs-diagram-box" x="20" y="116" width="180" height="56" rx="8" />
  <text class="zs-diagram-text" x="110" y="140" text-anchor="middle">Phone</text>
  <text class="zs-diagram-small" x="110" y="159" text-anchor="middle">DLNA app</text>
  <rect class="zs-diagram-box" x="20" y="206" width="180" height="56" rx="8" />
  <text class="zs-diagram-text" x="110" y="230" text-anchor="middle">Other sender</text>
  <text class="zs-diagram-small" x="110" y="249" text-anchor="middle">xLights, pixel-cast…</text>
  <rect class="zs-diagram-frame" x="262" y="20" width="246" height="270" rx="12" />
  <text class="zs-diagram-title" x="280" y="46">ZILLOSCOPE CAST</text>
  <rect class="zs-diagram-box" x="280" y="62" width="210" height="76" rx="6" />
  <text class="zs-diagram-text" x="385" y="94" text-anchor="middle">DLNA player</text>
  <text class="zs-diagram-small" x="385" y="116" text-anchor="middle">one per display · ffmpeg</text>
  <rect class="zs-diagram-box" x="280" y="190" width="210" height="76" rx="6" />
  <text class="zs-diagram-text" x="385" y="222" text-anchor="middle">E1.31 relay</text>
  <text class="zs-diagram-small" x="385" y="244" text-anchor="middle">port 5568 · by priority</text>
  <rect class="zs-diagram-box zs-diagram-lit" x="590" y="90" width="150" height="80" rx="8" />
  <text class="zs-diagram-title" x="665" y="126" text-anchor="middle">DISPLAY</text>
  <text class="zs-diagram-small" x="665" y="150" text-anchor="middle">stream mode</text>
  <rect class="zs-diagram-box" x="590" y="214" width="150" height="56" rx="8" />
  <text class="zs-diagram-text" x="665" y="238" text-anchor="middle">Card</text>
  <text class="zs-diagram-small" x="665" y="257" text-anchor="middle">relay option</text>
  <path class="zs-diagram-line" d="M200 68 L278 88" marker-end="url(#zs-arrow-relay-en)" />
  <path class="zs-diagram-line" d="M200 144 L278 116" marker-end="url(#zs-arrow-relay-en)" />
  <text class="zs-diagram-small" x="240" y="108" text-anchor="middle">DLNA</text>
  <path class="zs-diagram-line" d="M200 234 H278" marker-end="url(#zs-arrow-relay-en)" />
  <text class="zs-diagram-small" x="239" y="226" text-anchor="middle">E1.31</text>
  <path class="zs-diagram-line" d="M385 138 V188" marker-end="url(#zs-arrow-relay-en)" />
  <text class="zs-diagram-small" x="393" y="168">E1.31</text>
  <path class="zs-diagram-line" d="M490 214 L588 152" marker-end="url(#zs-arrow-relay-en)" />
  <text class="zs-diagram-small" x="548" y="208">E1.31</text>
  <path class="zs-diagram-line" d="M490 242 H588" marker-end="url(#zs-arrow-relay-en)" />
  <text class="zs-diagram-small" x="550" y="234" text-anchor="middle">WebSocket</text>
</svg>

## The relay

The relay listens on Home Assistant's port **5568**. It sorts the packets by display from their universe, chooses for
each display the source shown (see [Several sources](./priorities)), sends it on to the display and passes it to the
cards.

### Aiming at the relay

A sender (xLights, pixel-cast…) aims at Home Assistant's address instead of the display's, with the display's first
universe **at the relay's input**: the display's `universe` option in the add-on. Each display has its own range
there, without overlap:

| Display | Size | Universes at the relay's input |
|---|---|---|
| Megazillo | 192 × 64 | 1 to 73 |
| Zillominee | 35 × 25 | 101 to 106 (with the configuration of the add-on's example) |

```bash
pixel-cast --host homeassistant.local --size 192x64 --universe 1 video clip.mp4
```

The relay sends the packets on to the display with its own universes (the `device_universe` option): the Zillominee
receives its packets from universe 1.

### With or without the relay

| | Without the relay | With the relay |
|---|---|---|
| The sender aims at | the display | Home Assistant |
| The display | shows the stream | shows the stream |
| The card | announces the stream, without its frames | shows the stream |

For the card to show the stream, give it the relay's address, with the display's name in lowercase:

```yaml
type: custom:zilloscope-card
device: Megazillo
relay: ws://homeassistant.local:8771/ws/megazillo
```

A Home Assistant page opened in HTTPS refuses a `ws://` address: then open the dashboard by Home Assistant's local
HTTP address.

### The relay's state

The address `http://homeassistant.local:8771/status` shows, for each display, its range of universes, its sources
(name, address, priority, the one shown) and the connected cards; for the paint mode and live effects, the cards
that follow them (`paint.watchers`, `live.watchers`) and, for a live effect, the messages kept for a card that
arrives (`live.kept`).

The relay keeps the last 64 sources of each display, and forgets one after a minute of silence. It serves 16 cards
per display at most; a card that no longer answers (a tablet off the Wi-Fi) is dropped after 45 seconds.

## DLNA casting

The player scales the media down to the display's size, with the framing of the add-on's `fit` option, and sends it
to the relay at priority 150. The display switches to the `stream` mode, then comes back to its mode at the end of
playback. There is no sound: the speaker of a display that has one is
[another player](../home-assistant/media-player).

| Media | Playback |
|---|---|
| a video (a file over HTTP, HLS), a camera stream | at real speed, to the end; pause and seeking in a video |
| an animated GIF | in a loop |
| a picture | held until stopped |
| a song | its cover, for the length of the song; without a cover, a "nothing to show" error |

The player opens only `http://` and `https://` addresses, as Home Assistant and the phone apps give them: any other
(a file of the add-on, `ftp://`…) is refused. It sends its events back only to the address that asked for them, and
keeps the signature of Home Assistant's links to itself.

### From Home Assistant

When the add-on starts, each player announces itself on the network. Home Assistant discovers it: in **Settings →
Devices & services**, a **DLNA Digital Media Renderer** device appears for each display. **Add** it: it gives the
`media_player.megazillo` entity.

- **Media**, in the sidebar: choose a media (your files, a camera…), then the **Megazillo** player.
- An automation or a script, with the `media_player.play_media` action:

```yaml
action: media_player.play_media
target:
  entity_id: media_player.megazillo
data:
  media_content_id: https://example.com/clip.mp4
  media_content_type: video
```

- The player's card, in a dashboard: pause, resume and stop (`media_player.media_stop`).

Music Assistant, if installed, also creates a player for each display (`media_player.megazillo_2`): it is a
duplicate, to keep or to hide.

### From a phone

Any app that can cast to a DLNA player (also called a "renderer", a "DMR" or "Play to") sees the displays, under the
name given in the add-on (**Megazillo**, **Zillominee**). The phone must be on the same network as Home Assistant;
nothing needs setting in Home Assistant.

Choose a photo, a video or a GIF of the phone, then the display as the destination. The app keeps control: pause,
seeking in the video, stop.
