# Services

A display offers 15 services to Home Assistant, the same on every Zilloscope display. ESPHome prefixes them with
`esphome.` and the display's ESPHome name: on Megazillo, `esphome.megazillo_mode`, `esphome.megazillo_notify`…

| Service | Arguments | What it does |
|---|---|---|
| `mode` | `name` | switches to the named mode |
| `mode_next`, `mode_prev` | — | switches to the next or the previous mode |
| `start_effect` | `name` | starts the named effect, in the `effects` mode |
| `next_effect`, `previous_effect` | — | switches to the next or the previous effect |
| `stop_effect` | — | stops the running effect |
| `notify` | `type`, `content` | shows a notification |
| `notify_timed` | `type`, `content`, `timeout` | shows a notification for `timeout` seconds |
| `start_stream` | — | holds the `stream` mode |
| `stop_stream` | — | leaves the `stream` mode |
| `item` | `name` | shows the named item of a mode shown item by item (the `tiles` mode, the `media` mode's players), in its mode |
| `item_next`, `item_prev` | — | shows the next or the previous item |
| `item_rotation` | `on` | the items' rotation on, or off: the item shown stays |

A display with the [paint extension](../web/paint) has two more, `paint_show` and
`paint_clear` ([below](#the-drawing)).

To try one, open **Settings → Tools → Actions** and look for `esphome.megazillo_`.

## Modes

```yaml
action: esphome.megazillo_mode
data:
  name: weather
```

`name` is one of the display's modes: `clock`, `weather` or `effects` on Megazillo. `mode_next` and `mode_prev` go
through these modes in the firmware's order, and come back to the first after the last.

The `stream` mode is not chosen with `mode`: it comes with a pixel stream, or with `start_stream` (below).

A mode asked during the start, on the start or waiting screen, is taken at the end of the start, instead of the
default mode.

## Effects

```yaml
action: esphome.megazillo_start_effect
data:
  name: aurora
```

| Service | Detail |
|---|---|
| `start_effect` | starts the named effect from its beginning, and switches to the `effects` mode if it was not there |
| `next_effect`, `previous_effect` | in the `effects` mode only; after the last effect, comes back to the first |
| `stop_effect` | stops the effect: the `effects` mode's screen stays black until the next effect |

The effect names of each display: [Megazillo](../projects/megazillo-effects),
[the Zillominee](../projects/zillominee-effects).

## Items

The `tiles` mode shows its items in turn ([Modes](../customize/modes#tiles)), the `media` mode its players
([Modes](../customize/modes#media)), by their `name`. Home Assistant can choose one, and stop
the rotation:

```yaml
actions:
  - action: switch.turn_off                       # the item shown stays
    target: { entity_id: switch.megazillo_item_rotation }
  - action: esphome.megazillo_item
    data: { name: YouTube }
  - delay: 30
  - action: switch.turn_on                        # the rotation goes on from there
    target: { entity_id: switch.megazillo_item_rotation }
```

| Service | Detail |
|---|---|
| `item` | `name`: the item's `name`, or its `label` (`YouTube`); switches to its mode if it was not there, and shows it even when its `show_if` hides it; then the rotation goes on from the item after it |
| `item_next`, `item_prev` | among the items the mode would show, coming back to the first after the last |
| `item_rotation` | `on: false`: the item shown stays, until another is chosen or the rotation comes back; `on: true`: the rotation goes on from the item shown. The **Item Rotation** switch does the same, and is kept across restarts |

**Current Item** says the item shown ([Entities](./entities#the-item)).

## Notifications

```yaml
action: esphome.megazillo_notify_timed
data:
  type: 1
  content: "WASH DONE"
  timeout: 10
```

| Argument | Value |
|---|---|
| `type` | a number: `0` info, `1` warning, `2` alert, `4` text; any other number is shown as info |
| `content` | the text shown; an empty text is refused |
| `timeout` | `notify_timed` only: how long it is shown, in seconds, 49 days at most |

The page [Notifications](./notifications) describes the types, the duration, the scrolling and the queue.

## The pixel stream

An E1.31 stream that arrives switches to the `stream` mode by itself, and the mode before comes back when it ends.
The two services change this behavior:

| Service | What it does |
|---|---|
| `start_stream` | switches to the `stream` mode and holds it: a waiting screen as long as no stream arrives, and after the stream ends |
| `stop_stream` | leaves the `stream` mode for the mode before, and ignores the current stream until it ends |

Choosing another mode during a stream does the same as `stop_stream`. See
[Sending pixels](/user/streaming/e131).

## The drawing

With the paint extension:

```yaml
action: esphome.megazillo_paint_show
data:
  name: sunset
```

| Service | Arguments | What it does |
|---|---|---|
| `paint_show` | `name` | draws the image of that name kept on the display (the newest one if several have it), and switches to the `paint` mode |
| `paint_clear` | — | clears the drawing, and switches to the `paint` mode |

The pages open on the display show the new drawing at once. An image saved for another size of the display, or a
name the display does not keep, changes nothing. The images are those of the page's **Images** drawer, on the
display ([storage](../customize/web-page#images-kept-on-the-display)).

## A refused service

Home Assistant shows no error when the display refuses a service: nothing happens on the screen. The display's logs,
in ESPHome, tell it: `Service start_effect refused`.

| Service | Refused when |
|---|---|
| `mode` | the name is not one of the display's modes |
| `start_effect` | the name is not one of the display's effects, or the display has no `effects` mode |
| `next_effect`, `previous_effect` | the mode shown is not `effects` |
| `notify`, `notify_timed` | the text is empty |
| `item` | the name is not an item of the display's modes |
| `item_next`, `item_prev` | the mode shown has no items |

Mode and effect names are written in lowercase, as in the firmware: `Fire` is refused, `fire` is accepted.
