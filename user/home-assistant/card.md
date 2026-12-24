# The card

The `zilloscope-card` card shows a display in a Home Assistant dashboard, live, with its LEDs. It receives no
images: it reads the state published by the display (the `…_display_state` entity) and runs the same code as the
display. It therefore draws the same pixels, at the same moment, without loading the network. Its clock shows the
display's time, in the display's time zone, whatever the zone of the tablet or computer that shows the dashboard.

A single card serves every display. For each one, it loads a module of its own project (`megazillo.js`,
`zillominee.js`): its screens, its effects, its look.

## Installing the card

The card comes as two kinds of files, to copy into Home Assistant's `/config/www/zilloscope/` folder:

| File | Role |
|---|---|
| `zilloscope-card.js` | the card itself, the same for every display |
| `<project>.js` | a display's module: `megazillo.js`, `zillominee.js` |

These files are built from the repository, in `build/card/`: see [The card, tools side](/dev/tools/card) in the
developer guide.

Then declare the card as a dashboard resource:

1. Open **Settings → Dashboards**, then the **⋮ → Resources** menu. The menu only shows in **advanced mode**, to
   turn on in your profile.
2. **Add resource**: the URL `/local/zilloscope/zilloscope-card.js?v=1`, of type **JavaScript module**.
3. Reload the browser page.

<svg class="zs-diagram" viewBox="0 0 640 210" role="img" aria-label="Home Assistant's Dashboards page, its ⋮ menu open on Resources, shown with the profile's advanced mode.">
  <defs>
    <marker id="zs-arrow-card-en" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="zs-diagram-head" d="M0 0 L10 5 L0 10 z" />
    </marker>
  </defs>
  <rect class="zs-diagram-page" x="10" y="10" width="620" height="190" rx="10" />
  <text class="zs-diagram-text" x="30" y="42">Settings › Dashboards</text>
  <circle class="zs-diagram-head" cx="606" cy="30" r="2" />
  <circle class="zs-diagram-head" cx="606" cy="37" r="2" />
  <circle class="zs-diagram-head" cx="606" cy="44" r="2" />
  <path class="zs-diagram-box" d="M10 58 H630" />
  <text class="zs-diagram-small" x="30" y="82">Title</text>
  <path class="zs-diagram-box" d="M10 92 H630" />
  <text class="zs-diagram-text" x="30" y="112">Overview</text>
  <path class="zs-diagram-box" d="M10 122 H630" />
  <text class="zs-diagram-text" x="30" y="142">Map</text>
  <path class="zs-diagram-box" d="M10 152 H630" />
  <text class="zs-diagram-text" x="30" y="172">Energy</text>
  <path class="zs-diagram-box" d="M10 182 H630" />
  <rect class="zs-diagram-page zs-diagram-lit" x="440" y="50" width="176" height="44" rx="4" />
  <text class="zs-diagram-action" x="458" y="77">Resources</text>
  <path class="zs-diagram-line" d="M528 130 V98" marker-end="url(#zs-arrow-card-en)" />
  <rect class="zs-diagram-page" x="430" y="132" width="196" height="46" rx="4" />
  <text class="zs-diagram-small" x="528" y="150" text-anchor="middle">With advanced mode,</text>
  <text class="zs-diagram-small" x="528" y="168" text-anchor="middle">turned on in the profile</text>
</svg>

<svg class="zs-diagram" viewBox="0 0 640 290" role="img" aria-label="The Add new resource dialog: the URL /local/zilloscope/zilloscope-card.js?v=1 and the JavaScript module type.">
  <rect class="zs-diagram-page zs-diagram-lit" x="100" y="10" width="440" height="270" rx="12" />
  <text class="zs-diagram-text" x="124" y="46">Add new resource</text>
  <text class="zs-diagram-small" x="124" y="80">URL</text>
  <rect class="zs-diagram-box" x="124" y="88" width="392" height="34" rx="4" />
  <text class="zs-diagram-text" x="136" y="110">/local/zilloscope/zilloscope-card.js?v=1</text>
  <text class="zs-diagram-small" x="124" y="150">Resource type</text>
  <circle class="zs-diagram-box zs-diagram-lit" cx="132" cy="172" r="7" />
  <circle class="zs-diagram-head" cx="132" cy="172" r="3.5" />
  <text class="zs-diagram-text" x="148" y="177">JavaScript module</text>
  <circle class="zs-diagram-box" cx="132" cy="200" r="7" />
  <text class="zs-diagram-text" x="148" y="205">Stylesheet</text>
  <path class="zs-diagram-box" d="M100 228 H540" />
  <text class="zs-diagram-small" x="430" y="258" text-anchor="end">CANCEL</text>
  <text class="zs-diagram-action" x="516" y="258" text-anchor="end">CREATE</text>
