# Overview

A Zilloscope display is an ESPHome device. It talks to Home Assistant through ESPHome's native API, like any other
ESPHome device: there is no integration to install for it.

<svg class="zs-diagram" viewBox="0 0 760 310" role="img" aria-label="The display connected to Home Assistant through ESPHome's native API; the Zilloscope Cast add-on sends it an E1.31 stream and receives the DLNA cast of a phone; the card reads the entities and the relay's stream.">
  <defs>
    <marker id="zs-arrow-ov-en" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="zs-diagram-head" d="M0 0 L10 5 L0 10 z" />
    </marker>
  </defs>
  <rect class="zs-diagram-box zs-diagram-lit" x="20" y="110" width="180" height="90" rx="8" />
  <text class="zs-diagram-title" x="110" y="148" text-anchor="middle">DISPLAY</text>
  <text class="zs-diagram-text" x="110" y="174" text-anchor="middle">ESP32 · ESPHome</text>
  <rect class="zs-diagram-box" x="20" y="234" width="180" height="56" rx="8" />
  <text class="zs-diagram-text" x="110" y="258" text-anchor="middle">Phone</text>
  <text class="zs-diagram-small" x="110" y="277" text-anchor="middle">a video, a picture</text>
  <rect class="zs-diagram-frame" x="300" y="20" width="440" height="280" rx="12" />
  <text class="zs-diagram-title" x="320" y="48">HOME ASSISTANT</text>
  <rect class="zs-diagram-box" x="320" y="66" width="125" height="50" rx="6" />
  <text class="zs-diagram-text" x="382" y="96" text-anchor="middle">Entities</text>
  <rect class="zs-diagram-box" x="460" y="66" width="125" height="50" rx="6" />
  <text class="zs-diagram-text" x="522" y="96" text-anchor="middle">Services</text>
  <rect class="zs-diagram-box" x="600" y="66" width="125" height="50" rx="6" />
  <text class="zs-diagram-text" x="662" y="96" text-anchor="middle">Automations</text>
  <rect class="zs-diagram-box" x="320" y="132" width="405" height="50" rx="6" />
  <text class="zs-diagram-text" x="522" y="162" text-anchor="middle">Dashboard, with the zilloscope-card card</text>
  <rect class="zs-diagram-box" x="320" y="214" width="405" height="66" rx="6" />
  <text class="zs-diagram-text" x="522" y="242" text-anchor="middle">Zilloscope Cast add-on</text>
  <text class="zs-diagram-small" x="522" y="263" text-anchor="middle">E1.31 relay · DLNA player</text>
  <path class="zs-diagram-line" d="M200 130 H300" marker-start="url(#zs-arrow-ov-en)" marker-end="url(#zs-arrow-ov-en)" />
  <text class="zs-diagram-small" x="250" y="121" text-anchor="middle">native API</text>
  <path class="zs-diagram-line" d="M320 226 L202 192" marker-end="url(#zs-arrow-ov-en)" />
  <text class="zs-diagram-small" x="272" y="222" text-anchor="middle">E1.31</text>
  <path class="zs-diagram-line" d="M200 262 H318" marker-end="url(#zs-arrow-ov-en)" />
  <text class="zs-diagram-small" x="258" y="254" text-anchor="middle">DLNA</text>
  <path class="zs-diagram-line" d="M600 91 H587" marker-end="url(#zs-arrow-ov-en)" />
  <path class="zs-diagram-line" d="M382 116 V130" marker-end="url(#zs-arrow-ov-en)" />
  <path class="zs-diagram-line" d="M620 214 V184" marker-end="url(#zs-arrow-ov-en)" />
  <text class="zs-diagram-small" x="628" y="204">stream</text>
</svg>

## What goes through ESPHome's API

| Direction | What |
|---|---|
| display → Home Assistant | its **entities**: the current mode and effect, the brightness, the screen switch, the notification fields, and the full display state, read by the card |
| Home Assistant → display | its **services**: change the mode or the effect, send a notification, keep or leave the pixel stream |
| Home Assistant → display | the **values read** by the modes: the time for the clock, a `weather` entity for the weather |

Your automations call the services, as for any ESPHome device. The page [Adding the device](./device) gives their
names.

## The card

The `zilloscope-card` card shows the display in a dashboard. It receives no images: it reads the state published by
the display and draws the same pixels itself, at the same moment. The animation stays smooth, without loading the
network. See [The card](./card).

## The Zilloscope Cast add-on

The add-on is optional. It adds, for each display:

- a **DLNA player** (`media_player`), to cast a video or a picture from a phone;
- an **E1.31 relay**, which receives the pixel streams, sends them to the display and passes them to the card, which
  cannot compute those images.

See [The Cast add-on](./cast-addon).

## Where to start

1. [Add the device](./device) to Home Assistant.
2. Install [the card](./card), then build [a dashboard](./dashboard).
3. Drive the display from your automations: [the services](./services), [the notifications](./notifications),
   [examples](./automations).
4. If it has a speaker, make it [a speaker of the house](./media-player); with a microphone as well,
   [a voice assistant](./voice-assistant).
