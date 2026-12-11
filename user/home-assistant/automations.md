# Automations

A few automations to copy, for Megazillo. Paste them in **Settings → Automations & scenes → Create automation**,
menu **⋮ → Edit in YAML**.

The entities of the house (`binary_sensor.doorbell`, `sensor.washing_machine_power`…) are examples: replace them with
yours. For another display, replace `megazillo` in the names of the services and the entities with its own.

## The doorbell

A notification when someone rings. The screen is turned on first: with the screen off, the notification would go by
unseen.

```yaml
alias: Doorbell on Megazillo
triggers:
  - trigger: state
    entity_id: binary_sensor.doorbell
    to: "on"
actions:
  - action: switch.turn_on
    target:
      entity_id: switch.megazillo_display
  - action: esphome.megazillo_notify
    data:
      type: 0
      content: "DING DONG! SOMEONE IS AT THE DOOR"
```

![The doorbell notification on Megazillo](/media/megazillo/notifications/doorbell-en.webp)

## The washing machine is done

The washing machine is done when its plug measures less than 5 W for 3 minutes. The `numeric_state` trigger only
fires when the value crosses below the threshold: the notification is not repeated while the machine stays idle.

```yaml
alias: Washing machine done
triggers:
  - trigger: numeric_state
    entity_id: sensor.washing_machine_power
    below: 5
    for: "00:03:00"
actions:
  - action: esphome.megazillo_notify_timed
    data:
      type: 1
      content: "WASH DONE"
      timeout: 10
```

With `notify_timed`, the text stays 10 seconds instead of 4.

## The morning weather

The `weather` mode from 7:00 to 9:00, then the clock. Both triggers carry an `id`, which the action reads to choose
the mode.

```yaml
alias: Morning weather
triggers:
  - trigger: time
    at: "07:00:00"
    id: weather
  - trigger: time
    at: "09:00:00"
    id: clock
actions:
  - action: esphome.megazillo_mode
    data:
      name: "{{ trigger.id }}"
```

![Megazillo's weather view](/media/megazillo/views/weather.webp)

## When music plays

The `media` mode while a player plays, then back to the clock once nothing has played for a minute. The display does
not switch by itself ([Modes](../customize/modes#media)): this automation chooses when.

```yaml
alias: Music on Megazillo
triggers:
  - trigger: state
    entity_id: [media_player.megazillo_ma, media_player.megazillo]
    to: playing
    id: media
  - trigger: state
    entity_id: [media_player.megazillo_ma, media_player.megazillo]
    from: playing
    for: "00:01:00"
    id: clock
conditions:
  # back to the clock only when no player plays any more
  - condition: template
    value_template: >-
      {{ trigger.id == 'media' or
         not is_state('media_player.megazillo_ma', 'playing') and not is_state('media_player.megazillo', 'playing') }}
actions:
  - action: esphome.megazillo_mode
    data:
      name: "{{ trigger.id }}"
```

![Megazillo's media view](/media/megazillo/views/media.webp)

## An effect in the evening

At sunset, the `sunset` effect and a softer brightness.

```yaml
alias: Sunset on Megazillo
triggers:
  - trigger: sun
    event: sunset
actions:
  - action: esphome.megazillo_start_effect
    data:
      name: sunset
  - action: number.set_value
    target:
      entity_id: number.megazillo_brightness
    data:
      value: 30
```

![The sunset effect on Megazillo](/media/megazillo/effects/sunset.webp)

## The screen off at night

The screen turns off at 23:30 and back on at 7:00. The display keeps running: in the morning, it shows the current
time.

```yaml
alias: Megazillo at night
triggers:
  - trigger: time
    at: "23:30:00"
    id: night
  - trigger: time
    at: "07:00:00"
    id: morning
actions:
  - if:
      - condition: trigger
        id: night
    then:
      - action: switch.turn_off
        target:
          entity_id: switch.megazillo_display
    else:
      - action: switch.turn_on
        target:
          entity_id: switch.megazillo_display
```

## Who is coming home

A notification's text can come from a template: here the name of the person coming home.

```yaml
alias: Coming home
triggers:
  - trigger: state
    entity_id:
      - person.alice
      - person.bob
    to: home
actions:
  - action: esphome.megazillo_notify
    data:
      type: 4
      content: "{{ trigger.to_state.name | upper }} IS HOME"
```

`trigger.to_state.name` is the person's name in Home Assistant. The `text` type shows the text alone, without a
banner: "ALICE IS HOME".

## Going further

- [Services](./services), with their arguments and the cases where they are refused;
- [Entities](./entities), for triggers and conditions on the mode or the effect;
- [Notifications](./notifications), for their duration and their queue.