</svg>

When `zilloscope-card.js` changes, raise the resource's version number (`?v=2`, then `?v=3`…), otherwise browsers
keep the old card. A `<project>.js` module does not need it: the card loads it with the digest of the display's
configuration.

## Adding the card to a dashboard

In the dashboard editor, the card is called **Zilloscope display**. In a sections view, it takes the whole width
of its section (half at least), and the height the display needs. In YAML, only the display is required:

```yaml
type: custom:zilloscope-card
device: Megazillo
```

`device` is the device's name in Home Assistant (or its ID). Instead, `entity` can give its state entity directly:
`sensor.megazillo_display_state`. With `device`, the card finds the entity again if the device is removed and added
again to Home Assistant (its entity then named `…_display_state_2`); with `entity`, change the option.

The entity ids come from the sensors' names in the display's YAML: `Display state` and `Display notification` give
`…_display_state` and `…_display_notification`. Named otherwise (in another language, say), the state sensor is
still found by what it holds while the display is online, and the notification sensor by its icon
(`mdi:message-text`, unless the YAML gives another); `esphome config` warns about such names. Give the card
`entity` and `notification_entity` to be sure.

## Options

| Option | Default | Role |
|---|---|---|
| `device` | — | the device, by its name or its ID |
| `entity` | — | instead of `device`: the display's `…_display_state` entity |
| `notification_entity` | derived from `entity` | the `…_display_notification` entity, if its name does not follow that of `entity` |
| `led` | the project's look | the look of the LEDs: a preset and settings, see below |
| `frame` | `true` | the enclosure around the LEDs |
| `frame_color` | — | the enclosure's color, as `#rrggbb` |
| `delay` | `500` | the minimum delay of the picture behind the display, in milliseconds; the card raises it by itself if the display lags behind, or if a live effect's values arrive later |
| `controls` | `false` | buttons for the display's services, to try things out |
| `services` | — | the display's ESPHome name for these buttons, if the card does not find it by itself |
| `relay` | — | the address of the add-on's relay, to also see the pixel streams, the `paint` mode's drawing and the live effects (see below) |
| `simulator` | — | for developers: the page of a simulator, whose test bench opens in the card |

Several cards of the same display with the same `delay`, on one dashboard or several, share one mirror: the browser
computes its pictures once. A card with `simulator` keeps its own, which the test bench changes.

## The look of the LEDs

`led` starts from a preset and can change each of its settings:

```yaml
type: custom:zilloscope-card
device: Megazillo
led:
  preset: panel
  glow: 0.6
```

| Preset | Look |
|---|---|
| `panel` | HUB75 panels behind smoked acrylic, like Megazillo: square LEDs with rounded corners, black between them, a light glow |
| `diffuser` | LEDs behind a black grid and white diffusers, like the Zillominee: each cell evenly lit |

| Setting | Values | Role |
|---|---|---|
| `shape` | `square`, `round` | the shape of each LED |
| `size` | 0.3 to 1 | the size of each LED, relative to the grid pitch |
| `grid` | `#rrggbb` | the color of the grid between the LEDs |
| `surface` | `#rrggbb` | the color of an unlit cell |
| `glow` | 0 to 1 | the glow around lit LEDs |
| `smoke` | 0 to 1 | the smoked acrylic on top |

## Pixel streams

A pixel stream (E1.31) comes from outside: the card cannot compute its images. With the `relay` option, it receives
them from the relay of the Zilloscope Cast add-on:

```yaml
type: custom:zilloscope-card
device: Megazillo
relay: ws://homeassistant.local:8771/ws/megazillo
```

