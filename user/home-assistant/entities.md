# Entities

The Zilloscope core defines the entities a display can publish. Each display's firmware chooses which ones it keeps
and gives them a name. The names on this page are Megazillo's.

| Entity | Type | Role |
|---|---|---|
| `sensor.megazillo_current_display_mode` | text sensor | the current mode |
| `sensor.megazillo_current_display_effect` | text sensor | the effect of the `effects` mode |
| `number.megazillo_brightness` | number | the brightness, from 0 to 100 % |
| `switch.megazillo_display` | switch | the screen, on or off |
| `text.megazillo_notification_text` | text | the text of a notification sent by hand |
| `select.megazillo_notification_type` | select | its type |
| `button.megazillo_send_notification` | button | sends this notification |
| `sensor.megazillo_display_state` | text sensor, diagnostic | the full display state, for the card |
| `sensor.megazillo_display_notification` | text sensor, diagnostic | the notification's text, for the card |
| `button.megazillo_clear_drawing` | button | clears the paint mode's drawing (paint extension) |
| `sensor.megazillo_paint_images` | sensor | the number of images kept on the display (paint extension) |

## The mode and the effect

**Current Display Mode** gives the name of the mode shown: `clock`, `weather` or `effects` on Megazillo, and
`stream` during a pixel stream. It changes as soon as the mode changes, through a service, or a stream that starts or
ends.

**Current Display Effect** gives the name of the `effects` mode's effect, `fire` for instance, or `none` when no
effect runs (after `stop_effect`). In another mode, it keeps the name of the effect that will start again when the
`effects` mode comes back.

Both sensors work as triggers or conditions in automations:

```yaml
conditions:
  - condition: state
    entity_id: sensor.megazillo_current_display_mode
    state: effects
```

## The brightness and the screen

| Entity | Values | After a reboot |
|---|---|---|
| **Brightness** | 0 to 100 % of the maximum brightness set for the display | kept |
| **Display** | on or off | kept; on at the first start |

At 0 %, or with the screen off, the panels are black but the display keeps running: the modes, the effects and the
notifications go on unseen.

To set them from an automation, use Home Assistant's usual actions:

```yaml
actions:
  - action: number.set_value
    target:
      entity_id: number.megazillo_brightness
    data:
      value: 30
  - action: switch.turn_on
    target:
      entity_id: switch.megazillo_display
```

## The notification sent by hand

Three entities send a notification without writing an automation, from a dashboard:

1. write the text in **Notification Text**;
2. choose the type in **Notification Type**: `info`, `warning`, `alert` or `text`;
3. press **Send Notification**.

The text stays in **Notification Text** after it is sent: pressing again sends the same notification. At a reboot,
the text is emptied and the type goes back to `info`. Pressing with an empty text sends nothing.

From an automation, the `notify` service does the same in a single call: see [Notifications](./notifications).

## The card's entities

**Display State** and **Display Notification** are filed under the diagnostic entities. The [card](./card) reads
them to draw the display:

- **Display State** is the full display state, encoded in one line: the project, the mode, the effect, the
  notification, the brightness, the offset of its time from UTC and the moment of each change. This format serves the card and may change from one
  version to the next: automations should read the mode and the effect above instead.
- **Display Notification** is the text of the last notification shown. It keeps it after the notification ends.

## Optional hardware

Each [capability](../capabilities/overview) bound in the hardware YAML can publish two diagnostic entities, both
optional, named in its binding:

| Binding key | Type | Role |
|---|---|---|
| `present` | binary sensor | on while the capability is present: its hardware answers |
| `setup_state` | text sensor | where the setting of its [assistant](../web/setup) comes from: `set 2026-12-07`, `from YAML` or `not set` |

Megazillo publishes the `present` of its five capabilities, but no `setup_state`:

| Entity | Capability |
|---|---|
| `binary_sensor.megazillo_rtc` | `rtc` |
| `binary_sensor.megazillo_imu` | `motion` |
| `binary_sensor.megazillo_sd_card` | `sd` |
| `binary_sensor.megazillo_sound` | `speaker` |
| `binary_sensor.megazillo_microphone` | `mic` |

Its hardware YAML also adds two ordinary ESPHome entities: `media_player.megazillo_speaker`, the player of its
speaker (music, announcements, text-to-speech: see [The speaker's media player](./media-player)), and
`sensor.megazillo_sound_level`, the room's sound level, averaged over 5 s (see [Sound level](../capabilities/mic)).

## The item

**Current Item** gives the item the `tiles` mode shows (its `name`, or its `label`: `YouTube`), or the `media` mode's
player (its `name`), empty in another mode;
it changes with each item. **Item Rotation** turns the rotation off (the item shown stays) or on again; **Next Item**
and **Previous Item** show the next or the previous one. These are the [item services](./services#items).

## Depending on the display

Each entity is optional in the firmware, and its name is chosen there. The Zillominee, for instance, names its own
**Mode**, **Effect**, **Display state**…; on the device, its brightness is that of its ESPHome light, with no
**Brightness** entity.

The firmware can also add buttons, which call `mode_next`, `mode_prev`, `next_effect`, `previous_effect`, `item_next`
and `item_prev`. Megazillo has the last two only. The options of these entities are described in the developer guide:
[the YAML options](/dev/reference/yaml).