The last part of the address is the display's name in the add-on's options, in lowercase, with spaces and
punctuation replaced by `_`: "Megazillo Sim" gives `megazillo_sim`. Without `relay`, the card shows a screen that
announces the stream. See [The Cast add-on](./cast-addon).

![The card's screen during a pixel stream, without relay](/media/megazillo/screens/stream-remote.webp)

A Home Assistant page served over HTTPS refuses a `ws://` address: open the dashboard through Home Assistant's local
HTTP address instead.

## The drawing

In the `paint` mode, the display shows a drawing made from its [web page](../web/paint): the card cannot guess it.
With the `relay` option, it shows it all the same: while it shows the `paint` mode on screen, the relay of the
Zilloscope Cast add-on takes the drawing from the display's web page and passes it on. This needs a display with its
web page, and the display's `web` option in the add-on if its page is not at the default address (see
[The Cast add-on](./cast-addon)).

Without `relay`, the card shows a placeholder instead, "paint", on a dark screen.

## Live effects

A **live** effect draws what the display senses: Megazillo's `marbles` rolls its marbles with the board's IMU, and its
`vu_meter` moves its needles with the sound of the room. The card does not receive these values from Home Assistant, so
it cannot compute the effect on its own.

With the `relay` option, it follows it all the same. While it shows a live effect, the relay of the Zilloscope Cast
add-on subscribes to the display and passes on, from the display's web page, the effect's state at a step (a
snapshot, sent when a card arrives, then every 10 seconds), then the values sensed at each step. The card starts
again from that state and replays the steps with those values: it draws the same pixels as the display, a few
hundred milliseconds behind. The relay connects to the display only while a card shows such an effect on screen.

This needs:

- a display with its web page (`zilloscope_web`), and the display's `web` option in the add-on if its page is not at
  the default address (see [The Cast add-on](./cast-addon));
- an effect that can save itself; `marbles` and `vu_meter` can.

Without `relay`, or while waiting for the first snapshot, the card shows a placeholder, "LIVE", on a dark screen. A
card linked to a simulator (`simulator` option) follows the effect through the simulator's page, without a relay.

## Icons kept on the display

A tiles mode's icon kept on the display (`source: storage` or `sd`, sent from its page) is not on any server the card
can reach: with the `relay` option, the card asks the relay, which reads the file on the display's web page. Without
`relay`, nothing is drawn in its place. The card fetches it when the display does (at the start, when the mode is
entered, when `reload_entity_id` changes): a file sent again shows on the card at its next fetch.

## What the card draws as the display does

The card also draws, as the display does, two screens that do not come from a mode:

- the **NO** screen of an effect that needs an absent [capability](../capabilities/overview) (`NO MOTION`…);
- the screen of a running [setup assistant](../web/setup): its name, the step, the instruction.

## What the card can show

| What you see | Why |
|---|---|
| the display's **offline** screen, with the time since when it has been offline (in the display's time zone) | the device is unavailable in Home Assistant |
| `waiting for the device's display state` | the display has not published its state yet |
| `… was built from another configuration or code than the device` | the `<project>.js` module copied into Home Assistant does not match the display's firmware: copy the module built from the same code (the card reads it again by itself: after a minute, then less and less often while the file stays the same, up to an hour) |
| `this browser's clock is … s ahead of the display's` | the clock of the tablet or computer is ahead: the card shows the display that late (up to 10 s); set the clocks by NTP |
| `LIVE` on a dark screen | the display runs a live effect and the card has no `relay` option, or has not received the effect's state yet (a few seconds at most); if it stays, see [Live effects](#live-effects) |
| `paint` on a dark screen | the display is in the `paint` mode and the card has no `relay` option: see [The drawing](#the-drawing) |
| `paint mode: the relay cannot show the drawing: …` | the relay cannot reach the display's web page, or the display has no `paint` mode; the end of the message says why |
| `update` on a dark screen | the display is installing a new firmware: it publishes nothing until it restarts |
| `relay: …` | the `relay` address does not answer, or serves another display (see [Troubleshooting](../appendix/troubleshooting)) |
| `… not found` | the device or the entity of the `device` or `entity` option does not exist |

![Megazillo's offline screen, in the card](/media/megazillo/screens/offline.webp)
